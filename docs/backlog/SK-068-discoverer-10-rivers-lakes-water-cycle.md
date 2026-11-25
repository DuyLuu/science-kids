# SK-068 · Soạn Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (Rivers, lakes and the water cycle, 7 bài)

Trạng thái: done (chờ Duy commit. PM nghiệm thu 25/11: 34/35 tiêu chí đạt, xem "Nghiệm thu PM (25/11)" cuối ticket. Tiêu chí dev mục K chưa làm, chuyển [SK-069](SK-069-content-cli-image-warnings.md). Còn mở không thuộc ticket: nghe clip VI, `[CẦN KIỂM]`, lượt đánh bóng ảnh #10, xem `docs/tasks.md`) · Ngày: 2026-11-24 (PM nghiệm thu 25/11) · Phụ trách: content-editor (`_topic.md`, 7 bài, mục G) · designer (ảnh, hình giấy cắt) · phiên chính (danh mục, chạy lệnh `content-cli`, chạy thử) · ios-dev (test đếm, khoá bộ thẻ mới) · dev (mục K, không chặn) · Tester: tester
Nguồn:
- Duy 24/11: commit SK-066, SK-067 (`cceed3a`) rồi nói "làm #10 đi". Chế độ auto (Duy 22/11 "làm đi, ko cần confirm thêm"): câu còn mở PM chốt theo khuyến nghị, ghi ở "Quyết định đã ghi"; câu thuộc Duy liệt kê ở "Câu hỏi còn mở", không chặn.
- `content/syllabus.json` key `new-rivers-and-lakes` (#10, 7 bài, `earth_sky`, `level: 2` tạm, `source.kind: new`, mọi bài `oak_lessons: []`, `statutory: false`). Tên 7 bài là tên sau bản rà 20/11, không đổi.
- [Bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md): mục 1 (G1–G5); mục 4 phần "#9 Sông, hồ và vòng tuần hoàn nước" (số cũ; bài 3, 5 đổi tên, bài 7 thay; an toàn gần nước ở bài 2, 4); mục 7; mục 8 (8.1 "#9 bài 4" số cũ: hồ hình thành thế nào, vùng ngập nước như miếng bọt biển, chim di cư dừng chân; 8.2 câu 1: #10 đứng sau #9, bài vòng tuần hoàn là bài ghép những gì bé vừa học; 8.3 E9/2–4 → #10 bài 1–3; 8.4 G5, sông Nin và A-ma-dôn đứng cạnh sông Hồng, Mê Kông).
- [Ghi chép Oak Y4 #2](../oak/introduction-to-states-of-matter-and-changing-states.md) dòng lesson 14 *Evaporation and condensation in the water cycle* (bắt buộc; mở 24/11 cho ticket này). Lesson này đã chuyển từ #9 sang #10 bài 6 (SK-067 mục A2 dòng 14).
- `syllabus.md` mục 0, mục 2 "Ngoại lệ (Duy chốt 20/11)", mục 4 (bảng và ghi chú 19/11 về ý nước của Explorer *Nước quanh em* đã bỏ); `syllabus-progression.md` mục 3 (rubric).
- Nội dung đã dạy: xem mục C.
- Khuôn: [SK-067](SK-067-discoverer-9-states-of-water.md) (mục A–K; Quyết định 1–14; bài học ở "Tester vòng 2 (ảnh, clip)", "Designer sửa vòng 2", "Phiên chính: danh mục, đóng gói, test, chạy thử", "Nghiệm thu PM"); [SK-066](SK-066-discoverer-8-oceans.md).
- `content/TEMPLATE.md` (đoạn **Hình**, luật 1–8 "Khung ảnh, ghép ý chính, nguồn ảnh"); `content/rules.json` (`discoverer.authoring`); chính sách hình (ảnh thật CC0, PD, PDM, CC BY; không AI tạo sinh, Pinterest, rawpixel; mọi câu, mọi lựa chọn có hình; hình không chữ, số).

## Mục tiêu

Bé Discoverer 7–9 tuổi biết sông bắt đầu từ nơi cao và chảy xuống biển; biết nước chảy lâu ngày làm ra thác, hẻm núi, và bồi phù sa thành đồng bằng, châu thổ; biết hồ, vùng ngập nước hình thành và giữ nước ra sao; biết nước mưa thấm xuống thành nước ngầm rồi trồi lên thành suối; ghép được bay hơi, ngưng tụ, mưa, dòng chảy thành vòng tuần hoàn của nước (đạt mục tiêu bắt buộc của Oak lesson 14); và biết sông, hồ là nơi sống của cá, ếch, chuồn chuồn và nhiều sinh vật khác. Bảy bài chơi trọn được trong app, có hình, có tiếng EN và VI; #10 trên bản đồ hết "Sắp có".

## Phạm vi / Ngoài phạm vi

### A. Chủ đề: thư mục, danh mục, khung

| Mục | Giá trị |
| --- | --- |
| Topic key | `new-rivers-and-lakes` (không đổi key, số, `strand`, `source`) |
| Thư mục | `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/` (Quyết định 1) |
| File chọn ảnh | `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/<slug bài>.json`; hình tự vẽ ở `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/`; script vẽ ở `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/` |
| Icon | `Topic-new-rivers-and-lakes` đã có (SK-062: mây rơi mưa xuống đồi, sông đổ thành thác xuống hồ), không vẽ lại |
| Bộ thẻ thưởng | Bộ mới `set: rivers_lakes`, "River and lake cards" · "Thẻ sông và hồ" (Quyết định 12) |
| Bản đồ | Chặng 2 của Discoverer (SK-064: 5 · 5 · 4), chủ đề cuối chặng, không đổi |
| `oak_unit_ref` | Không ghi (chủ đề mới). Dấu vết Oak lesson 14 ở bảng map của `_topic.md` (mục A2, Quyết định 4) |

| `order` | File | Tên EN · VI (khớp từng chữ danh mục) | `stage` gợi ý |
| --- | --- | --- | --- |
| 1 | `01-song-bat-dau-tu-dau.md` | Where do rivers begin? · Sông bắt đầu từ đâu? | `opener` |
| 2 | `02-thac-nuoc-va-hem-nui.md` | Waterfalls and canyons · Thác nước và hẻm núi | `core` |
| 3 | `03-song-boi-dat.md` | Rivers build land: deltas · Sông bồi đất: đồng bằng và châu thổ | `core` |
| 4 | `04-ho-dam-va-vung-ngap-nuoc.md` | Lakes, ponds and wetlands · Hồ, đầm và vùng ngập nước | `core` |
| 5 | `05-nuoc-ngam.md` | Water under the ground · Nước ngầm: nước chảy dưới lòng đất | `core` |
| 6 | `06-vong-tuan-hoan-cua-nuoc.md` | The water cycle · Vòng tuần hoàn của nước | `core` |
| 7 | `07-sinh-vat-o-song-va-ho.md` | Life in rivers and lakes · Sinh vật ở sông và hồ: cá, ếch, chuồn chuồn | `review` |

- Số đầu tên file bằng `order`; phần sau `nn-` trùng `slug`. Bài 3, 5, 7 rút gọn slug (bỏ phần sau dấu hai chấm; bài 7 bỏ "cá, ếch, chuồn chuồn"). Grep 24/11: tám slug trên chưa có ở `content/`. content-editor được đổi slug, ghi vào ticket trước khi phiên chính chạy `ids`.
- Tên bài: **không đổi** (Quyết định 2). Tên VI bài 7 dài, giữ đúng danh mục; app tự xuống dòng.
- `_topic.md`: `age_group: discoverer`, `order: 10`, `strand: earth_sky`, `is_free: false`, `sensitive: false`, `archived: false`, `ai_draft: true`; `prerequisites` gợi ý `[nuoc-doi-dang, da-va-dat]`. `level`, `difficulty` content-editor chấm theo rubric (PM ước A3 · B3 · C2 · D2 · E2 = 12, Mức 4; Quyết định 3).
- Các mục của `_topic.md` như `nuoc-doi-dang/_topic.md`: Misconceptions (7 key, mục B), kế hoạch bài, **bảng map bài 6 → Oak lesson 14** (mục A2), Ranh giới (mục C), An toàn (mục D), Quy ước hình (mục E, liệt kê **từng** hình giấy cắt), Tên gọi thống nhất (mục B luật 5), bảng Khởi động, bảng Đúng/Sai, bảng `multi_choice`, bảng ghép ý chính với ô Học, thẻ thưởng, Hình dùng chung, Còn mở.
- Câu hỏi lớn gợi ý: "Where does river water come from, and where does it go?" · "Nước sông từ đâu tới, rồi đi về đâu?" Vế "từ đâu": bài 1, 5, 6; vế "đi về đâu": bài 1, 3, 4, 6.

### A2. Đối chiếu Oak

#10 là chủ đề mới (`source.kind: new`), không có unit Oak làm sườn. Chỉ bài 6 nhận một lesson Oak:

| Lesson Oak | Bắt buộc | Bài app |
| --- | --- | --- |
| Y4 #2 lesson 14 *Evaporation and condensation in the water cycle* | có | #10 bài 6 (chuyển từ #9 theo lộ trình Duy chốt 20/11, 22/11; SK-067 mục A2 dòng 14) |

**Bài 6 phải đạt mục tiêu bắt buộc của lesson 14** (ghi chép Oak, diễn lại; tiêu chí nghiệm thu content-editor):
1. Nước bay hơi từ biển, sông, hồ và cả mặt đất ướt.
2. Hơi nước bốc lên cao, lạnh đi, ngưng tụ thành mây.
3. Nước rơi xuống thành mưa, tuyết (và mưa đá): đều là nước từ mây rơi xuống, không chỉ mưa.
4. Nước chảy về sông, thấm xuống đất, ra biển, rồi lại bay hơi. Nước đi vòng mãi, không mất đi, không có nước "mới".
5. Trên đường đi, nước ở cả ba thể: lỏng, hơi nước (không nhìn thấy), băng và tuyết.
6. Vòng này diễn ra cả khi trời lạnh, không chỉ khi trời nắng nóng (quan niệm sai Oak nêu).
- Mẹo của Oak dùng cho quiz: ở mỗi chặng hỏi nước từ đâu tới, đi đâu tiếp, đang ở thể nào.

Danh mục **không đổi** `oak_lessons`, `statutory` của bài 6: `scripts/lib/syllabus.mjs` cấm `oak_lessons` ở bài của chủ đề `new` (lỗi `syllabus_oak`). Dấu vết nằm ở bảng map của `_topic.md` và ghi chép Oak (Quyết định 4; Câu hỏi còn mở 3). Chỉ lấy ý của Oak, không chép câu chữ, hình, ví dụ, câu quiz.

### B. Bảy bài (content-editor)

**Luật chung cho cả bảy bài**
1. **Mức biết** (thế nào, ở đâu), không mức hiểu. Mỗi bài 3 ý chính, đi từ cụ thể tới trừu tượng.
2. **Kế thừa, không giả định bé đã học** (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu ý Explorer hoặc Discoverer ghi ở từng bài, rồi đào sâu. Khởi động **không** trỏ bài Explorer bằng `recall_from.lesson`; ý Explorer nếu hỏi dùng `recall_from.kind: prior_knowledge`. Khởi động được trỏ mọi bài Discoverer #1–#9 (đã commit `cceed3a`).
3. **Hiện tượng tự nhiên là ý chính (G1, G3).** Ý chính và hình chính là sông, suối, thác, hẻm núi, châu thổ, hồ, đầm, mạch nước, mây, mưa, sinh vật. Giếng, ruộng, thuyền, cầu chỉ là ví dụ trong ô Học, không làm ý chính, không làm tên ô.
4. **Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`):
   - để #14 *Bảo vệ thiên nhiên* (Quyết định 9): "pollution", "ô nhiễm", "rubbish", "trash", "rác", "dam", "đập", "hydropower", "thuỷ điện", "reservoir", "hồ chứa", "sand mining", "hút cát", "khai thác", "subsidence", "sụt lún", "endangered", "nguy cấp", "climate change", "biến đổi khí hậu", "nước biển dâng", "xâm nhập mặn";
   - mức hiểu, để Scientist: "aquifer", "tầng chứa nước", "tầng ngậm nước", "water table", "mực nước ngầm", "transpiration", "thoát hơi nước", "deposition", "bồi tụ", "particle", "phân tử", "pressure", "áp suất"; "dissolve", "hoà tan" (hang đá vôi nói "nước khoét đá", Quyết định 13);
   - "precipitation" (Quyết định 6);
   - "water cycle", "vòng tuần hoàn" ở **bài 1–5** (bài 6 là chỗ ghép và gọi tên; bài 7 dùng được; Quyết định 5);
   - "steam" (SK-067 Quyết định 5);
   - an toàn, tai nạn ngoài ô "Cùng người lớn": "drown", "đuối nước", "chết đuối";
   - pháp lý (SK-058): "map", "bản đồ", "Biển Đông", "Hoàng Sa", "Trường Sa"; địa danh nằm trên đường biên giới (thác Bản Giốc; Quyết định 10, Câu hỏi còn mở 2).
5. **Tên gọi thống nhất (ghi vào `_topic.md`):**
   - source: "nguồn" (nơi sông bắt đầu), "đầu nguồn"; spring: "mạch nước" (nước ngầm trồi lên), không lẫn "suối" (stream);
   - stream: "suối"; river: "sông"; tributary: không dùng chữ "phụ lưu", nói "suối nhỏ, sông nhỏ đổ vào";
   - river mouth: "cửa sông"; delta: "châu thổ"; plain: "đồng bằng" (như Explorer #9 bài 3); silt: "phù sa" (như #6 bài 9);
   - waterfall: "thác nước", "thác"; canyon: "hẻm núi"; cliff: "vách đá";
   - lake: "hồ"; pond: "ao"; wetland: "vùng ngập nước"; marsh, swamp: "đầm lầy" (như Explorer #4 bài 4); "đầm" trong tên bài 4 chỉ vùng nước nông có cây (ví dụ đầm sen), ghi một dòng ở bảng;
   - groundwater: "nước ngầm"; soak: "thấm" (như #6 bài 5, 11);
   - evaporate, water vapour, condense: "bay hơi", "hơi nước", "ngưng tụ" đúng như `nuoc-doi-dang/_topic.md` mục Tên gọi; "hơi nước" vẫn đi kèm "không nhìn thấy được" lần đầu mỗi bài;
   - ice: "băng"; không "đá" trơn cho ice (SK-067 luật 5);
   - chính tả EN Anh ("vapour", "colour").
6. **Luật Discoverer** (`content/rules.json`, TEMPLATE; như SK-067 luật chung 6): Quiz 6 câu, DOK 1·1·2·2·2·3, câu 1 DOK 1, ít nhất 3 format, đúng một câu misconception (câu 6 lời Na), `single_choice` 3–4 lựa chọn, `order_sequence` 3–5 thẻ; Khởi động 2–3 câu, không DOK 3; **ba mốc `recall_from` đủ theo cả chủ đề**; câu EN tối đa 10 từ; từ vựng 3–4 từ `core`, tổng 4–8; đạt SK-044 và SK-047. Màn Học ≤ 30 từ EN; bài có ô "Cùng người lớn" được vượt. Cả chủ đề có ít nhất một câu q6 Na nói đúng. `multi_choice` tối đa ba trong bảy bài có ba đáp án đúng (máy kiểm). `picture_bar_chart` app đã vẽ được (SK-067 Câu hỏi còn mở 4), dùng khi hợp.
7. **Ý chính chung ≥ 2 từ EN với câu chính của ô Học tương ứng** (TEMPLATE luật khung 4). Bảng ghép vào `_topic.md`.
8. **Key misconception** không trùng key Discoverer hay Explorer đã có, kể cả bài lưu kho: `grep -h '^misconception:' content/*/*/*.md | sort | uniq -d` rỗng; tránh key gần nghĩa với `river_water_still`, `swamps_have_no_life`, `water_animals_are_fish`, `animals_live_anywhere`, `young_look_like_parents` (Explorer), `weathering_is_erosion`, `all_soil_drains_same`, `rocks_never_soak_water`, `flood_only_where_it_rains`, `evaporated_water_is_gone`, `cold_glass_leaks` (Discoverer).
9. **Số liệu:** chữ cho trẻ ưu tiên so sánh ("dài nhất", "sâu nhất", "rất, rất lâu"). Mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
10. **G5:** mỗi ý có ví dụ Việt Nam thì có ví dụ nơi khác đứng cạnh, không là ví dụ duy nhất của một ý (sông Hồng, sông Mê Kông, hồ Ba Bể, Tràm Chim… đứng cạnh sông Nin, A-ma-dôn, Đa-nuýp, hồ Bai-can, Pan-ta-nan…). Sông, hồ, thác lấy ví dụ ở ít nhất bốn châu lục cả chủ đề.

**Bài 1 · Sông bắt đầu từ đâu?** (`opener`)
- Ô đầu nhắc lại: sông dài, nước sông chảy đi (Explorer #9 bài 4, `prior_knowledge`); mưa rơi từ mây (*Thời tiết và thiên tai* bài 1); băng tan chảy thành suối (#9 bài 7 ô Sông băng). Mỗi ý một câu.
- Ý chính:
  1. Sông bắt đầu ở nơi cao: mạch nước, tuyết và băng tan, mưa trên núi đồi.
  2. Nhiều suối nhỏ gặp nhau thành sông lớn.
  3. Nước sông luôn chảy từ cao xuống thấp, rồi đổ ra biển hay vào hồ.
- Ô Học gợi ý: nguồn sông trên núi tuyết; suối nhập vào nhau trong rừng; sông rộng dần ở đồng bằng; cửa sông gặp biển (nối #8 bài 2: sông mang chút muối ra biển, một câu).
- Ví dụ (G5): sông A-ma-dôn bắt đầu từ dãy An-đét; sông Nin; sông Đa-nuýp bắt đầu từ rừng ở Đức; sông Mê Kông bắt đầu từ vùng núi cao rất xa, chảy qua nhiều nước rồi ra biển ở nước ta.
- Không dạy: lũ, mưa xa làm sông dâng (*Thời tiết và thiên tai* bài 4, `flood_only_where_it_rains`); vì sao nước chảy xuống (lực, trọng lực: không dạy); chữ "lưu vực", "phụ lưu".
- Từ vựng gợi ý: `core` source, stream, downhill; `extra` river mouth, spring.
- Misconception chính gợi ý: `rivers_come_from_sea`: "River water comes from the sea." (Sai).
- Câu "Em nghĩ sao?" (`think_first`) gợi ý: "Where does a river's water come from?" · "Nước sông từ đâu mà có?". Bài 7 hỏi lại ở Khởi động.
- Quiz gợi ý: `order_sequence` đường đi của một dòng sông từ núi ra biển (bốn thẻ cùng một phong cảnh: nguồn trên núi, suối, sông rộng ở đồng bằng, cửa sông), thẻ giấy cắt hoặc bốn ảnh cùng nét; không bản đồ.
- `[CẦN KIỂM]`: nơi bắt đầu của sông A-ma-dôn, Nin, Đa-nuýp, Mê Kông; sông Nin hay A-ma-dôn dài nhất (chỉ ở `>`, chữ bé nghe nói "rất dài").

**Bài 2 · Thác nước và hẻm núi** (`core`; ô "Cùng người lớn" bắt buộc, mục D)
- Ô đầu nhắc lại: nước chảy mang đất đá đi, gọi là xói mòn (*Đá và đất* bài 6); có đá cứng, có đá mềm (*Đá và đất* bài 3).
- Ý chính:
  1. Thác nước là chỗ sông đổ xuống từ vách đá cao.
  2. Nước bào mòn đá mềm nhanh hơn đá cứng, nên lòng sông thành bậc cho thác đổ.
  3. Qua rất, rất lâu, dòng sông khoét đá thành hẻm núi sâu.
- Ô Học gợi ý: thác nhiều tầng; hõm nước dưới chân thác; hẻm núi có các lớp đá nhiều màu; con sông nhỏ ở đáy hẻm núi rất sâu.
- Ví dụ (G5): thác I-goa-xu (Nam Mỹ), thác Vích-to-ri-a (châu Phi), thác Ni-a-ga-ra (Bắc Mỹ); thác ở Tây Nguyên nước ta (Dray Nur hay Pongour, đá ba-dan); hẻm núi lớn sông Cô-lô-ra-đô (Mỹ); hẻm Tu Sản trên sông Nho Quế (Hà Giang).
- Không dạy: thác do đứt gãy, động đất (#1); vì sao nước chảy mạnh; thuỷ điện ở thác (#14); hang, nhũ đá (bài 5 một câu, Scientist #3).
- Từ vựng gợi ý: `core` waterfall, canyon, cliff; `extra` wear away, gorge.
- Misconception chính gợi ý: `water_too_soft_to_cut_rock`: "Water is soft, so it cannot cut rock." (Sai).
- Quiz gợi ý: `order_sequence` hẻm núi sâu dần (ba thẻ giấy cắt cùng cảnh; luật ảnh E5); câu an toàn không vào quiz.
- `[CẦN KIỂM]`: tên, nơi và đá của các thác Tây Nguyên; hẻm Tu Sản sâu khoảng bao nhiêu (chỉ `>`); hẻm núi lớn sông Cô-lô-ra-đô hình thành qua vài triệu năm (chữ bé nghe "rất, rất lâu"); thác lùi dần về phía nguồn (chỉ `>` nếu dùng).

**Bài 3 · Sông bồi đất: đồng bằng và châu thổ** (`core`)
- Ô đầu nhắc lại: sông mang cát, bùn đi rồi để lại ở cửa sông thành bãi đất mới (*Đá và đất* bài 6, câu q4); đất phù sa do sông bồi (*Đá và đất* bài 9); đồng bằng thường ở gần sông lớn (Explorer #9 bài 3, `prior_knowledge`). Không dạy lại.
- Ý chính:
  1. Sông chảy chậm lại thì cát và bùn lắng xuống đáy.
  2. Mùa nước lên, sông tràn bờ, phủ một lớp phù sa mới lên đồng bằng.
  3. Ở cửa sông, phù sa bồi thành châu thổ, chia dòng sông thành nhiều nhánh.
- Ô Học gợi ý: bãi bồi ở khúc sông cong; nước sông màu nâu phù sa gặp nước biển xanh; châu thổ lớn dần ra biển mỗi năm; đất phù sa màu mỡ nên cây cỏ tốt tươi (một câu, không nói trồng lúa).
- Ví dụ (G5): châu thổ sông Nin (Ai Cập), sông Mi-xi-xi-pi (Mỹ), sông Lê-na (Nga), Ô-ca-van-gô (châu thổ giữa đất liền, Bốt-xoa-na); đồng bằng sông Hồng, đồng bằng sông Cửu Long đứng cạnh.
- Không dạy: trồng lúa (#11 bài 4); đê, kênh, đắp đập (#14); nước mặn lấn vào đồng bằng (#14, Scientist); chữ "xói mòn", "phong hoá" chỉ ở ô đầu nhắc.
- Từ vựng gợi ý: `core` delta, silt, settle; `extra` plain, branch.
- Misconception chính gợi ý: `rivers_only_take_land`: "Rivers only wash land away. They never build land." (Sai). Khác `weathering_is_erosion` (#6): key này là xói mòn và bồi đắp.
- Quiz gợi ý: câu thí nghiệm quan sát lắng (lọ nước bùn để yên: bùn lắng xuống đáy; nối *Đá và đất* bài 8 "đất lắng thành lớp") làm DOK 2.
- `[CẦN KIỂM]`: Ô-ca-van-gô là châu thổ giữa đất liền; châu thổ Mê Kông lớn ra biển mỗi năm (có nơi đang bị lở; chữ bé nghe không nói số, không nói đang lở); "mùa nước lên mang phù sa" đúng với sông Nin trước khi có đập (ghi rõ ở `>`, chữ bé nghe không nói đập).

**Bài 4 · Hồ, đầm và vùng ngập nước** (`core`; ô "Cùng người lớn" bắt buộc, mục D)
- Ô đầu nhắc lại: hồ có đất bao quanh, nước đứng yên (Explorer #9 bài 4); đầm lầy nước ngọt, có chim, cá, cua (Explorer #4 bài 4); cá voi, rùa biển di cư (*Đại dương* bài 6, từ `migrate`).
- Ý chính (bản rà 20/11 mục 8.1):
  1. Hồ là chỗ trũng đầy nước. Sông băng, núi lửa hay dòng sông tạo ra chỗ trũng ấy.
  2. Vùng ngập nước giữ nước như miếng bọt biển, rồi nhả dần ra.
  3. Chim di cư dừng chân ở vùng ngập nước để nghỉ và kiếm ăn.
- Ô Học gợi ý: hồ trong miệng núi lửa cũ; hồ do sông băng khoét (nối #9 bài 7); hồ hình móng ngựa từ khúc sông cong bị tách ra; ao, đầm sen nông; vùng ngập nước mùa mưa giữ nước, mùa khô nhả dần.
- Ví dụ (G5): hồ Bai-can (Nga, hồ sâu nhất), Ngũ Đại Hồ (Bắc Mỹ), hồ miệng núi lửa Crây-tơ (Mỹ); hồ Ba Bể, Biển Hồ Plây-cu (miệng núi lửa cũ) ở nước ta; vùng ngập nước Pan-ta-nan (Bra-xin), Ê-vơ-glây (Mỹ); Tràm Chim (Đồng Tháp) đứng cạnh.
- Không dạy: hồ nhân tạo, hồ chứa, đập (#14); hồ nước mặn, Biển Chết (*Đại dương* bài 2 đã dùng); rừng ngập mặn, cây thích nghi (#11 bài 9); bảo tồn, khu Ramsar (#14 bài 6).
- Từ vựng gợi ý: `core` wetland, pond, migrate (dùng lại từ *Đại dương* bài 6, `dai-duong/_topic.md` đã ghi); `extra` crater, marsh.
- Misconception chính gợi ý: `all_lakes_dug_by_people`: "Every lake was dug by people." (Sai). Không dùng key "vùng ngập nước là đất bỏ đi" vì gần `swamps_have_no_life`.
- `[CẦN KIỂM]`: hồ Bai-can sâu nhất, cổ nhất; hồ Ba Bể là hồ tự nhiên; Biển Hồ Plây-cu là miệng núi lửa cũ; Tràm Chim có sếu đầu đỏ ghé (mùa nào); vùng ngập nước giữ nước "như miếng bọt biển" (cách nói của nguồn nào).

**Bài 5 · Nước ngầm: nước chảy dưới lòng đất** (`core`)
- Ô đầu nhắc lại: nước thấm qua đất cát nhanh hơn đất sét (*Đá và đất* bài 11); có đá thấm nước (*Đá và đất* bài 5); dưới lớp đất có đá vụn rồi đá gốc (*Đá và đất* bài 12); hang là khoảng trống lớn trong núi đá (Explorer #9 bài 6, `prior_knowledge`).
- Ý chính:
  1. Nước mưa thấm xuống đất, đi qua khe đá và chỗ trống giữa hạt cát.
  2. Nước ngầm nằm trong lớp cát, lớp đá dưới sâu và chảy rất chậm.
  3. Nước ngầm trồi lên mặt đất thành mạch nước, suối, ốc đảo.
- Ô Học gợi ý: lát cắt đất ở sườn đồi, mạch nước chảy ra ở chân đồi; ốc đảo giữa sa mạc; suối nước trong vắt từ lòng núi; sông ngầm chảy trong hang đá vôi, và qua rất lâu nước ngầm khoét đá vôi thành hang (một câu, Quyết định 13); giếng (ví dụ, đồ người làm, chỉ một câu: đào xuống tới lớp có nước).
- Ví dụ (G5): ốc đảo ở sa mạc Xa-ha-ra; mạch nước ở chân dãy An-pơ; sông ngầm trong hang ở Mê-hi-cô (xê-nốt) và ở Phong Nha (nước ta).
- Không dạy: khai thác nước ngầm, sụt lún, giếng khoan, ô nhiễm nguồn nước (#14); nhũ đá hình thành (Scientist #3); suối nước nóng, mạch nước phun (không dạy; nếu muốn nhắc thì một câu ở `>`); thí nghiệm thấm (đã có *Đá và đất* bài 11, không làm lại).
- Từ vựng gợi ý: `core` groundwater, soak, spring; `extra` oasis, well.
- Misconception chính gợi ý: `groundwater_is_underground_lake`: "Groundwater is a big lake in a cave under us." (Sai). Đúng: phần lớn nước ngầm nằm trong khe nhỏ, chỗ trống giữa hạt cát, hạt đá.
- `[CẦN KIỂM]`: phần lớn nước ngọt dạng lỏng trên Trái Đất là nước ngầm (USGS, chỉ `>`); nước ngầm có thể chảy rất chậm, nhiều năm mới đi được một đoạn ngắn; xê-nốt ở Mê-hi-cô là hố sụt đầy nước ngầm; sông ngầm ở Phong Nha.

**Bài 6 · Vòng tuần hoàn của nước** (`core`; Oak lesson 14, mục A2)
- Ô đầu nhắc lại: nước bay hơi thành hơi nước không nhìn thấy được (#9 bài 5); hơi nước gặp lạnh thành giọt nước, mây (#9 bài 6); băng tuyết trên núi cao (#9 bài 7); sông chảy ra biển (bài 1); nước mưa thấm xuống đất (bài 5). Mỗi ý một câu, không dạy lại.
- Ý chính (ghép bài 1, 5 và #9 bài 5–7 thành vòng):
  1. Nắng làm nước ở biển, sông, hồ, đất ướt bay hơi lên cao.
  2. Trên cao lạnh, hơi nước ngưng tụ thành mây, rồi rơi xuống thành mưa, tuyết.
  3. Nước chảy về sông, ra biển, rồi lại bay hơi. Nước đi vòng mãi, không mất đi.
- Ô Học gợi ý: cảnh toàn giấy cắt (biển, mây, núi tuyết, sông, đất) gọi tên "vòng tuần hoàn của nước"; mưa, tuyết, mưa đá đều là nước từ mây; nước ở cả ba thể trên đường đi; trời lạnh nước vẫn bay hơi, chỉ chậm hơn (nối #9 bài 5); giọt nước mưa hôm nay có thể từng ở biển, ở sông băng (nối thẳng `rain_is_new_water`).
- Không dạy: hơi nước từ lá cây (#11 bài 2); vì sao lên cao thì lạnh (Scientist); chữ "precipitation" (Quyết định 6); lượng nước trên Trái Đất theo phần trăm (chỉ `>`).
- Từ vựng gợi ý: `core` water cycle, evaporate (dùng lại #9 bài 5), condense (dùng lại #9 bài 6); `extra` rain, snow. Content-editor được đổi một từ `core` nếu bảng từ vựng cả chủ đề lặp quá nhiều (luật Discoverer: từ `core` dùng lại được, ghi lý do).
- Misconception chính gợi ý: `rain_is_new_water`: "Rain is new water made in the sky." (Sai). Không trùng `evaporated_water_is_gone` (#9 bài 5).
- Quiz gợi ý: `order_sequence` bốn thẻ vòng tuần hoàn, `prompt` cố định chỗ bắt đầu ("Start at the sea. What comes next?"; Quyết định 7); một câu "nước đang ở thể nào" theo mẹo Oak; DOK 3 lời Na hỏi về trời lạnh (Oak quan niệm sai "chỉ khi trời nóng").
- Khởi động: đủ ba mốc; "khoảng một tuần" trỏ #9 bài 5 hoặc 6; "rất xa" trỏ *Thời tiết và thiên tai* bài 1.
- `[CẦN KIỂM]`: nước trên Trái Đất gần như không thêm, không bớt qua rất lâu (USGS Water Science School, NASA); tuyết, mưa đá là nước từ mây; mây cũng có tinh thể băng (`thoi-tiet-va-thien-tai/_topic.md` đã ghi).

**Bài 7 · Sinh vật ở sông và hồ: cá, ếch, chuồn chuồn** (`review`)
- Ô đầu nhắc lại: cá, ếch sống dưới nước (Explorer #1 bài 4, `prior_knowledge`); cá thở bằng mang, ếch thở cả qua da (*Hô hấp* bài 4); nước sông, hồ là nước ngọt (*Đại dương* bài 2).
- Ý chính:
  1. Sông, hồ là nước ngọt; cá, tôm, ốc và cây thuỷ sinh sống trong đó.
  2. Ếch, chuồn chuồn lúc nhỏ sống dưới nước, lớn lên mới lên bờ, bay lên trời.
  3. Suối chảy xiết và ao hồ nước lặng có những sinh vật khác nhau.
- Ô Học gợi ý: cá bám đá ở suối xiết; súng, sen lá nổi ở ao lặng (chỉ là nơi sống; cây thích nghi để #11 bài 9); ấu trùng chuồn chuồn dưới nước (một câu; vòng đời đầy đủ ở Explorer #8 bài 4, không dạy lại); chim bói cá, rái cá, hà mã kiếm ăn ven sông; cá hồi bơi ngược dòng về nơi sinh ra (một ví dụ, nối di cư bài 4).
- Ví dụ (G5): cá hồi ở sông Bắc Mỹ; hà mã sông Nin; thú mỏ vịt (Ô-xtrây-li-a); cá heo sông A-ma-dôn; cá, tôm sông Mê Kông đứng cạnh.
- Khởi động ôn trộn bài 1–6 và hỏi lại câu "Em nghĩ sao?" của bài 1.
- Không dạy: lưới thức ăn (#14 bài 1); loài nguy cấp, cá heo sông bị đe doạ (#14 bài 5); ô nhiễm sông (#14 bài 4); vòng đời ếch đủ các giai đoạn (Explorer #8); câu cá, nuôi cá (G2).
- Từ vựng gợi ý: `core` freshwater, dragonfly, current; `extra` tadpole, otter.
- Misconception chính gợi ý: `dragonflies_start_in_air`: "A dragonfly spends its whole life in the air." (Sai). Dự phòng: `same_life_fast_and_still_water`. Tránh gần `water_animals_are_fish`, `animals_live_anywhere`.
- `[CẦN KIỂM]`: ấu trùng chuồn chuồn sống dưới nước bao lâu; cá hồi về đúng con sông nơi sinh ra; thú mỏ vịt sống ở sông, suối Ô-xtrây-li-a; cá bám đá có miệng, vây bám.

**Thẻ thưởng** (`set: rivers_lakes`, bảy thẻ, gợi ý):

| Bài | Key · tên EN · VI | `rarity` gợi ý | Ghi chú |
| --- | --- | --- | --- |
| 1 | `mountain_stream_card` Mountain stream · Suối trên núi | common | Suối nhỏ chảy giữa đá trên núi, không người, không cầu |
| 2 | `canyon_card` Canyon · Hẻm núi | common | Không du khách, không lan can, không đường đi bộ ở tiền cảnh |
| 3 | `delta_card` River delta · Châu thổ | common | Ảnh máy bay châu thổ ngoài châu Á; **không** châu thổ Mê Kông (đã có `mekong_delta_card` ở Explorer #9 bài 3), không ảnh vệ tinh thấy Đông Nam Á |
| 4 | `wetland_birds_card` Wetland birds · Chim ở vùng ngập nước | common | Đàn chim di cư trên vùng ngập nước; không người, không tháp ngắm chim |
| 5 | `oasis_card` Oasis · Ốc đảo | common | Ốc đảo tự nhiên, không nhà, không xe, không lều |
| 6 | `rain_over_sea_card` Rain over the sea · Mưa trên biển | common | Màn mưa rơi từ mây xuống biển hay hồ, thấy rõ mưa (bài học ảnh mưa có nhà gỗ, SK-067) |
| 7 | `platypus_card` Platypus · Thú mỏ vịt | rare | Thẻ bài cuối là đích; không người cầm, không bể nuôi |

content-editor grep `_card` trong `content/` trước khi chốt (grep 24/11: `frog_card`, `kingfisher_card`, `mekong_delta_card`, `lotus_card`, `frozen_waterfall_card` đã có, không dùng lại); trùng thì đổi, ghi lý do.

### C. Ranh giới với các nhóm khác

| Ý | Đã dạy ở đâu | Discoverer #10 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Sông dài, nước chảy; hồ nước đứng yên | Explorer #9 bài 4 (`river_water_still`) | Bài 1 ô đầu nhắc; bài 1 nước từ cao xuống thấp, từ nguồn ra biển | |
| Đồng bằng gần sông lớn | Explorer #9 bài 3 (cố ý không nói phù sa) | Bài 3: sông bồi đồng bằng, châu thổ | Trồng lúa: #11 bài 4 |
| Sông mang cát bùn, xói mòn, bãi đất mới ở cửa sông (Nin, Cửu Long) | *Đá và đất* bài 6 (ý chính 3, câu q4) | Bài 2: nước khoét đá thành thác, hẻm núi; bài 3: sông chậm lại thì lắng, châu thổ chia nhánh, mùa nước lên phủ phù sa | "Xói mòn", "phong hoá" chỉ nhắc, không dạy lại |
| Đất phù sa | *Đá và đất* bài 9 (gọi tên) | Bài 3: phù sa từ đâu tới, bồi ra sao | |
| Đá cứng, đá mềm; đá thấm nước | *Đá và đất* bài 3, 5 | Bài 2 (bậc thác), bài 5 (nước đi trong đá) | |
| Nước thấm qua đất, thí nghiệm công bằng | *Đá và đất* bài 11 | Bài 5 ô đầu nhắc; không làm lại thí nghiệm | |
| Các lớp dưới đất, đá gốc | *Đá và đất* bài 12 | Bài 5: nước ngầm trong lớp cát, đá (lát cắt dùng lại bộ mảnh) | |
| Hang | Explorer #9 bài 6 (`caves_are_small`; để "hang do nước bào mòn" cho Discoverer #10); *Đá và đất* bài 6 thẻ Phong Nha | Bài 5 một câu: nước ngầm khoét đá vôi thành hang | Nhũ đá: Scientist #3; tiếng vọng: #13 bài 7 |
| Mưa, mây là giọt nước | *Thời tiết và thiên tai* bài 1 | Bài 6 ghép vào vòng | |
| Lũ, hạn; mưa xa làm sông dâng; lũ quét | *Thời tiết và thiên tai* bài 4 (`flood_only_where_it_rains`), bài 5 | Bài 1, 3 không dạy lũ; "mùa nước lên" ở bài 3 là hiện tượng tự nhiên, không cảnh ngập nhà | |
| Bay hơi, ngưng tụ, sương, mây, băng tuyết | #9 bài 3, 5, 6, 7 (cố ý không dùng "vòng tuần hoàn") | Bài 6 ghép thành vòng, gọi tên; không dạy lại từng bước | |
| Sông bắt nguồn từ băng tan | #9 bài 7 (một câu) | Bài 1 ý chính một | |
| Nước sông ngọt; sông mang muối ra biển | Explorer #4 bài 5; *Đại dương* bài 2 | Bài 1 (cửa sông), bài 7 (nước ngọt) nhắc một câu | Hoà tan: không dạy |
| Đầm lầy, rừng ngập mặn | Explorer #4 bài 4 (`swamps_have_no_life`) | Bài 4: vùng ngập nước giữ nước, chim di cư | Rừng ngập mặn, cây thích nghi: #11 bài 9 |
| Di cư | *Đại dương* bài 6 (`migrate`) | Bài 4, bài 7 dùng lại | |
| Cá thở mang, ếch thở qua da | *Hô hấp* bài 4 | Bài 7 ô đầu nhắc, không dạy lại | |
| Cá, lưỡng cư; vòng đời ếch, chuồn chuồn | Explorer #1 bài 4 (`water_animals_are_fish`); Explorer #8 bài 4 | Bài 7: nơi sống ở nước ngọt, nước xiết và nước lặng; một câu "lúc nhỏ sống dưới nước" | |
| Sen, súng | Explorer #2 bài 5 | Bài 7 chỉ là nơi sống | Thích nghi: #11 bài 9 |
| Chuỗi, lưới thức ăn | Explorer #3; #14 bài 1 | Không | #14 |
| Ô nhiễm, đập, thuỷ điện, hút cát, khai thác nước ngầm, phá rừng ngập | Không | **Không** | #14 bài 4–6 |

### D. An toàn (G3): chỉ ở ô "Cùng người lớn", không thành bài, không thành câu quiz

- **Bài 2 (bắt buộc):** đứng xa mép thác, vách đá; đá ướt, rêu trơn; nước dưới chân thác sâu và chảy mạnh. Câu gợi ý: "Stay back from waterfall edges. Wet rocks are slippery." · "Đứng xa mép thác nhé. Đá ướt trơn lắm."
- **Bài 4 (bắt buộc):** mép hồ, bờ đầm có bùn lún, nước sâu bất ngờ; chỉ ra gần nước cùng người lớn. Câu gợi ý: "Go near lakes only with a grown-up." · "Chỉ ra gần hồ cùng người lớn nhé." (như Explorer #9 bài 4 ví dụ ba).
- Không câu Khởi động, Quiz nào hỏi về an toàn, bơi, đuối nước (G1, G3; như SK-067 Quyết định 12). Bài khác không có ô an toàn.
- Hình ô "Cùng người lớn": giấy cắt, người lớn và bạn nhỏ vẽ từ phía sau, đứng trên lối đi xa mép nước; không vẽ trẻ lội, bơi, đứng mép thác.

### E. Hình (designer)

**Nguồn ảnh**
- Ảnh thật trước; vẽ chỉ khi không có ảnh hợp lệ, hoặc khi là sơ đồ ảnh không chụp được (lát cắt nước ngầm dưới đất, vòng tuần hoàn, chuỗi khung hẻm núi sâu dần, sông lắng phù sa).
- Giấy phép nhận: CC0, PD, PDM, CC BY có ghi công. Loại: BY-SA, NC, ND, NoC-US; ảnh AI tạo sinh; Pinterest; rawpixel. Mở trang gốc từng ảnh.
- Nguồn gợi ý: Wikimedia Commons; USGS (sông, nước ngầm, hẻm núi), NPS (Grand Canyon, Everglades, Crater Lake: PD khi credit đúng cơ quan), U.S. Fish and Wildlife Service (vùng ngập nước, chim di cư), NOAA. Đọc dòng credit như SK-066 mục E.

**Luật ảnh** (luật 1–6 giữ từ SK-067 mục E; luật 7–12 rút từ SK-067 tester vòng 2, designer sửa vòng 2 và chạy thử; content-editor ghi luật 7–12 vào `TEMPLATE.md` ở mục G):
1. Cạnh dài nguồn và sau cắt ≥ 600 px; ảnh ở ô Học hay dùng từ ba chỗ trở lên chọn nguồn rộng hơn 1280 px. Không dùng ảnh StockSnap bản `img-thumbs/960w` cho chỗ cắt vuông hay dùng nhiều chỗ (SK-067 tester vòng 2 góp ý 2).
2. Một ảnh tối đa ba chỗ trong một bài; không vừa là lựa chọn câu này vừa là thẻ câu khác.
3. Hai đáp án đúng của một câu không trông giống nhau.
4. Cặp ảnh so sánh trước và sau (sông mùa khô và mùa nước lên, hồ đầy và cạn, hẻm núi nông và sâu) cùng cảnh, cùng góc, cùng ánh sáng; không có thì chuỗi khung giấy cắt.
5. Một câu quiz, một kệ Chơi chỉ một kiểu hình. **Ảnh đen trắng, ảnh gần đơn sắc và hình cắt rời nền studio tính là kiểu khác** với ảnh màu ngoài trời (lỗi `tray_peak_cloud`, `q3_marble` của SK-067).
6. Người ở nền: không người nhận ra mặt; không người tí hon đi giữa cảnh ở bài có ô an toàn (bài 2, 4).
7. **Không bàn tay, không người làm chủ thể**, kể cả chụp từ sau lưng, kể cả bàn tay cầm vật (lỗi ảnh diều có bạn nhỏ, bàn tay cầm đất của SK-067). Ảnh "nắm đất", "nắm cát", "cốc nước" thay bằng cảnh tự nhiên hay giấy cắt.
8. **Không vật có nhãn, chữ** dù nhỏ hay ở mép: chai, cốc, biển báo, tên thuyền, cột mốc, bảng tên thác, khắc chữ trên đá (lỗi chai nhãn "SALU…" của SK-067). Không cắt bỏ được thì đổi ảnh hoặc vẽ giấy cắt.
9. **Ảnh phải đúng khoa học, không chỉ đúng hình** (bài học bọt khí phải đúng là không khí; thác "đóng băng" mà nước vẫn chảy; suối nóng 93 độ C cho "nước sôi" của SK-067). Cho #10: "mạch nước" phải là nước tự trồi lên, không ống, vòi, máng; "châu thổ" phải là châu thổ thật, không phải cửa sông thường; "hồ miệng núi lửa" phải đúng miệng núi lửa; "nguồn sông" là suối đầu nguồn, không phải khúc sông giữa đồng; "mưa" phải thấy rõ hạt hay màn mưa; "ấu trùng chuồn chuồn" đúng loài chuồn chuồn (không nhầm phù du, cà cuống). Brief nào designer không chắc thì ghi "chưa chắc đúng khoa học" vào ticket để tester đối chiếu.
10. **Ảnh mượn từ chủ đề khác mở lại, phóng to, xét như ảnh mới** (lỗi chim cánh cụt có ba du khách, mưa có nhà gỗ làm chủ thể, diều có bạn nhỏ của SK-067). Ảnh dễ được mượn cho #10 và phải xem lại: `tray_river` của *Đất và nước trên Trái Đất* (sông có đò), `explore_erosion` và cửa sông q4 của *Đá và đất* bài 6, `q3_river` của #9 bài 6 (đoàn thuyền chở khách), ảnh sông, hồ của Explorer #9. Lỗi ở ảnh mượn: làm mục riêng trong `song-ho-va-vong-tuan-hoan-nuoc`, không sửa file chủ đề khác, ghi vào ticket cho PM.
11. **Một ảnh không xuất hiện hai lần trong một lượt quiz**, kể cả hình câu `true_false` (app hiện hình này) với lựa chọn, thẻ của câu khác (lỗi `q3_sand`/`q6` bài 1, `q2_condense`/`q6` bài 6 của SK-067). Hình câu hỏi app ẩn (mọi lựa chọn có hình) không tính. Hai ô Học của hai bài không chung một ảnh và một `alt`; một ảnh không làm hình cho hai từ vựng khác nghĩa.
12. **`alt` khớp ảnh thật sau khi chọn** (lỗi "green hills" cho cánh đồng phẳng, "icy land" cho bãi sỏi của SK-067). Ghi chú designer có cột "câu tả ảnh thật" (EN · VI) cho **mọi** ảnh lệch brief, kể cả lệch nhỏ; content-editor sửa `alt` và brief theo cột này trước tester vòng 2.

**Không dùng**
- Bản đồ, quả địa cầu, ảnh vệ tinh hay ảnh từ vũ trụ thấy vùng Đông Nam Á, kể cả ở mép; **không ảnh vệ tinh châu thổ Mê Kông, sông Hồng** (Quyết định 11).
- Đập, nhà máy thuỷ điện, kênh bê tông, đê, tàu hút cát, giếng khoan, ống bơm, rác, nước bẩn, cá chết.
- Thuyền du lịch, thuyền chở khách, nhà ven sông, cầu làm chủ thể; người câu cá, tắm, bơi, chèo thuyền, đứng mép thác.
- Lũ ngập nhà, người; cảnh sạt lở có nhà (*Thời tiết và thiên tai* đã dạy).
- Con vật bị bắt, trong bể nuôi, trong lưới, trên tay người.
- Hình có chữ, số, nhãn, logo, watermark.

**Nét hình vẽ (kế thừa SK-065 Quyết định 1–3, SK-067 mục E)**
- Mọi hình vẽ mới là **giấy cắt style E**: lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-068)".
- Một câu quiz, một kệ Chơi chỉ một kiểu hình; đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp và ngược lại.
- **Không mũi tên, không chữ, không số.** Dòng chảy, đường đi của nước thể hiện bằng chuỗi khung (hai tới bốn khung cùng cảnh), dải giấy mảnh khép kín như dải quỹ đạo SK-065 (không đầu mũi tên), và vị trí của nước ở từng khung. Hơi nước không nhìn thấy: không vẽ làn khói cho "hơi nước" (SK-067 Quyết định 5); khung bay hơi chỉ có Mặt Trời và mặt nước lấp lánh.
- Bộ mảnh dùng lại: `design/illustrations/nuoc-doi-dang/` (mây, băng, giọt nước, mặt nước), `design/illustrations/dai-duong/` (biển, các lớp nước), hình các lớp đất của *Đá và đất* bài 12 (lát cắt), `design/illustrations/he-mat-troi/` (`kit.mjs`, `lib.mjs`). Dựng thêm: núi tuyết, suối, thác, hẻm núi nhiều lớp đá, châu thổ nhiều nhánh, lát cắt nước ngầm có mạch nước, chim di cư, chuồn chuồn.
- Hình vẽ dự kiến (designer ghi đủ danh sách vào ticket và `_topic.md`):
  - bài 1: chuỗi khung đường đi một dòng sông từ núi ra biển (bốn khung cùng phong cảnh) nếu không có bốn ảnh cùng nét;
  - bài 2: chuỗi khung hẻm núi sâu dần (ba khung cùng cảnh); ô "Cùng người lớn";
  - bài 3: chuỗi khung lọ nước bùn để yên (bùn lắng) hay khúc sông chậm lại (phù sa lắng), nếu không có ảnh cùng cảnh;
  - bài 4: ô "Cùng người lớn"; sơ đồ ba cách hồ hình thành chỉ khi không có ảnh;
  - bài 5: lát cắt sườn đồi (đất, lớp cát có nước, đá, mạch nước trồi ra ở chân đồi);
  - bài 6: cảnh toàn vòng tuần hoàn và chuỗi bốn khung cùng cảnh; bốn thẻ `order_sequence` (Quyết định 7).
- **Xem mẫu trước:** vẽ hai mẫu (bài 6 cảnh toàn vòng tuần hoàn kèm một khung chuỗi, bài 5 lát cắt nước ngầm), gửi phiên chính xem, rồi mới vẽ hết. Khung nào designer thấy không đọc được nếu thiếu mũi tên thì ghi lệch vào ticket kèm ảnh, PM quyết; không tự thêm mũi tên.

**Khung ảnh:** theo luật 1–5 "Khung ảnh, ghép ý chính, nguồn ảnh" của `content/TEMPLATE.md`. `images fetch` 0 lỗi, 0 dòng "Ảnh lệch khung" cho `song-ho-va-vong-tuan-hoan-nuoc`.

### F. (không dùng; giữ chữ cái theo khuôn SK-066)

### G. content-editor ghi luật ảnh mới vào `content/TEMPLATE.md`

Thêm vào cuối danh sách "Khung ảnh, ghép ý chính, nguồn ảnh" (sau luật 8) bốn luật 9–12, rút từ SK-067:
9. không bàn tay, không người làm chủ thể; không vật có nhãn, chữ (mục E luật 7–8);
10. ảnh đúng khoa học, không chỉ đúng hình (mục E luật 9);
11. ảnh mượn chủ đề khác xem lại như ảnh mới; một ảnh không hiện hai lần trong một lượt quiz, kể cả hình câu `true_false` (mục E luật 10–11);
12. `alt` khớp ảnh thật; designer ghi câu tả ảnh thật cho mọi ảnh lệch brief (mục E luật 12).
Thêm vào luật một kiểu hình (đoạn **Hình**): ảnh đen trắng, gần đơn sắc, hình cắt nền studio là kiểu khác (mục E luật 5). Thêm "Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (SK-068)" vào danh sách chủ đề được dùng giấy cắt cả chủ đề.

### H. Phiên chính

0. **Ghi chép Oak:** dòng lesson 14 đã có ở `docs/oak/introduction-to-states-of-matter-and-changing-states.md` (mở 24/11). Đọc lại trước khi giao content-editor; thiếu ý nào ở mục A2 thì bổ sung dòng đó, ghi ngày.
1. Sau khi content-editor chốt slug: `ids` theo thứ tự `_topic.md`, bài 1 … bài 7.
2. Sửa `content/syllabus.json`, khối `new-rivers-and-lakes`: gắn `topic_id` và 7 `lesson_id`; `level` theo `_topic.md` (Quyết định 3). Tên bài, `oak_lessons`, `statutory` không đổi. Khối khác không đổi một byte.
3. `node tools/content-cli/src/cli.ts validate content` → 0 lỗi; "3 nhóm, 40 chủ đề, 317 bài"; dự kiến 124 → **131** bài có `lesson_id`.
4. `images fetch` cho `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc`.
5. `tts --lang en`, `tts --lang vi` cho 7 bài.
6. `build`, `check-pack`.
7. Chạy thử **một lần** trên simulator **iPhone 16** (`3E0435D8…`; không iPhone 16 Pro, không mở máy khác, không chạy lặp). Gợi ý chơi bài 6 (vòng tuần hoàn, câu `order_sequence`) tới màn Thưởng. **Xem từng ảnh** của mọi màn bài đó (Khởi động, Học, kệ Chơi, Quiz, Tổng kết, Thưởng), phóng to khi cần: người, bàn tay, chữ, nhãn, ảnh lặp, `alt` lệch (luật ảnh 7–12). SK-067 bắt được chai có nhãn và bàn tay cầm đất chỉ ở bước này. Lướt ô Học bài 2, 4 (ô "Cùng người lớn"). Ảnh chụp ghi vào ticket.

**Luật chạy test (rút từ SK-066, SK-067):** mọi `xcodebuild test` chạy **có hẹn giờ tự dừng** (unit 40 phút, một UI test 20 phút), chỉ trên đúng máy iPhone 16 ở trên. Treo hay báo "Invalid device state", "server died" thì dừng, khởi động lại đúng máy đó, chạy lại **một** lần, ghi vào ticket. Không để lượt test đứng qua đêm.

### I. ios-dev (chỉ test và một khoá chuỗi)

- Test đếm theo gói (grep lại, kể cả dạng `count ==`, mảng số; số mới lấy từ gói thật, không tính tay):
  - `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift` (124 khay; dự kiến 131; thêm kiểm `song-ho-va-vong-tuan-hoan-nuoc` có 7 khay);
  - `Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift` (122 kho từ; số mới từ gói);
  - `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` (thêm kiểm #10: `topic_id`, 7 bài đủ `lesson_id`; #1–#10 có 67 `lesson_id`);
  - `ScienceKidsTests/OnboardingTests.swift` (`packLessonsTakeTheirSlots`: `[5, 5, 4, 4, 5, 14, 8, 8, 7, 7]`, 67 bài chơi được);
  - `ScienceKidsUITests/SK047FlowUITests.swift` (`testSK062RunThrough`: "Sắp có" từ #11; 60 → 67);
  - `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`designerTableOnThePack`: thêm dòng các bài #10);
  - `Packages/SKKit/Tests/ContentKitTests/JourneySegmentTests.swift` dòng kiểm `new-rivers-and-lakes`: chạy lại, không cần sửa nếu xanh.
- Thêm khoá `collectible.set.rivers_lakes` vào `Localizable.xcstrings`: EN "River and lake cards", VI "Thẻ sông và hồ"; `InfoPlistTests.collectibleSetNames` thêm `rivers_lakes`.
- Chạy test theo luật ở mục H. Báo lại dòng bảng ghép ý chính "yếu" của #10 cho content-editor.

### J. Tester

- **Vòng 1 (chữ) làm đủ, không để vòng sau:**
  - rà chữ 7 bài bằng script khuôn SK-066, SK-067 (`chk.py`, `ban.py` với chữ cấm mục B luật 4, `kp.py`, `img.py`, `leak.py`): luật chung mục B, ranh giới mục C, an toàn mục D;
  - **đối chiếu bài 6 với sáu ý bắt buộc của Oak lesson 14** (mục A2), bảng ý → ô Học, câu quiz;
  - đối chiếu `[CẦN KIỂM]` với một nguồn mở ngay ở vòng 1 (USGS Water Science School mở bằng trình duyệt nếu `curl` bị chặn, NPS, NOAA, NASA Earth Observatory, U.S. Fish and Wildlife Service); ghi bảng khớp, khớp một phần, lệch, chưa đối chiếu;
  - bảng G1–G5 cho 7 bài, có cột "ví dụ Việt Nam đứng cạnh ví dụ nào".
- **Vòng 2 (ảnh, clip):**
  - giấy phép, credit cơ quan, khung; đo cạnh dài mọi ảnh trong gói của `song-ho-va-vong-tuan-hoan-nuoc` (đọc `width`, `height` ở `manifest.json`), liệt kê ảnh < 600 px, ảnh dùng từ ba chỗ trở lên;
  - **mở từng ảnh** (montage như `montall.py`, `zoom*.png` của SK-067), kể cả ảnh mượn chủ đề khác, kiểm đủ luật ảnh 1–12 mục E và danh sách "Không dùng"; ảnh có người, bàn tay, chữ, nhãn; ảnh đúng khoa học (luật 9); ảnh vệ tinh, ảnh từ vũ trụ: kiểm từng khung không thấy Đông Nam Á;
  - ảnh lặp trong một lượt quiz (luật 11), kể cả hình câu `true_false`;
  - `alt` khớp ảnh thật ở mọi chỗ (luật 12);
  - hai đáp án đúng của mọi câu `multi_choice`: mở ảnh, báo cặp trông giống nhau; kiểu hình trộn trong một câu, một kệ (`mix.py`);
  - lọc clip VI máy nghe sai từ khoá, ưu tiên "phù sa", "châu thổ", "hẻm núi", "thác", "nước ngầm", "mạch nước", "ốc đảo", "vòng tuần hoàn", "ngưng tụ", "chuồn chuồn", tên riêng mới (A-ma-dôn, An-đét, Đa-nuýp, I-goa-xu, Vích-to-ri-a, Ni-a-ga-ra, Cô-lô-ra-đô, Mi-xi-xi-pi, Lê-na, Ô-ca-van-gô, Bai-can, Pan-ta-nan, Ê-vơ-glây, Xa-ha-ra, Plây-cu).
- Không chạy simulator khi phiên chính hay ios-dev đang dùng máy (luật một máy).

### K. dev (nên làm, không chặn; mang từ SK-067 mục K)

Thêm cảnh báo vào `images fetch` hoặc `check-pack` (`tools/content-cli`):
- ảnh sau xử lý có cạnh dài < 600 px → `image_small` kèm khoá;
- một asset (cùng `sha256`, hoặc cùng `source_url`) dùng từ ba chỗ trở lên trong một bài, vừa là lựa chọn câu này vừa là thẻ câu khác, **hoặc hiện hai lần trong một lượt quiz** (tính cả hình câu `true_false`; không tính hình câu hỏi app ẩn theo `image-slots.json` `hide_question_image_with_picture_choices`) → `image_reused`;
- nguồn StockSnap: lấy bản gốc thay cho `img-thumbs/960w` (SK-067 tester vòng 2 góp ý 2; ảnh hưởng #6–#9).
Unit test cho từng cảnh báo; `npm test` xanh. Chạy trên `nuoc-doi-dang` để có số thật (dự kiến bắt `Iceberg Ocean` 4 chỗ của SK-067 nếu đếm cả chủ đề; trong một bài thì 0). Lượt này mà K vẫn chưa làm thì PM tách thành ticket riêng khi đóng SK-068.

*(25/11, PM)* K chưa làm. PM tách thành [SK-069](SK-069-content-cli-image-warnings.md), không chặn. SK-069 thêm bốn đề xuất tester đưa ra ở ticket này:
1. `image_small` tính cả ảnh warmup mượn qua `same_as`. Tester vòng 2 lỗi chặn 5 lọt lưới chính vì chỗ này.
2. Cảnh báo `alt_words_en` cho `alt` EN quá 10 từ, vì `validate` không đếm `alt` (tester vòng 2 góp ý 5).
3. `images fetch` tải bản gốc khi `crop` nhỏ, để ảnh cắt từ bản 1280 px không tụt dưới ngưỡng (Lower Twin 623 px, `q3_hail`, `vocab.river_mouth`; tester vòng 3 nên sửa 2).
4. Cảnh báo trộn kiểu hình không phân loại theo `credit.source`, vì ảnh chụp đã ghép hay chỉnh sẽ bị báo nhầm (tester vòng 3 nên sửa 10).

### Ngoài phạm vi

- Soạn #11–#14. Mỗi chủ đề một ticket.
- Đổi danh mục (số bài, tên bài), lộ trình Scientist (chờ Duy).
- Cho phép `oak_lessons` trong chủ đề `new` (đổi validator; Câu hỏi còn mở 3).
- Hình động (nước chảy, mưa rơi): app chỉ hiện hình tĩnh.
- Sửa ảnh của chủ đề đã commit khi mượn mà thấy lỗi: ghi vào ticket, PM quyết ở ticket khác.
- Đọc chuyên môn `[CẦN KIỂM]`; Duy nghe clip VI.

## Tiêu chí nghiệm thu

*(25/11, PM tick theo "Nghiệm thu PM (25/11)" cuối ticket; bằng chứng từng dòng ở đó.)*

### content-editor
- [x] `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/` có `_topic.md` và 7 bài đủ các mục TEMPLATE; tên EN · VI khớp từng chữ danh mục; `order` 1–7 khớp số đầu tên file; `stage` theo mục A.
- [x] `_topic.md` có bảng map bài 6 → Oak lesson 14; **bài 6 có đủ sáu ý bắt buộc ở mục A2**, mỗi ý chỉ ra được ô Học hoặc câu quiz chứa nó; mục tiêu "I can…" bài 6 lấy theo lesson 14 (các bài khác tự đặt).
- [x] Mỗi bài có 3 ý chính đúng ý mục B (được sửa chữ, không đổi ý); ô Học đầu nhắc lại ý ghi ở bài đó; Khởi động không trỏ bài Explorer.
- [x] Mỗi bài đạt luật chung 6; cả chủ đề đủ ba mốc `recall_from` và có ít nhất một câu q6 Na nói đúng.
- [x] `validate` báo 0 `image_missing` ở `song-ho-va-vong-tuan-hoan-nuoc`.
- [x] Grep chữ cấm (luật chung 4) trên chữ bé nghe → 0 dòng; "water cycle", "vòng tuần hoàn" chỉ ở bài 6, 7; 0 chỗ "precipitation", "ô nhiễm", "đập", "thuỷ điện", "hoà tan", "steam", "bản đồ".
- [x] Câu an toàn chỉ ở ô "Cùng người lớn" bài 2, bài 4; không câu Khởi động, Quiz nào hỏi an toàn, bơi, đuối nước.
- [x] Bảng ghép ý chính với ô Học có trong `_topic.md`; mọi ý chính chung ≥ 2 từ EN với ô của nó.
- [x] G1–G5: tên bài, Mục tiêu, ý chính không có tên người, nước, nghề, dụng cụ; mọi ví dụ Việt Nam đứng cạnh ví dụ nơi khác; ví dụ sông, hồ, thác ở ít nhất bốn châu lục; tên gọi thống nhất theo mục B luật 5.
- [x] `grep -h '^misconception:' content/*/*/*.md | sort | uniq -d` rỗng; 7 key khai báo ở `_topic.md`.
- [x] Mọi số liệu, khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
- [x] `content/TEMPLATE.md` có luật 9–12 ở mục G, câu kiểu hình (ảnh đơn sắc, nền studio) và dòng "Discoverer #10 (SK-068)".
- [x] `alt` và brief đã sửa theo cột "câu tả ảnh thật" của designer trước tester vòng 2.

### designer
- [x] 7 file chọn ảnh ở `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/`, 0 khoá thiếu. Ảnh chỉ CC0, PD, PDM, CC BY có ghi công; đã mở trang gốc; credit cơ quan đúng.
- [x] 0 ảnh < 600 px cạnh dài (nguồn và sau cắt); không ảnh nào dùng quá ba chỗ trong một bài; không ảnh vừa là lựa chọn câu này vừa là thẻ câu khác; không ảnh hiện hai lần trong một lượt quiz.
- [x] 0 ảnh có người, bàn tay làm chủ thể; 0 ảnh có chữ, nhãn, số, logo, watermark; 0 đập, thuyền du lịch, rác, nước bẩn; 0 bản đồ, ảnh vệ tinh thấy Đông Nam Á.
- [x] Ảnh mượn chủ đề khác đã mở lại, phóng to; lỗi (nếu có) đã thay bằng mục riêng trong chủ đề này và ghi vào ticket.
- [x] Ghi chú designer có cột "câu tả ảnh thật" EN · VI cho mọi ảnh lệch brief; ảnh "chưa chắc đúng khoa học" liệt kê riêng.
- [x] Hai đáp án đúng của mọi câu không trông giống nhau; cặp ảnh so sánh cùng cảnh (hoặc chuỗi khung giấy cắt); một câu, một kệ một kiểu hình (kể cả ảnh đơn sắc, nền studio).
- [x] Hình vẽ mới là giấy cắt style E đúng mục E (không mũi tên, không chữ, không làn khói cho hơi nước); danh sách ở ticket và `_topic.md`.
- [x] Hai mẫu (bài 6 vòng tuần hoàn, bài 5 nước ngầm) qua phiên chính trước khi vẽ hết (ghi ngày, đường dẫn ảnh).
- [x] `images fetch` cho `song-ho-va-vong-tuan-hoan-nuoc`: 0 lỗi, 0 dòng "Ảnh lệch khung".

### phiên chính
- [x] Dòng lesson 14 của ghi chép Oak đã đọc lại, đủ sáu ý mục A2, trước khi content-editor soạn bài 6.
- [x] `content/syllabus.json`: khối #10 có `topic_id`, 7 `lesson_id`, `level` khớp `_topic.md`; các khối khác không đổi một byte (`git diff -U0` chỉ trong khối #10).
- [x] `validate content`: 0 lỗi; "3 nhóm, 40 chủ đề, 317 bài"; 131 bài có `lesson_id`.
- [x] `tts` EN và VI; `build` exit 0; `check-pack` OK.
- [x] Chạy thử một lần trên iPhone 16: #10 không còn "Sắp có"; chơi trọn bài 6 tới màn Thưởng, thẻ vào bộ "Thẻ sông và hồ" · "River and lake cards"; đã xem từng ảnh mọi màn bài đó (ghi số ảnh đã xem, lỗi thấy được); màn Tổng kết mỗi ý chính có ảnh đúng ý; ô "Cùng người lớn" bài 2, 4 hiện đúng. Ảnh chụp ghi vào ticket.

### ios-dev
- [x] Các test đếm ở mục I đã sửa theo gói mới; grep lại không còn số cũ.
- [x] Khoá `collectible.set.rivers_lakes` có; `InfoPlistTests` xanh.
- [x] Unit test xanh trên iPhone 16, chạy một lần có hẹn giờ; UI test có số đếm chạy riêng một lần có hẹn giờ.

### tester
- [x] Vòng 1 có đủ: rà chữ, bảng G1–G5, đối chiếu sáu ý Oak lesson 14, đối chiếu `[CẦN KIỂM]`; lượt cuối 0 lỗi chặn.
- [x] Vòng 2 có đủ: mở từng ảnh (kể cả ảnh mượn), luật ảnh 1–12, ảnh lặp trong lượt quiz, `alt` khớp ảnh; danh sách cạnh dài và ảnh dùng nhiều chỗ; lượt cuối 0 lỗi chặn.
- [x] Danh sách clip VI nghe thử cho Duy.

### dev (không chặn đóng ticket)
- [ ] Cảnh báo `image_small`, `image_reused` (gồm ảnh lặp trong một lượt quiz) có test; StockSnap lấy bản gốc; `npm test` xanh; số thật trên `nuoc-doi-dang` ghi vào ticket. *(25/11: chưa làm; PM chuyển sang [SK-069](SK-069-content-cli-image-warnings.md), kèm bốn đề xuất mới của tester.)*

### pm (đóng ticket)
- [x] Tick từng tiêu chí kèm bằng chứng; cập nhật `syllabus.md` mục 0, 4 (#10 đã soạn; Discoverer 67/97), `docs/tasks.md`, `docs/backlog/README.md`, `technical-plan.md`, `prd.md` nếu có số bài đã soạn; trạng thái `review`. Mục K chưa làm thì mở ticket riêng.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- SK-066, SK-067 đã commit (`cceed3a`): Khởi động trỏ được mọi bài #1–#9; bộ mảnh `design/illustrations/nuoc-doi-dang/`, `dai-duong/` dùng được; số đếm test bắt đầu từ 124 bài.
- content-editor viết `_topic.md` và khung bài song song với mục H bước 0; bài 6 chốt sau khi phiên chính xác nhận dòng lesson 14. Designer bắt đầu ngay: dựng bộ mảnh (núi tuyết, suối, thác, hẻm núi, châu thổ, lát cắt nước ngầm) và tìm ảnh thật (thác, hẻm núi, châu thổ chụp từ máy bay, hồ miệng núi lửa, vùng ngập nước có chim, ốc đảo, mạch nước); hình theo brief đợi `.md`.
- Không chặn mốc pilot 16/1/2027: #10 ngoài pilot.

**Quyết định đã ghi** (PM chốt 24/11 theo chế độ auto)
1. **Thư mục `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/`**, slug theo bảng mục A. Lý do: theo tên VI đầy đủ như `dai-duong`; tránh `song-va-ho` vì trùng slug bài Explorer #9 bài 4.
2. **Tên 7 bài giữ như danh mục;** không đề xuất đổi. Bản rà 20/11 đã đổi bài 3, 5, 7.
3. **`level` PM ước 12 điểm (A3 · B3 · C2 · D2 · E2), Mức 4**, thay `level: 2` tạm của SK-062. Lý do: nước ngầm, vòng tuần hoàn, hẻm núi hình thành là ẩn hoặc theo thang thời gian rất lớn (A3); cần #6 và #9 (B3); quan niệm sai sửa được bằng quan sát (C2); thuật ngữ dễ đọc (D2); quan sát theo thời gian, xếp thứ tự (E2). content-editor chấm ra khác thì đổi cả `_topic.md` và danh mục ở bước H2; thứ tự chủ đề không đổi.
4. **Danh mục giữ `oak_lessons: []`, `statutory: false` cho bài 6; không ghi `oak_unit_ref`.** Lý do: validator cấm `oak_lessons` trong chủ đề `new`; đổi luật là việc ngoài phạm vi. Bù lại: bảng map ở `_topic.md`, ghi chép Oak, và tiêu chí nghiệm thu đòi đủ sáu ý bắt buộc của lesson 14.
5. **"water cycle", "vòng tuần hoàn" chỉ xuất hiện từ bài 6.** Lý do: bản rà 20/11 mục 8.2 định bài 6 là bài ghép những gì bé vừa học; gọi tên một lần, đúng chỗ. Bài 1 nói "sông chảy ra biển" mà không khép vòng.
6. **Không dạy chữ "precipitation".** Bài 6 nói "mưa, tuyết, mưa đá đều là nước từ mây rơi xuống", đủ ý Oak "precipitation không chỉ là mưa". Lý do: thuật ngữ gốc Latin, khó phát âm cho 7–9 tuổi (rubric D3); Scientist dạy chữ.
7. **Vòng tuần hoàn vẽ không mũi tên:** ô Học là cảnh toàn giấy cắt có dải giấy khép kín (không đầu mũi tên) cộng chuỗi bốn khung cùng cảnh, mỗi khung sáng một chặng; khung bay hơi không vẽ làn khói. Quiz dùng `order_sequence` bốn thẻ có `prompt` cố định chỗ bắt đầu ("Start at the sea"), vì vòng không có điểm đầu. Lý do: giữ luật không mũi tên của SK-065, đúng Quyết định 5 SK-067 về hơi nước, và chấm được một đáp án duy nhất.
8. **An toàn gần nước chỉ ở ô "Cùng người lớn" bài 2 (thác) và bài 4 (hồ, đầm)**, đúng bản rà 20/11 mục 4; không câu quiz; không ảnh người bơi, tắm, đứng mép nước.
9. **Không ô nhiễm, đập, thuỷ điện, hút cát, khai thác nước ngầm, sụt lún, đê, kênh ở #10**, cả chữ lẫn hình. Lý do: bản rà 20/11 mục 4 gộp mọi ý con người làm về #14.
10. **Không dùng địa danh nằm trên đường biên giới** (thác Bản Giốc); ví dụ thác Việt Nam lấy ở Tây Nguyên. Lý do: cùng tinh thần luật pháp lý SK-058. Duy muốn dùng Bản Giốc thì nói (Câu hỏi còn mở 2).
11. **Ảnh từ trên cao:** không bản đồ, không ảnh vệ tinh hay ảnh từ vũ trụ thấy Đông Nam Á, kể cả châu thổ Mê Kông, sông Hồng. Châu thổ nơi khác ưu tiên ảnh chụp từ máy bay; ảnh NASA từ vũ trụ chỉ dùng khi khung không có Đông Nam Á, không chữ, không đường biên, tester kiểm từng khung. Ảnh mặt đất, flycam thấp ở Việt Nam được dùng (PM chốt ở SK-067: luật chỉ cấm bản đồ và ảnh vệ tinh).
12. **Bộ thẻ mới `set: rivers_lakes`**, "River and lake cards" · "Thẻ sông và hồ"; thẻ bài 7 là thẻ hiếm; không dùng lại `mekong_delta_card`, `frog_card`, `kingfisher_card`.
13. **Hang đá vôi chỉ một câu ở bài 5** ("qua rất lâu, nước ngầm khoét đá vôi thành hang"), không chữ "hoà tan", không nhũ đá. Lý do: Explorer #9 bài 6 để ý "hang do nước bào mòn" cho #10; nhũ đá và mức hiểu để Scientist #3.
14. **Luật rút từ SK-067 thành luật ticket:** sáu luật ảnh mới (mục E 7–12) và câu kiểu hình; bốn luật vào `TEMPLATE.md` (mục G); phiên chính xem từng ảnh khi chạy thử (mục H bước 7); tester vòng 2 mở từng ảnh kể cả ảnh mượn (mục J); ảnh lặp trong lượt quiz vào cảnh báo máy (mục K).

*PM chốt thêm 25/11 khi nghiệm thu (chế độ auto):*

15. **Mười mục "Nên sửa" của tester vòng 3 và bốn góp ý khi chạy thử: không sửa trong ticket này.** Lý do: tester vòng 3 không còn lỗi chặn. #10 nằm ngoài pilot, chưa phát hành, nên chưa trẻ nào thấy các ảnh này. Sửa thêm thì phải đóng gói lại và chạy tester vòng 4, làm chậm việc commit. Các mục ảnh, hình gom vào một lượt sửa ảnh #10 (`docs/tasks.md` mục 4). Thứ tự ưu tiên khi làm lượt đó:
    1. bài 4 `q4_lower`/`q4_pools` (câu `order_sequence` có chấm điểm);
    2. bài 5 `q3_clay`;
    3. bài 4 `explore_recall` Lower Twin (chờ SK-069 tải bản gốc);
    4. `tray_seep`;
    5. ảnh mây có turbine;
    6. `tray_snow`;
    7. các mục còn lại.
16. **Bài 5 `q3_clay` (đã đổi hai lần): chốt một hướng.** Lần sau dùng mặt đất sét ướt **mờ, không bóng**, có một mốc cỡ (cỏ, sỏi) như `q3_sand`. Nếu không tìm được ảnh hợp lệ thì vẽ giấy cắt, và đổi cả bốn lựa chọn q3 sang giấy cắt cho cùng kiểu (luật 5). Không thử thêm ảnh bóng.
17. **Bài 5 `tray_oasis2` (49 Palms, không thấy nước): giữ.** Thẻ từ `oasis` đã là hồ Gaberoun, có nước. Ốc đảo cọ ở 49 Palms là ốc đảo thật; nhãn "Palm oasis" khớp ảnh.
18. **Bài 6 w3 và ô Học 3 dùng chung ảnh mưa trên núi: giữ.** Không phạm luật 11, vì luật này chỉ tính trong một lượt Khởi động + Quiz.
19. **Khay sức chứa 4 lấn lề phải (còn khoảng 7 pt): nhận.** Lỗi đã có từ #7 và ios-dev đã tính. Gộp vào việc bố cục chip kệ Chơi ở `docs/tasks.md` mục 4.
20. **Bài 7 q3 giữ `multi_choice` một đáp án đúng** (content-editor đề xuất, tester vòng 2 góp ý 2). Lý do: đổi sang `single_choice` hay thêm đáp án đều làm `multi_choice_correct_spread` báo lỗi. TEMPLATE đã cho phép một câu một đáp án đúng.
21. **Cách đếm "chỗ" của luật 2 (≤ 3 chỗ một bài):** tính mọi chỗ khai báo, **kể cả** hình câu hỏi app ẩn. Luật 11 (không hiện hai lần trong một lượt quiz) thì **không** tính hình bị ẩn. Designer và tester vòng 2–3 đã đếm theo cách này. SK-069 viết cảnh báo theo đúng hai cách đếm đó.
22. **Quan niệm sai Oak "vòng tuần hoàn chỉ chạy khi trời nóng" nằm ở q5 (DOK 2), không ở q6 lời Na: giữ.** Ý vẫn đủ: q5 là câu Đúng/Sai chấm điểm, còn q6 dành cho `rain_is_new_water`.
23. **Bốn đề xuất tester cho dev chuyển sang [SK-069](SK-069-content-cli-image-warnings.md) cùng mục K:**
    - `image_small` tính cả ảnh `same_as` ở warmup;
    - cảnh báo `alt_words_en`;
    - tải bản gốc khi crop nhỏ;
    - không phân loại kiểu hình theo `credit.source`.

**Câu hỏi còn mở** (không chặn)
1. *(chuyên môn, Duy)* `[CẦN KIỂM]` của 7 bài; nghe clip VI (tên riêng mới ở mục J; "phù sa", "châu thổ", "chuồn chuồn").
2. *(Duy, pháp lý)* Thác Bản Giốc nằm trên biên giới. Lựa chọn: (a) không dùng, lấy thác Tây Nguyên; (b) dùng như một ví dụ, không nhắc biên giới. **PM đề xuất (a)** (Quyết định 10). Nói trước khi content-editor soạn bài 2 thì đỡ sửa.
3. *(Duy, nếu muốn)* Oak lesson 14 (bắt buộc) không có dấu trong danh mục vì chủ đề `new` không được ghi `oak_lessons`. Lựa chọn: (a) giữ, dấu vết ở `_topic.md` và ghi chép Oak; (b) cho dev đổi validator, cho phép một bài của chủ đề `new` ghi `oak_lessons`. **PM đề xuất (a)**: một lesson, đã truy được; đổi luật kéo theo test của content-schema và app.
4. *(Duy, nếu muốn đổi)* Quyết định 6 (không dạy chữ "precipitation"). Muốn theo đúng từ khoá Oak thì thêm làm từ `extra` bài 6.
5. *(content-editor)* Key misconception và key thẻ ở mục B là gợi ý; đổi thì ghi lý do và nguồn quan niệm. *(25/11: đóng. 7 key đã khai báo, không trùng.)*

*Tình trạng 25/11 (PM nghiệm thu):*
- **Câu 1:** còn mở, chờ Duy.
  - `[CẦN KIỂM]`: 56 dòng. Tester vòng 1 đối chiếu: 14 khớp, 5 khớp một phần, 3 lệch nguồn (đã sửa dòng `>`), 34 chưa đối chiếu.
  - Clip VI: 58 clip máy còn đánh dấu, danh sách ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/nghe-thu/00-danh-sach.txt`. Nặng nhất: "Crây-tơ", "khoét", "giếng", "sỏi cuội", "chuồn chuồn", "và" trong tên bài 4, "khe nứt" → "khe nước", và clip 55 "mây" có thể câm.
  - Clip sinh lại ở lượt đóng gói 03:26 chưa ai lọc: nhãn "Mạch nước sườn đồi", "mạch nước trên sườn đồi", ví dụ từ `spring` bài 1 và 5, `hint` q3 bài 5.
- **Câu 2, 3, 4:** còn mở, chờ Duy. Nội dung hiện theo đề xuất của PM: không dùng Bản Giốc, thác Việt Nam là Đray Nur; dấu Oak lesson 14 ở `_topic.md` và ghi chép Oak; không dạy chữ "precipitation".

## Ghi chú designer (đợt 1: mẫu)

24/11, designer. Đợt này làm hai việc theo mục E: hai mẫu giấy cắt (bài 6 vòng tuần hoàn không mũi tên, bài 5 lát cắt nước ngầm) để phiên chính duyệt trước khi vẽ hết, và danh sách ứng viên ảnh thật cho 7 bài. Bài `.md` chưa có nên chưa có key hình: chưa tạo file chọn ảnh JSON, chưa sửa `content/discoverer/`, `_topic.md`.

**File repo đã đổi**
- `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/` (mới): `river.mjs` (bộ mảnh #10), `samples.mjs` (hai mẫu, tờ kiểm khung), `svg/` (7 SVG).
- `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/` (mới): 7 JPEG tên tạm `mau.*.jpg` (bảng dưới). Đổi thành `<slug>.<khoá>.jpg` khi bài có key; chưa nằm trong file chọn ảnh nào, nên `images fetch` chưa đọc tới.
- Mục này.

Chạy lại từ gốc repo: `node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/samples.mjs --sheet <thư mục tờ kiểm khung>`.

**1. Bộ mảnh** (`river.mjs`)

Dùng lại `g`, `path`, `circle`, `poly`, `blob`, `mix`, `rng` của `../he-mat-troi/lib.mjs`; `sunDisc` của `../he-mat-troi/kit.mjs`; `seaDoc` (bóng nâu mực), `waveSurface`, `tree`, `SEA` của `../dai-duong/sea.mjs`; `ICE` của `../nuoc-doi-dang/ice.mjs`, `P2` (màu núi xám xanh) của `../nuoc-doi-dang/parts.mjs`. Không sửa file của #7, #8, #9. Mọi màu là token hay pha hai token (`RV` trong file ghi pha gì); màu lát cắt đất lấy đúng hai màu nâu của hình các lớp đất *Đá và đất* bài 12.

| Mảnh | Hàm | Lớp giấy |
| --- | --- | --- |
| Dải vòng nước | `cycleBand` | dải giấy sáng khép kín (Catmull-Rom khép), trong mờ, **không đầu, không mũi tên**, như dải quỹ đạo SK-065; `lit` phủ giấy vàng hoè lên đúng một chặng, hai đầu đoạn sáng tròn |
| Sông | `taperRibbon` | dải giấy hẹp ở nguồn, rộng dần ra cửa; lớp sẫm dưới, lớp sáng trên |
| Mây | `cloud` | cụm vòm tròn đáy phẳng, lớp sẫm lệch xuống, lớp mặt; mây trắng hay mây mưa xám chàm |
| Mưa | `rainCurtain`, `drop` | hạt mưa giấy hình giọt (đầu thon, đáy tròn), nghiêng nhẹ; không vạch, không nét đứt |
| Tuyết | `snowfall` | chấm giấy tròn và vài bông sáu cánh (mảnh tô kín) |
| Lấp lánh | `glints` | mảnh thấu kính nằm ngang trên mặt nước (vàng hoè nhạt hay giấy sáng) |
| Núi tuyết | `snowMountains` | khối núi xám xanh, mặt khuất bên phải, mũ tuyết răng cưa có mặt khuất |
| Tiện ích | `sampleCurve`, `yAt`, `smoothLine` | đường cong trơn, nội suy mặt đất và ranh giới lớp đất |

Bộ mảnh còn thiếu cho đợt sau (mục E): thác, hẻm núi nhiều lớp đá (chuỗi ba khung), châu thổ nhiều nhánh, lọ nước bùn lắng, chim di cư, chuồn chuồn, người lớn và bạn nhỏ cho ô "Cùng người lớn" (dùng `personBack` của #8). Sẽ thêm vào `river.mjs`, không đổi hàm đã có.

**2. Hai mẫu**

| Bài | File (`content/images/own/song-ho-va-vong-tuan-hoan-nuoc/`) | Khổ | Nội dung |
| --- | --- | --- | --- |
| 6 | `mau.vong-tuan-hoan.jpg` | 1024² (ô Học) | cảnh toàn: biển trái dưới có lấp lánh nắng; Mặt Trời trên trái; mây trắng trên biển; núi tuyết bên phải, mây mưa trên núi, mưa rơi xuống sườn, tuyết rơi lên đỉnh; hai suối từ chỗ tuyết tan nhập thành sông, sông rộng dần qua đồi, đồng bằng, đổ ra biển ở bờ cát. Dải giấy khép kín nhạt đi qua mặt biển → trời trên cao → dưới mây núi → sườn núi → dọc sông → cửa sông → về mặt biển. Không làn khói, không mũi tên |
| 6 | `mau.vong-tuan-hoan-1-bay-hoi.jpg` | 768×1024 (thẻ ~0,72) | cùng cảnh. Trời nắng vàng nhạt, Mặt Trời to nhiều tia, **không mây**, mặt biển lấp lánh dày (vàng hoè nhạt); đoạn dải từ mặt biển lên trời sáng vàng hoè. Hơi nước không vẽ |
| 6 | `mau.vong-tuan-hoan-2-may.jpg` | 768×1024 | cùng cảnh. Có mây trắng trên biển và mây trắng lớn trên núi; đoạn dải trên cao, từ mây biển sang mây núi, sáng |
| 6 | `mau.vong-tuan-hoan-3-mua-tuyet.jpg` | 768×1024 | cùng cảnh. Trời xám xanh, không Mặt Trời, mây mưa trên núi, mưa rơi xuống sườn, tuyết rơi lên đỉnh; đoạn dải từ mây xuống sườn núi sáng |
| 6 | `mau.vong-tuan-hoan-4-song-ve-bien.jpg` | 768×1024 | cùng cảnh. Hết mưa, mây nhỏ, Mặt Trời nhỏ; hai suối tuyết tan nhập sông, sông sáng hơn có lấp lánh; đoạn dải từ sườn núi theo sông ra biển sáng |
| 6 | `mau.vong-tuan-hoan-bon-khung.jpg` | 1024² | bốn khung trên vào lưới 2 × 2 (đọc trái sang phải, trên xuống) có bóng giấy; dự phòng cho ô Học thứ hai, **chỉ dùng ở khung dọc 0,8–0,89**, không dùng cho 4:3 |
| 5 | `mau.nuoc-ngam.jpg` | 1024² (ô Học) | lát cắt sườn đồi. Mây mưa trên đỉnh đồi, mưa rơi xuống cỏ. Từ trên xuống: cỏ răng cưa, đất mặt nâu có rễ; lớp cát sỏi, phần trên khô (hạt trên nền cát) có giọt nước đang thấm xuống, phần dưới ngấm nước (**hạt cát ngả gỉ đồng, nước gỉ đồng nằm trong chỗ trống giữa hạt**, không phải hồ ngầm, để khớp `groundwater_is_underground_lake`); đá gốc xám có ba khe đọng nước. Ở chân đồi, đất mặt hết, lớp cát ngấm nước chạm mặt đất trên một gờ đá gốc: nước tự trồi ra, liền màu với nước trong lớp cát, chảy thành suối sang phải; đá cuội, dương xỉ hai bên. Không giếng, không ống, không người |

Cách đọc vòng mà không có mũi tên: (1) dải khép kín cho thấy nước đi vòng, không có chỗ hết; (2) chuỗi bốn khung cùng cảnh, mỗi khung chỉ một đoạn dải sáng vàng hoè (vàng hoè là "bước hiện tại" trong luật màu style E) và vị trí của nước đổi theo khung (lấp lánh trên biển → mây → mưa, tuyết → sông). Thẻ `order_sequence` dùng bốn khung 768×1024; `prompt` cố định chỗ bắt đầu ở biển (Quyết định 7) nên đáp án duy nhất là 1 → 2 → 3 → 4.

Grep SVG: 0 `stroke`, 0 gradient, 0 `<text>`, 0 `<marker>`, 0 `<image>`. Không mũi tên, chữ, số; không làn khói.

**3. Khung đã xem** (tờ kiểm khung ngoài repo: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068/kiem-khung-mau-o-hoc.jpg`, `kiem-khung-mau-the.jpg`, `bon-the.jpg`; mỗi hình một hàng: ảnh nguyên có vạch khung, rồi khung 0,8, 0,89, 4:3, 0,72 cắt giữa, lấp khung như app)
- **Dọc 0,8 và 0,89 (ô Học):** `mau.vong-tuan-hoan` giữ đủ Mặt Trời, hai mây, mưa, tuyết, núi chính, sông, cửa sông, cả dải vòng (mép trái dải ở x ≈ 160, khung 0,8 giữ x 102–922). Núi sau bên phải bị cắt bớt, là nền. `mau.nuoc-ngam` giữ đủ mây, đỉnh đồi, mạch nước (x ≈ 636), đoạn suối đầu; mép trái lớp đất ra tới mép khung là chủ ý (lát cắt chạy tiếp). `mau.vong-tuan-hoan-bon-khung` giữ đủ bốn khung (x 157–867).
- **4:3:** `mau.vong-tuan-hoan` giữ y 128–896: đỉnh mây mưa ở y ≈ 140, sát mép nhưng không mất; đủ dải vòng. `mau.nuoc-ngam` giữ đủ mây (đỉnh y ≈ 140) và mạch nước. `bon-khung` mất mép trên, dưới hai hàng khung: không dùng cho 4:3.
- **Thẻ 0,72:** bốn thẻ 768×1024 (0,75) cắt còn 0,72 chỉ mất khoảng 15 px mỗi bên; không mất gì. Đặt bốn thẻ cạnh nhau (`bon-the.jpg`): bốn khung phân biệt được ở cỡ thẻ nhờ màu trời (vàng nhạt, xanh nhạt, xám xanh, xanh nhạt), mây và mưa, và vị trí đoạn sáng.

**4. Chưa chắc, cần phiên chính xem**
1. **Không mũi tên mà vẫn đọc được?** Tôi thấy đọc được nhờ chuỗi bốn khung; riêng cảnh toàn thì dải khép kín chỉ nói "đi vòng", không nói chiều. Chiều đi nằm ở chuỗi khung và câu chữ ô Học. Không ghi lệch; không thêm mũi tên.
2. ~~Đầu đoạn sáng vàng hoè là chấm tròn.~~ Đã bỏ hai chấm sau duyệt mẫu (xem "Sửa sau duyệt mẫu").
3. Khung 1 (bay hơi) chỉ có Mặt Trời to, trời không mây, biển lấp lánh và đoạn dải sáng đi lên: đúng luật không vẽ hơi nước. Bé có thể chưa hiểu "lấp lánh" là bay hơi; ô Học và lời Na cần nói "nước bay lên mà mắt không thấy". Ghi cho content-editor.
4. Khung 4 khác khung 1 chủ yếu ở đoạn sáng (dọc sông) và sông sáng, có suối tuyết tan. Nếu tester thấy khung 1 và 4 dễ lẫn ở cỡ thẻ nhỏ, đổi trời khung 4 sang xanh hơn hay thêm vũng nước đọng trên đồng.
5. Dải vòng đi qua sườn núi chính và dọc sông, nên phủ mờ một phần sông ở cảnh toàn. Đã để dải trong mờ (0,8) và hẹp (18 px); nếu vẫn rối thì kéo đoạn dưới của dải ra xa sông.
6. Lát cắt: lớp ngấm nước đặt dưới cả sườn đồi, dày hơn ở phía đỉnh đồi; mặt trên lớp ngấm nước gần nằm ngang, hạ dần về chân đồi. Đây là sơ đồ "biết", không vẽ đúng tỉ lệ; không có chữ "mực nước ngầm".
7. Ba khe đá gốc tô màu nước để gợi "nước đi qua khe đá" (ý chính 1 bài 5). Nếu content-editor muốn bỏ ý khe đá thì bỏ ba khe.
8. Trời xanh nhạt hai mẫu là giấy sáng pha "xanh băng" (chàm pha gỉ đồng) 20 %, đậm hơn trời của #8, để dải giấy sáng và mây trắng nổi lên. Nếu phiên chính muốn trời kem như #8 thì dải phải đổi sang giấy lõm sẫm.

### Sửa sau duyệt mẫu (24/11)

Phiên chính duyệt `mau.nuoc-ngam` (giữ nguyên) và bốn thẻ chuỗi; yêu cầu sửa dải ở cảnh toàn và bỏ chấm tròn. Đã làm (`samples.mjs`, `river.mjs`; 7 JPEG, 7 SVG xuất lại):
- **Dải vòng nước đi đúng hành trình, chạm từng chặng:** mặt biển dưới Mặt Trời → lên trời, cắt qua đám mây trắng → sang, cắt qua đám mây xám trên núi (vòng nhẹ trong mây, không góc gắt) → xuống theo màn mưa → chạm sườn núi ở nguồn sông → chạy dọc dòng sông → cửa sông → mép biển về chỗ đầu. Vòng méo rộng, liền, không đầu, không mũi tên. Dải nay vẽ **sau cùng**, đè lên mây và mưa bằng giấy trong mờ, nên thấy dải đi qua mây (trước đây dải nằm dưới mây và vòng quanh đám mây trắng).
- **Bốn thẻ dùng đúng đường dải mới** (cùng mảng điểm `BAND`): thẻ 1 sáng từ mặt biển lên tới đám mây trắng; thẻ 2 từ mây trắng sang mây núi; thẻ 3 từ mây xám xuống theo mưa tới sườn núi; thẻ 4 từ sườn núi theo sông ra biển, về chỗ đầu. Bản bốn khung gộp cũng xuất lại.
- **Bỏ hai chấm tròn** ở đầu đoạn vàng hoè (`cycleBand`): đầu đoạn cắt vuông.
- Kiểm lại khung (tờ kiểm cũ, cùng đường dẫn): 0,8 và 0,89 giữ đủ dải và mọi chặng; 4:3 giữ đủ (đỉnh dải trong mây xám ở y ≈ 215); bốn thẻ ở 0,72 không mất gì. Grep SVG vẫn 0 `stroke`, gradient, `<text>`, `<marker>`.

**5. Ứng viên ảnh thật cho 7 bài** (24/11; chưa có file chọn ảnh JSON, chờ bài `.md` có key)

Cách tìm: API tìm kiếm Wikimedia Commons, lọc máy (chỉ CC0, PD, PDM, CC BY; loại BY-SA, NC, ND; cạnh dài ≥ 600 px), xem tờ thumbnail từng nhóm bằng mắt, rồi mở trang gốc từng ứng viên (wikitext trang `File:` trên Commons) để đọc template giấy phép và tác giả. Chưa mở ảnh gốc cỡ đầy đủ cho mọi ảnh; những ảnh có nguy cơ (người tí hon, lan can, chữ ở mép) đã xem bản 900 px, ghi ở cột ghi chú. Việc soi cỡ đầy đủ làm khi chọn vào file JSON.
Giấy phép theo template trên trang: NPS, USFWS, NASA, USACE là PD (`PD-USGov-*`); hai ảnh Flickr của cơ quan (Lipan Point, Prime Hook) trang mang cả `cc-by-2.0` và `PD-USGov`, ghi công cơ quan như CC BY cho chắc. Ảnh NPS Alaska (McCarthy, Granite Creek) lượt này trang ghi `PD-USGov-NPS` (khác SK-067 thấy CC BY 2.0 ở ảnh NPS Alaska khác): ghi "National Park Service, Alaska Region / Jacob W. Frank". Ảnh Louisiana Sea Grant là CC BY 2.0 (trang Flickr có dòng "liên hệ để dùng", nhưng giấy phép trên trang là CC BY 2.0): ghi công "Louisiana Sea Grant".

| Bài | File Commons | Giấy phép · tác giả | Cỡ nguồn | Câu tả ảnh thật (EN · VI) | Ghi chú, dùng cho |
| --- | --- | --- | --- | --- | --- |
| 1 | `McCarthy Creek Headwaters (21602383192).jpg` | PD (NPS Alaska, Jacob W. Frank) | 5760×3840 | Snowy peaks above a wide gravel valley where a creek begins. · Đỉnh núi tuyết trên thung lũng sỏi, nơi một con suối bắt đầu. | ảnh máy bay; nguồn sông trên núi tuyết |
| 1 | `Granite Creek Headwaters (20991345333).jpg` | PD (NPS Alaska, Jacob W. Frank) | 5468×3645 | A glacier between rocky ridges at the start of a creek. · Sông băng giữa các sống núi đá, ở đầu một con suối. | nguồn sông từ băng tan; nối #9 bài 7 |
| 1 | `Water scenery along the Bradley Fork Trail (57af438b-…).jpg` | PD (NPS) | 3840×2160 | A clear stream runs over rocks in a green forest. · Suối trong chảy qua đá giữa rừng xanh. | thẻ `mountain_stream_card`, ô suối trong rừng |
| 1 | `Alatna.jpg` | PD (USFWS, Steve Hillebrand) | 3000×2000 | Two rivers meet and wind across a flat green valley. · Hai con sông gặp nhau, uốn khúc qua thung lũng phẳng. | suối nhỏ, sông nhỏ đổ vào sông lớn; cũng có bãi bồi ở khúc cong (bài 3) |
| 1 | `Klamath River mouth aerial view.jpg` | PD (USACE) | 1500×1001 | A river flows through a sandbar into the ocean. · Sông chảy qua doi cát ra biển. | cửa sông gặp biển; mép phải có con đường nhỏ, cắt được |
| 1 | `Rakaia River mouth, NZ.jpg` | CC BY 2.0 (Phillip Capper) | 3872×2592 | A wide braided river reaches the sea past green fields. · Sông rộng nhiều nhánh chảy ra biển, cạnh đồng xanh. | cửa sông, sông rộng ở đồng bằng; có ruộng (ví dụ, không chủ thể) |
| 2 | `Iguazu-Falls-January-2013.jpg` | CC BY 4.0 (Acediscovery) | 3500×2534 | Many waterfalls pour over cliffs into a brown river in the forest. · Nhiều thác đổ từ vách đá xuống dòng sông nâu giữa rừng. | thác nhiều tầng; bản 900 px không thấy người, chưa soi cỡ đầy đủ (lối đi bộ ở Iguazu) |
| 2 | `Iguazu-Falls-January-2013-3.jpg` | CC BY 4.0 (Acediscovery) | 3648×2736 | A rainbow over waterfalls and a rushing river. · Cầu vồng trên các thác và dòng nước chảy xiết. | dự phòng; chưa soi cỡ đầy đủ |
| 2 | `Dray Nur Waterfall (49483462012).jpg` | CC BY 2.0 (Sketyl) | 6022×4024 | A wide waterfall falls over dark rock into a pool. · Thác rộng đổ qua đá sẫm xuống hồ nước dưới chân. | thác Tây Nguyên (G5 đứng cạnh Iguazu); đá ba-dan `[CẦN KIỂM]` |
| 2 | `Thác Dray Nur-Buôn Ma Thuật - panoramio.jpg` | CC BY 3.0 (Bich Le) | 2000×1000 | A waterfall drops over a rock wall into a green pool. · Thác đổ qua vách đá xuống vũng nước xanh. | dự phòng, khổ 2:1 |
| 2 | `Pongour Falls (6226122698).jpg` | CC BY 2.0 (Arian Zwegers) | 2816×2112 | Water falls down many rock steps. · Nước đổ xuống nhiều bậc đá. | "lòng sông thành bậc"; tiền cảnh bãi đá phẳng |
| 2 | `Pongour Waterfall, Dalat.jpg` | CC BY 4.0 (Rick McCharles) | 5010×2818 | Many small falls spill down rock ledges. · Nhiều dòng thác nhỏ tràn qua các gờ đá. | dự phòng |
| 2 | `226, Taiwan, 新北市平溪區南山里 - panoramio (3).jpg` | CC BY 3.0 (徐月春) | 3872×2592 | A waterfall pours into a deep green pool below. · Thác đổ xuống hõm nước xanh sâu bên dưới. | hõm nước dưới chân thác; bản 900 px không thấy người, lan can |
| 2 | `Colorado River as Seen from Plateau Point off the Bright Angel Trail - Grand Canyon.jpg` | CC BY 2.0 (Grand Canyon NPS) | 2251×1266 | A thin green river at the bottom of a deep rocky canyon. · Dòng sông xanh nhỏ dưới đáy hẻm núi đá rất sâu. | thẻ `canyon_card` hay ô "sông ở đáy hẻm núi"; không người |
| 2 | `Grand Canyon Colorado River (col riv) (5738162654).jpg` | CC BY 2.0 (Grand Canyon NPS) | 1996×3000 | Layers of red rock above a river deep in a canyon. · Các lớp đá đỏ phía trên dòng sông sâu trong hẻm núi. | khổ dọc, hợp ô Học 0,8 |
| 2 | `Grand Canyon NP Lipan Point 0016 (5446829074).jpg` | PD · CC BY 2.0 (Grand Canyon NPS) | 5000×2341 | Colourful rock layers in a huge canyon. · Các lớp đá nhiều màu trong hẻm núi lớn. | ô "các lớp đá nhiều màu"; khổ 2,1:1 |
| 3 | `Sea Grant - Wax Lake Pass.jpg` | CC BY 2.0 (Louisiana Sea Grant) | 3151×2306 | Brown river channels split around new muddy land. · Các nhánh sông nâu tách ra quanh bãi đất bùn mới. | thẻ `delta_card` (châu thổ ngoài châu Á, chụp từ máy bay); góc trên trái có mép cửa sổ máy bay, cắt bỏ |
| 3 | `Sea Grant - Wax Lake Outlet.jpg` | CC BY 2.0 (Louisiana Sea Grant) | 2281×3194 | A brown river spreads into many branches toward the sea. · Sông nâu toả thành nhiều nhánh ra phía biển. | khổ dọc, ô Học "châu thổ chia nhánh"; nước nâu phù sa gặp nước xanh |
| 3 | `Yukon Delta, Alaska.jpg` | PD (NASA, Jesse Allen, Robert Simmon) | 4000×4000 | Seen from space: a river splits into many branches where it meets the sea. · Nhìn từ vũ trụ: sông chia nhiều nhánh nơi gặp biển. | ảnh từ vũ trụ, chỉ Alaska, không chữ (tester kiểm khung); màu thật |
| 3 | `Mississippi delta from space.jpg` | PD (NASA) | 1797×1910 | Seen from space: a river delta reaches out into the sea like a bird's foot. · Nhìn từ vũ trụ: châu thổ vươn ra biển như chân chim. | ảnh vệ tinh màu giả (đất xanh lá, nước xanh nhạt): **chưa chắc**, có thể tính là kiểu khác (luật 5) |
| 3 | `Yukon Delta Refuge wetlands (53706720472).jpg` | PD (USFWS Alaska) | 6807×4540 | Small channels branch across flat muddy land. · Các lạch nhỏ toả nhánh trên bãi bùn phẳng. | **chưa chắc đúng khoa học** làm "châu thổ" (lạch triều trên bãi bồi); hợp hơn làm ví dụ bãi bồi |
| 4 | `Crater Lake National Park - HCP - October 13, 2022 - 020.jpg` | CC0 (Vulturesong) | 4032×3024 | A deep blue lake fills an old volcano, with a small island. · Hồ xanh thẳm trong miệng núi lửa cũ, có đảo nhỏ. | hồ miệng núi lửa (Crây-tơ); bản `-019` có bóng người chụp, loại |
| 4 | `Crater Lake National Park - HCP - October 13, 2022 - 021.jpg` | CC0 (Vulturesong) | 4032×3024 | (như trên, góc khác) · (như trên) | dự phòng |
| 4 | `Olkhon Island, Capes, cliffs at sunset, Lake Baikal, Russia.jpg` | CC BY 4.0 (Vyacheslav Argenberg) | 4912×3264 | Rocky cliffs beside a very large lake at sunset. · Vách đá bên một hồ rất lớn lúc hoàng hôn. | hồ Bai-can; đã mở lại trang 24/11: giấy phép qua template `{{User:Argenberg/License}}` = `{{self|cc-by-4.0}}`, ghi công "© Vyacheslav Argenberg" (template người dùng đang bị đề nghị xoá để thay bằng template chuẩn; giấy phép không đổi) |
| 4 | `Sawgrass Prairie NPS Photo G Gardner (42295786392).jpg` | PD (NPS Everglades) | 3504×2336 | Tall grass grows in shallow water under a wide sky. · Cỏ cao mọc trong nước nông dưới bầu trời rộng. | vùng ngập nước Ê-vơ-glây |
| 4 | `Yukon Delta NWR Wetlands (9663163175).jpg` | PD (USFWS Alaska) | 3432×2703 | Ponds and spruce trees in a green wetland, from above. · Ao nhỏ và cây vân sam trong vùng ngập nước xanh, nhìn từ trên cao. | vùng ngập nước giữ nước "như bọt biển" |
| 4 | `Spring Sandhill Cranes Huron Wetland Management District (53789048775).jpg` | PD (USFWS) | 2000×1337 | A line of cranes flies across a blue sky. · Một hàng sếu bay ngang trời xanh. | chim di cư; ảnh `…53788946009`, `…53788634356`, `…53788945944` có tua-bin gió ở nền, loại |
| 4 | `Spring Sandhill Cranes Huron Wetland Management District (53789048825).jpg` | PD (USFWS) | 2000×1624 | Cranes with long legs fly close together. · Đàn sếu chân dài bay sát nhau. | dự phòng |
| 4 | `Snow Geese Flock at Water.jpg` | PD (USFWS, Mike Boylan) | 1050×700 | Many white geese rest and feed in shallow water. · Đàn ngỗng trắng nghỉ và kiếm ăn trong nước nông. | thẻ `wetland_birds_card` (chim dừng chân ở vùng ngập nước) |
| 4 | `Snow geese in the fall at Prime Hook National Wildlife Refuge. Credit- USFWS (…).jpg` | PD · CC BY 2.0 (USFWS) | 1500×1127 | A huge flock of white geese on a marsh. · Đàn ngỗng trắng rất đông trên đầm. | dự phòng thẻ |
| 4 | `Tràm Chim, Vườn Quốc Gia, Tam Nông , Đồng Tháp, Vietnam - panoramio.jpg` | CC BY 3.0 (trungydang) | 2245×1658 | Trees stand in brown floodwater in a wide wetland. · Rừng cây đứng trong nước mùa nước nổi của vùng ngập nước rộng. | Tràm Chim (G5 đứng cạnh Ê-vơ-glây); mép dưới phải có lan can gỗ tháp ngắm, **phải cắt**; bốn ảnh Tràm Chim khác là đường, xe, người: loại |
| 4 | `Oxbow lake as viewed from Airplane.jpg` | CC0 (Koonarta5899) | 3024×4032 | A curved lake beside a river, seen from a plane. · Hồ cong hình móng ngựa cạnh sông, nhìn từ máy bay. | **yếu**: mờ, có đốm phản chiếu cửa sổ; chỉ dùng nếu không có ảnh khác, nếu không thì giấy cắt |
| 5 | `Oasis in Libya.jpg` | PD (Sfivat, tự phát hành) | 1600×1200 | A pool with palm trees and reeds below tall sand dunes. · Hồ nước có cây cọ, lau sậy dưới đồi cát cao. | thẻ `oasis_card` (Um el Ma, Xa-ha-ra); không nhà, xe |
| 5 | `49 Palms Oasis (53732413071).jpg` | PD (NPS Joshua Tree) | 7360×4912 | Palm trees grow among dry rocky hills. · Cây cọ mọc giữa đồi đá khô. | ốc đảo nhờ mạch nước; không thấy mặt nước, nên làm ô phụ |
| 5 | `Blautopf in Blaubeuren (4).jpg` | CC0 (Immanuel Giel) | 4160×3120 | A bright blue pool where water rises from under the ground. · Hồ nước xanh biếc nơi nước từ dưới đất trồi lên. | mạch nước karst, nguồn sông Blau (Đức); góc trên phải có mái nhà, lan can: cắt; **chưa chắc**: nhìn như ao, bé khó thấy "trồi lên" |
| 5 | `Blautopf in Blaubeuren (3).jpg` | CC0 (Immanuel Giel) | 4160×3120 | (như trên, qua thân cây) · (như trên) | dự phòng |
| 5 | `Cenote Interior.jpg` | CC BY 2.0 (edenpictures) | 4032×2016 | Still water in a dark cave with rock icicles. · Nước lặng trong hang tối có nhũ đá. | **yếu**: có sợi dây trong nước, có nhũ đá (không dạy); xê-nốt khác đều có người bơi |
| 6 | `Rain over the sea - Sochi.jpg` | CC BY 2.0 (Dmitry Karyshev) | 6720×3780 | Grey rain falls from dark clouds onto the sea. · Mưa xám rơi từ mây đen xuống biển. | thẻ `rain_over_sea_card`: thấy rõ màn mưa; không thuyền, không chữ ở bản 900 px |
| 6 | `Rain over Herajarvi Pieksamaki EtelaSavolax Finland 15 July 2024.jpg` | CC BY 4.0 (R. Henrik Nilsson) | 2020×1500 | Rain falls on a grey lake with a small island. · Mưa rơi trên mặt hồ xám có đảo nhỏ. | gần đơn sắc (luật 5); mưa thấy qua màn xám, không thấy hạt |
| 6 | `Rain over Lake Michigan in Racine, from Shoop Golf Course.jpg` | CC BY 2.0 (Michael R. Johnson) | 1024×576 | A shaft of rain falls far away behind trees and grass. · Màn mưa rơi ở xa phía sau hàng cây và bãi cỏ. | dự phòng; tiền cảnh là sân cỏ |
| 6 | `Clouds Over The Mountains (160679207).jpeg` | CC BY 3.0 (Lucia Condac) | 2048×1365 | Big white clouds above a green hill. · Mây trắng lớn trên đồi xanh. | ô "mây"; nguồn 500px: soi watermark khi chọn |
| 6 | `Snow falling on cedars 7.jpg` | CC0 (W.carter) | 4378×2919 | Snowflakes fall onto green branches. · Bông tuyết rơi trên cành cây xanh. | "tuyết là nước từ mây rơi xuống" |
| 6 | `A field of hailstones.jpg` | PD (Nerdybeng, en.wikipedia) | 1920×2560 | White hailstones cover green grass. · Mưa đá trắng phủ trên cỏ xanh. | mưa đá; góc trên trái có tường nhà, cắt |
| 7 | `Ornithorhynchus anatinus 254191145.jpg` | CC0 (george_vaughan, iNaturalist) | 2048×1536 | A platypus swims at the top of a dark river. · Thú mỏ vịt bơi trên mặt sông sẫm màu. | thẻ hiếm `platypus_card`; ngoài tự nhiên, không bể |
| 7 | `Ornithorhynchus anatinus 159364023.jpg` | CC BY 4.0 (Tim, iNaturalist) | 2048×975 | A platypus swims with its flat bill forward. · Thú mỏ vịt bơi, mỏ dẹt hướng về trước. | rõ mỏ hơn; khổ 2,1:1, cắt vuông vẫn đủ con vật |
| 7 | `Widow skimmer dragonfly (51251705393).jpg` | PD (USFWS) | 4523×3019 | A dragonfly with dark wing patches rests on a grass stem. · Chuồn chuồn cánh có mảng sẫm đậu trên cọng cỏ. | thẻ từ `dragonfly` |
| 7 | `Widow skimmer dragonfly (51252262394).jpg` | PD (USFWS) | 2800×1869 | (như trên, giữa cỏ) · (như trên) | dự phòng |
| 7 | `Dragonfly Larva - Flickr - treegrow.jpg` | CC BY 2.0 (Katja Schulz) | 2000×1500 | A brown dragonfly young rests on a stone under water. · Ấu trùng chuồn chuồn nâu nằm trên đá dưới nước. | **chưa chắc đúng khoa học**: tester đối chiếu là ấu trùng chuồn chuồn (Anisoptera), không phải chuồn chuồn kim hay phù du; ảnh `Unidentified dragonfly nymph.jpg` đậu trên ngón tay, loại |
| 7 | `Sockeye salmon, Washington (53906233586).jpg` | PD (USFWS Pacific) | 1920×1080 | A red salmon swims over pebbles in a clear river. · Cá hồi đỏ bơi trên sỏi trong sông trong. | cá ở suối xiết, cá hồi về nơi sinh ra |
| 7 | `Oak Orchard Salmon Jumping Waterfall - panoramio (7).jpg` | CC BY 3.0 (Ron Shawley) | 5184×3456 | A salmon leaps up a white waterfall. · Cá hồi nhảy ngược lên thác trắng xoá. | bơi ngược dòng; gần đơn sắc xanh xám (luật 5); bản `(9)`, `(13)` có dây câu, loại |
| 7 | `Oak Orchard Salmon Jumping Waterfall - panoramio (1).jpg` | CC BY 3.0 (Ron Shawley) | 5184×3456 | (như trên) · (như trên) | dự phòng; không thấy dây câu ở bản 900 px |
| 7 | `Common Kingfisher 2025 09 28 03.jpg` | CC BY 4.0 (Alexis Lours) | 5993×3995 | A blue and orange kingfisher sits on a branch. · Chim bói cá xanh cam đậu trên cành. | chim bói cá ven sông; nền mờ, không thấy nước |
| 7 | `Hippopotamus amphibius (181091921).jpg` | CC BY 3.0 (Daniel Aufgang) | 2048×1365 | A group of hippos rests in a muddy river. · Đàn hà mã nằm nghỉ trong sông bùn. | hà mã ven sông (sông Nin G5) |
| 7 | `Otter - Eurasian otter - Lutra lutra.jpg` | CC BY 4.0 (Bouke ten Cate) | 4086×2724 | An otter swims across a calm lake by the reeds. · Rái cá bơi qua mặt hồ lặng cạnh lau sậy. | từ `otter`; con vật nhỏ trong khung, cắt gần |
| 7 | `A still frog stares from beneath the lily pads at the Red Fox trail head. (…).jpg` | CC0 (David Whelan) | 4608×3456 | A frog peeks out between round lily pads. · Ếch ló ra giữa những lá súng tròn. | ao lặng có súng, ếch |
| 7 | `Bullfrog Peek-a-boo.jpg` | CC BY 4.0 (Mandy Coriston) | 4608×3456 | A frog sits among lily pads in a pond. · Ếch ngồi giữa lá súng trong ao. | dự phòng; ếch nhỏ trong khung |

**Số ứng viên mỗi bài:** bài 1: 6 · bài 2: 10 · bài 3: 5 · bài 4: 11 · bài 5: 5 (2 yếu) · bài 6: 6 · bài 7: 13. Tổng 56.

**Đã loại** (đã xem): thác Vích-to-ri-a chụp từ trên cao (640 px); Ni-a-ga-ra phía Ca-na-đa (nhà cao tầng, tháp); ảnh Grand Canyon có bè, thuyền, kho thóc cổ; ảnh Grand Canyon đen trắng NPS (đơn sắc); hang Phong Nha (`Phongnhakebang2.jpg`: thuyền du lịch và biển chữ ở cửa hang); xê-nốt Ik Kil và các xê-nốt khác (người bơi, cầu thang); mọi "spring" có ống, vòi, bệ đá (`EMthonjeni Fairview Spring.jpg`, `Köy Çeşmesi.jpg`, `OldFacefull1.jpg`); `Single Spring at Thousand Springs Idaho` (watermark chữ); `Desert Oasis with Date Palm Trees Along a Lakeshore.jpg` (CC0 nhưng mô tả kiểu ảnh AI tạo sinh, không xác minh được: loại); ốc đảo Siwa (nhà, làng); trout ở khu ngắm của trại cá (bể nuôi); ấu trùng trên lòng bàn tay; ảnh vệ tinh có chữ (Onibe, New York Harbor, Selenga), ảnh USGS khúc sông cong có chữ (`Point bar and cut bank.jpg`); Okavango chụp từ Cessna (thanh chống cánh trong khung).

**Chỗ còn thiếu (đề xuất giấy cắt hoặc tìm tiếp ở đợt 2):**
- Bài 1: suối nhỏ nhập vào nhau trong rừng nhìn từ mặt đất (chỉ có `Alatna.jpg` từ máy bay). Chuỗi khung đường đi dòng sông vẽ giấy cắt như mục E (bốn ảnh cùng nét không có).
- Bài 2: hẻm Tu Sản, sông Nho Quế (Commons không có ảnh giấy phép nhận được); thác Vích-to-ri-a cỡ đủ lớn. Chuỗi khung hẻm núi sâu dần: giấy cắt.
- Bài 3: bãi bồi ở khúc sông cong chụp gần (chỉ có ảnh có chữ); châu thổ sông Nin, Ô-ca-van-gô chụp từ máy bay sạch. Lọ nước bùn lắng và khúc sông chậm lại: giấy cắt.
- Bài 4: hồ Ba Bể, Biển Hồ Plây-cu (chưa có kết quả CC BY, PD); Pan-ta-nan mặt đất (chỉ ảnh MODIS và ảnh người cưỡi ngựa); hồ móng ngựa rõ nét (ảnh hiện có yếu). Sơ đồ ba cách hồ hình thành: giấy cắt nếu cần.
- Bài 5: mạch nước trồi lên rõ (nước sủi lên qua cát) chưa có; xê-nốt không người chưa có. Lát cắt nước ngầm là mẫu giấy cắt ở trên.
- Bài 6: mưa đá đang rơi (chỉ có mưa đá trên cỏ); mây trên biển ban ngày (chỉ thấy ảnh vệ tinh và một ảnh mây hoàng hôn ngược sáng `Clouds over the Sea (16622992328).jpg`, CC BY 2.0, 1367×683, chưa đưa vào bảng). Vòng tuần hoàn: mẫu giấy cắt ở trên.
- Bài 7: cá bám đá ở suối, cá heo sông A-ma-dôn ngoài tự nhiên, ao sen lá nổi không người.

## Ghi chú content-editor (bài 5–7)

24/11, biên tập viên bài 5–7 (nháp AI, `ai_draft: true`). Lúc soạn chưa có `_topic.md` (nay đã có; các ô "bài 5–7 điền" lấy từ mục 2 dưới đây); bài 1–4 đã có trong thư mục, đã đọc để khớp (slug, key, ý chính bài 1 và bài 4, chữ "Mê Kông", số câu Đúng/Sai, `multi_choice`). Không sửa `_topic.md`, bài 1–4, `TEMPLATE.md`. Chưa chạy `validate` (agent không chạy lệnh); mọi dòng `id:` để trống.

**1. File**
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/05-nuoc-ngam.md` (`core`)
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/06-vong-tuan-hoan-cua-nuoc.md` (`core`, Oak lesson 14)
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/07-sinh-vat-o-song-va-ho.md` (`review`)
- Slug đúng bảng mục A, không đổi. Tên EN · VI khớp danh mục. Quiz mỗi bài DOK 1, 1, 2, 2, 2, 3; năm format; câu q6 lời Na gắn `misconception:`.

**2. Dòng cần đưa vào `_topic.md`**

*2.1 Chốt sớm (bài 5–7)*

| Bài | File (slug) | Key misconception (câu q6) | Na nói | Key thẻ thưởng |
| --- | --- | --- | --- | --- |
| 5 | `05-nuoc-ngam.md` (`nuoc-ngam`) | `groundwater_is_underground_lake` | **đúng** | `oasis_card` |
| 6 | `06-vong-tuan-hoan-cua-nuoc.md` (`vong-tuan-hoan-cua-nuoc`) | `rain_is_new_water` | chưa đúng | `rain_over_sea_card` |
| 7 | `07-sinh-vat-o-song-va-ho.md` (`sinh-vat-o-song-va-ho`) | `dragonflies_start_in_air` | chưa đúng | `platypus_card` (`rare`) |

Grep 24/11: ba key misconception chưa có ở `content/` (`^misconception:`); ba key thẻ chưa có (`^### \w+_card$`); không trùng key bài 1–4 (`rivers_come_from_sea`, `water_too_soft_to_cut_rock`, `rivers_only_take_land`, `all_lakes_dug_by_people`; `mountain_stream_card`, `canyon_card`, `delta_card`, `wetland_birds_card`). Cả chủ đề có hai câu Na nói đúng (bài 2, bài 5).

*2.2 Ba khối Misconceptions* (`_topic.md` đã có `statement`, `correction` khớp `explanation_correct` câu q6 bài 5–7: giữ nguyên; chỉ cần thay dòng nguồn `[CẦN KIỂM]` và `note` "bài 5–7 điền" bằng các dòng dưới)

```markdown
### groundwater_is_underground_lake
id:
statement.en: Groundwater is a big lake in a cave under us.
statement.vi: Nước ngầm là một cái hồ lớn trong hang dưới chân ta.
correction.en: Most groundwater fills tiny gaps in sand and rock.
correction.vi: Phần lớn nước ngầm nằm trong những khe nhỏ giữa cát và đá.
> [CẦN KIỂM] Nguồn quan niệm: biên tập nhớ nghiên cứu về hiểu biết nước ngầm của học sinh (Dickerson và Dawkins, khoảng 2004; Reinfried, khoảng 2006) ghi nhiều em nghĩ nước ngầm là hồ, sông dưới đất; chưa tra lại. Nguồn khoa học: USGS Water Science School, "Groundwater", "Aquifers and Groundwater".
note: Bài năm (*Nước ngầm*): ý chính hai, ô `explore_groundwater` (nước nằm giữa hạt cát; không vẽ hồ ngầm); câu q6 gắn key, **Na nói đúng** ("This water comes from wet sand, not a hidden lake."): bé còn giữ ý sai chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Bài bảy câu w3 hỏi lại (đáp án Sai, không gắn key). Nháp AI 24/11/2026.

### rain_is_new_water
id:
statement.en: Rain is new water made in the sky.
statement.vi: Mưa là nước mới, được làm ra trên trời.
correction.en: Rain is old water that evaporated and came back down.
correction.vi: Nước mưa là nước cũ, đã bay hơi rồi rơi trở lại.
> [CẦN KIỂM] Nguồn quan niệm: biên tập nhớ nghiên cứu về vòng tuần hoàn nước của trẻ (Bar, 1989, "Children's views about the water cycle") ghi trẻ nhỏ nghĩ mây "làm ra" nước; chưa tra lại. Khác `evaporated_water_is_gone` (#9 bài 5): đây là chiều ngược lại. Nguồn khoa học: USGS "The Water Cycle".
note: Bài sáu (*Vòng tuần hoàn của nước*, Oak lesson 14): ý chính ba, ô `explore_cycle` ví dụ hai, ba; câu q6 gắn key (Na chưa đúng: "This rain is new water. The clouds made it from nothing."). `explanation_correct` đúng chữ `correction`. Quan niệm Oak lesson 14 "vòng chỉ chạy khi trời nóng" ở câu q5 (không gắn key) và bài bảy câu w1. Nháp AI 24/11/2026.

### dragonflies_start_in_air
id:
statement.en: A dragonfly spends its whole life in the air.
statement.vi: Chuồn chuồn sống cả đời trên không.
correction.en: Young dragonflies live underwater before they can fly.
correction.vi: Chuồn chuồn lúc nhỏ sống dưới nước, rồi mới bay được.
> [CẦN KIỂM] Key theo gợi ý SK-068 mục B bài 7; chưa có nguồn nghiên cứu ghi đích danh quan niệm. Nguồn khoa học: British Dragonfly Society, Smithsonian (ấu trùng chuồn chuồn sống dưới nước).
note: Bài bảy (*Sinh vật ở sông và hồ*): ý chính hai, ô `explore_young` (ảnh chuồn chuồn mới lột xác cạnh vỏ ấu trùng); câu q6 gắn key (Na chưa đúng: "I only ever see dragonflies flying. So they never live in water."). `explanation_correct` đúng chữ `correction`. Khác `young_look_like_parents`, `water_animals_are_fish` (Explorer): key này nói nơi sống của con non. Nháp AI 24/11/2026.
```

*2.3 Khởi động (giãn cách; bài 5, 6, 7 là bài thứ sáu mươi lăm, sáu mươi sáu, sáu mươi bảy của Discoverer)*

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 5 | bài 4 (hôm trước), TF "After rain, a wetland lets all its water rush away." · Sai | `nuoc-doi-dang/khong-khi-o-quanh-ta` (mười bài, khoảng một tuần), TF "Dry soil has tiny gaps full of air." · Đúng | `da-va-dat/da-nao-tham-nuoc` (ba mươi bảy bài, rất xa), TF "Water can never soak into any kind of rock." · Sai |
| 6 | bài 5 (hôm trước), TF "Rain that soaks into the ground is gone for good." · Sai | `nuoc-doi-dang/suong-may-va-giot-nuoc` (bảy bài, khoảng một tuần), TF "Clouds are tiny drops made from invisible water vapour." · Đúng | `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (bốn mươi bốn bài, rất xa), TF "Rain in the mountains runs down rivers to other places." · Đúng |
| 7 | bài 6 (hôm trước), TF "When the weather turns cold, puddles stop evaporating." · Sai | bài 1 (sáu bài, khoảng một tuần), TF "River water comes from rain, melting snow and springs." · Đúng (**hỏi lại câu "Em nghĩ sao?" bài 1**) | bài 5 (hai bài), TF "Most groundwater is a big lake inside a cave." · Sai |

Mọi câu trỏ bài Discoverer (`recall_from.kind: lesson`). Bài 7 chỉ ôn trong chủ đề (như #9 bài 7).

*2.4 Đúng/Sai*: bài 5: w1 Sai, w2 Đúng, w3 Sai, q5 Đúng ("After weeks without rain, a spring can still flow."), q6 **Đúng** (Na). Bài 6: w1 Sai, w2 Đúng, w3 Đúng, q5 Sai ("On a freezing winter day, the water cycle stops."), q6 Sai. Bài 7: w1 Sai, w2 Đúng, w3 Sai, q5 Đúng ("Fish that cling to rocks often live in fast streams."), q6 Sai. Bài 5–7: bảy Đúng, tám Sai. Cộng bài 1–4 (đếm từ file 24/11: mười một Đúng, chín Sai): ba mươi lăm câu, mười tám Đúng, mười bảy Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được.

*2.5 `multi_choice`*: bài 5 q3 "Which ones let rain soak in quickly?" hai đáp án (đất cát, sỏi cuội; sai: đất sét, đá liền khối); bài 6 q3 "Which ones are water as solid ice?" ba đáp án (mưa đá, tuyết, sông băng; sai: mưa, con suối); bài 7 q3 "Which places have fresh water?" một đáp án (ao; sai: vũng triều, biển khơi). Cộng bài 1 (ba), bài 3 (hai), bài 4 (hai): sáu câu, ba câu hai đáp án (đúng một nửa), hai câu ba đáp án, một câu một đáp án. Đạt `multi_choice_correct_spread` nếu máy tính "không quá một nửa"; nếu máy tính "dưới một nửa" thì đổi bài 5 q3 sang một hay ba đáp án (biên tập bài 5–7 sửa).

*2.6 Ghép ý chính với ô Học (tính tay, bốn bước `LessonRecap.swift`)*

| Bài | Ý 1 → ô (điểm) | Ý 2 → ô (điểm) | Ý 3 → ô (điểm) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 5 | Soaking in (7; ô Sand and clay 2) | Groundwater (9; ô Soaking in 1) | Springs (6; ô Groundwater 1, ô Oases 2) | Sand and clay, Oases |
| 6 | Evaporating (8; ô Vapour and drops 2) | Clouds and rain (9; ô Evaporating 0) | The water cycle (11; ô Clouds and rain 0, ô Evaporating 3) | Vapour and drops, Three forms |
| 7 | Fresh water (10; ô Gills and skin 1, ô Along the banks 2) | Young in water (8; ô Fresh water 1) | Fast or still (8; ô Young in water 1) | Gills and skin, Along the banks |

Mỗi ý chính trùng nguyên câu chính ô của nó. Nhờ ios-dev hay tester chạy `kp.py` để xác nhận.

*2.7 Bảng map bài 6 → Oak lesson 14*: chép bảng cuối mục "Ghi chú cho dev" của `06-vong-tuan-hoan-cua-nuoc.md` (sáu ý bắt buộc → ô Học, câu). Tóm tắt: ý 1 → ý chính một, ô `explore_evaporate`; ý 2 → ý chính hai, ô `explore_clouds`, w2; ý 3 → ý chính hai câu hai, ô `explore_clouds` ví dụ hai tới bốn, q1, kệ Chơi; ý 4 → ý chính ba, ô `explore_cycle`, w1, q2, q4, q6; ý 5 → ô `explore_three`, q3; ý 6 → ô `explore_evaporate` ví dụ bốn, ô `explore_cycle` ví dụ bốn, q5, bài 7 w1.

*2.8 Quy ước hình, danh sách giấy cắt (bài 5, 6; bài 7 không có)*

| Bài | Key | Nội dung |
| --- | --- | --- |
| 5 | `explore_soak` | lát cắt sườn đồi = mẫu `mau.nuoc-ngam.jpg` (đã duyệt); giữ rõ mưa và nước đang thấm, phần dưới nhạt (hoặc dùng thẳng mẫu) |
| 5 | `explore_groundwater` | cùng lát cắt, giữ rõ lớp cát ngấm nước và ba khe đá gốc; vòng phóng to hạt cát nếu cần; không hồ ngầm |
| 5 | `q4` | bản trung tính 4:3, không mưa, không chấm sáng |
| 5 | `q4_rain`, `q4_soak`, `q4_deep`, `q4_spring` | bốn thẻ dọc khoảng 0,72:1, một nhóm chấm nước sáng gỉ đồng đổi chỗ: trên đỉnh đồi, trong đất mặt, sâu trong lớp cát, ra mạch nước |
| 6 | `explore_cycle` | cảnh toàn có dải giấy khép kín không đầu = mẫu `mau.vong-tuan-hoan.jpg` (đã sửa dải 24/11) |
| 6 | `explore_evaporate` | khung một (Mặt Trời, biển lấp lánh, không làn khói), vẽ lại mẫu `-1-bay-hoi` ở khổ 1024 vuông |
| 6 | `q4` | cảnh toàn 4:3 không dải giấy, mọi chặng nhạt như nhau |
| 6 | `q4_sea`, `q4_cloud`, `q4_fall`, `q4_river` | bốn mẫu `mau.vong-tuan-hoan-1…4-*.jpg` (768×1024) |

Từ vựng `groundwater`, `soak` (bài 5), `water_cycle`, `evaporate` (bài 6) cắt riêng bản 4:3 từ ô Học. Câu q4 bài 5, câu q4 bài 6 toàn giấy cắt; mọi câu, mọi kệ khác của bài 5–7 toàn ảnh chụp.

*2.9 Hình dùng chung trong chủ đề*: bài 4 `explore_sponge` → bài 5 câu w1, hình câu q3. Bài 5 `explore_soak` → bài 6 câu w1. Bài 5 `explore_oasis` → bài 7 câu w3.

*2.10 Tên gọi (thêm vào bảng)*: current · "dòng nước" (không "dòng chảy"); young dragonfly, dragonfly nymph · "chuồn chuồn non" (chữ "ấu trùng" chỉ ở brief, dòng `>`); freshwater · "nước ngọt"; oasis · "ốc đảo"; well · "giếng" (đào, không giếng khoan); water cycle · "vòng tuần hoàn của nước" (gọi đủ ở tên bài, nhãn ô, từ vựng; nhắc lại được nói "vòng tuần hoàn", "vòng"); ba thể · "thể lỏng, thể khí, thể rắn"; spring · "mạch nước" (cùng chữ EN với mùa xuân ở Explorer; câu ví dụ từ vựng chỉ rõ nghĩa). "Mê Kông" theo ticket và bài 1–4; *Đại dương* bài 2 viết "Mê Công": `_topic.md` chọn một, nghe thử TTS.

*2.11 Thẻ thưởng (`set: rivers_lakes`)*: bài 5 `oasis_card` Oasis · Ốc đảo, common, tag "Water in the desert" · "Nước giữa sa mạc", fact "Some oasis water fell as rain long, long ago." · "Nước ở vài ốc đảo là nước mưa rơi từ rất, rất lâu trước."; bài 6 `rain_over_sea_card` Rain over the sea · Mưa trên biển, common, tag "Back where it began" · "Trở về nơi bắt đầu", fact "Most rain on Earth falls back into the sea." · "Phần lớn mưa trên Trái Đất rơi trở lại biển."; bài 7 `platypus_card` Platypus · Thú mỏ vịt, **rare**, tag "Egg-laying swimmer" · "Thú đẻ trứng biết bơi", fact "A platypus finds food with its bill, eyes shut." · "Thú mỏ vịt nhắm mắt, tìm mồi bằng chiếc mỏ."

**3. Quyết định tự chốt (ghi lý do; PM xem)**
1. **Bài 6: key câu q6 là `rain_is_new_water` (theo ticket), không phải "trời lạnh".** Ticket gợi ý cả key `rain_is_new_water` lẫn "DOK 3 lời Na hỏi về trời lạnh"; một bài chỉ đúng một câu gắn key, và phiên chính dặn chưa có `_topic.md` thì theo ticket. Quan niệm Oak "vòng chỉ chạy khi trời nóng" (ý bắt buộc sáu) nằm ở câu q5 (DOK 2, Sai), hai ô Học (ví dụ bốn ô Bay hơi, ví dụ bốn ô Vòng tuần hoàn) và bài 7 câu w1. PM muốn đổi thì đổi key câu q6 sang "trời lạnh" và đưa `rain_is_new_water` về câu q5.
2. **Bài 6 mốc "rất xa" trỏ *Lũ lụt và hạn hán* (bài 4 của #5), không trỏ *Nắng, mưa, gió, mây* (bài 1 của #5) như ticket gợi ý.** Bài 1 của #5 là bài thứ mười chín, cách bài 6 bốn mươi bảy bài, ngoài mốc hai mươi mốt tới bốn mươi lăm của `rules.json`. Ý "mây là giọt nước" vẫn ôn qua câu w2 (#9 bài 6).
3. **Bài 5 câu q6 Na nói đúng** (như `cold_glass_leaks` #9): bài 1–4 chỉ bài 2 có Na đúng; hai câu Na đúng giúp bé không đoán "Na luôn sai".
4. **Bài 6 từ `extra` là "hail", "snow"** (ticket gợi ý "rain", "snow"): "rain" là từ Starters; "hail" nói rõ ý bắt buộc ba (nước từ mây không chỉ là mưa). `core` giữ như ticket: water_cycle, evaporate (dùng lại #9 bài 5), condense (dùng lại #9 bài 6).
5. **Bài 5 không nêu tên Phong Nha, xê-nốt** trong chữ bé nghe: hang chỉ một câu ("qua rất, rất lâu, nước ngầm khoét đá vôi thành hang", Quyết định 13) cộng câu nhắc Explorer ở ô đầu (ticket ghi sẵn). Designer cũng chưa có ảnh xê-nốt không người.
6. **Bài 5 không dùng chữ "hơi nước"** (thẻ sai câu q2 là "nước biển", "nước sông"), để khỏi phải kèm "không nhìn thấy được" và giữ bài tập trung vào nước dưới đất.
7. **Bài 7 câu q4 `picture_bar_chart`: lựa chọn không có hình, hình ở ba cột** (như *Hệ Mặt Trời* bài 6 câu q5, *Đá và đất* bài 11 câu q4; `validate` không đòi hình ở lựa chọn của biểu đồ). Lý do: cột và lựa chọn cùng nhãn, cho hình cả hai thì một ảnh hiện hai lần trên một màn (luật ảnh 11). Phiên chính dặn "mọi lựa chọn có brief và alt": PM xác nhận ngoại lệ này, hay bảo biên tập đổi câu q4 sang format khác.
8. **Bài 7 câu q3 `multi_choice` một đáp án đúng** (ao; bẫy vũng triều): để chủ đề có đủ câu một, hai, ba đáp án (SK-047).
9. Nhãn ô nhắc lại theo nội dung như bài 1–4 ("Sand and clay", "Vapour and drops", "Gills and skin"), không dùng nhãn chung "Remember".
10. Bài 5 giữ từ `extra` "well" (gợi ý ticket) và một câu giếng ở ô Ốc đảo; không vào quiz (G2).

**4. Đề xuất cho biên tập viên bài 1–4, PM (không chặn)**
- Bài 1 câu q6 `rivers_come_from_sea` ("So river water comes from the sea.") và bài 6 (nước biển bay hơi, thành mưa, chảy về sông): không mâu thuẫn, vì `correction` bài 1 ("River water comes from rain, snow and springs up high.") vẫn đúng; nhưng sau bài 6 bé có thể cãi "nước sông cũng từ biển, qua mây". Đề xuất ghi `note` của key ở `_topic.md`: key nói về chiều chảy (nước biển không tự chảy ngược lên thành sông), không phủ nhận vòng tuần hoàn. Bài 7 câu w2 dùng đúng chữ `correction` bài 1 để không mở lại tranh cãi.
- `ban.py` của tester: slug `ho-dam-va-vung-ngap-nuoc` có chữ "dam" (ở `recall_from.lesson`, brief "Dùng lại hình"), không phải chữ bé nghe.

**5. `[CẦN KIỂM]` (đã ghi dòng `>` ngay dưới trường; nguồn mở gợi ý)**
- Bài 5: nước ngầm nằm trong khe giữa hạt cát, khe đá, không phải hồ ngầm; chảy rất chậm, có khi nhiều năm một quãng ngắn (USGS "Groundwater", "Aquifers and Groundwater", "Groundwater Flow"); mưa một phần chảy tràn, một phần thấm (USGS "Infiltration"); hang đá vôi do nước ngầm khoét (USGS "Karst"); mạch nước nuôi suối, sông, nhiều mạch nước chảy cả mùa khô (USGS "Springs and the Water Cycle"); nước mạch "thường" mát, trong; ốc đảo Xa-ha-ra có nước nhờ nước ngầm; nước ngầm dưới Xa-ha-ra là mưa từ hàng nghìn năm trước (thẻ; NASA Earth Observatory); cát, sỏi thấm nhanh, sét chậm, đá hoa cương gần như không thấm (USGS "Porosity and Permeability"); mạch nước ở Việt Nam (chưa nêu tên).
- Bài 6: nước trên Trái Đất gần như không thêm, không bớt, đi vòng mãi (USGS "The Water Cycle", NASA); mưa, tuyết, mưa đá từ mây; mây có cả giọt nước và tinh thể băng; giọt nước lớn dần thì rơi (NOAA SciJinks); tuyết khi mây đủ lạnh; nước, băng, tuyết vẫn bay hơi khi lạnh (USGS "Evaporation", "Sublimation"); sông Mê Kông, sông Hằng nhận một phần nước từ tuyết, băng tan (chưa có nguồn mở, người duyệt tra); khoảng bốn phần năm lượng mưa rơi xuống biển (thẻ; USGS "Precipitation and the Water Cycle", NASA GPM).
- Bài 7: Mê Kông rất nhiều loài cá (Ủy hội sông Mê Kông); cá heo hồng ở A-ma-dôn; ấu trùng chuồn chuồn sống dưới nước, thời gian khác nhau theo loài; cá bám đá ở suối Việt Nam; cá hồi Thái Bình Dương về đúng sông nơi nở (NOAA Fisheries "Pacific Salmon"); hà mã ngâm nước ban ngày, ăn cỏ ban đêm (Smithsonian's National Zoo); thú mỏ vịt sống ở sông, suối đông Ô-xtrây-li-a, nhắm mắt khi lặn, tìm mồi bằng mỏ (Australian Museum); nhiều loài ốc nước ngọt ưa nước lặng; nòng nọc thở bằng mang.

**6. Hình cho designer (bài 5–7)**
- **Ảnh mới cần tìm:** bài 5 (mười): `explore_spring`, `explore_oasis`, `tray_seep`, `tray_spring_pool`, `tray_oasis2`, `q3_clay`, `q3_granite`, `q5`, từ `well`, `oasis_card`. Bài 6 (ba): `explore_clouds` (màn mưa từ mây xuống núi), `explore_three` (hồ núi, đỉnh tuyết, mây cùng khung), `rain_over_sea_card`. Bài 7 (chín ảnh): `explore_fresh`, `explore_young` (chuồn chuồn mới lột xác cạnh vỏ), `explore_bank` (rái cá), `tray_nymph`, `tray_water_lily`, `tray_pond_fish`, hình câu q4 (ốc nước ngọt), cột `q4_bar_river`, `q5` (suối xiết; cũng là nửa trên hình ghép `explore_fast_still`), `platypus_card`.
- **Ghép ứng viên designer (mục 5 "Ghi chú designer") vào key:** `Oasis in Libya.jpg` → `explore_oasis` (Um el Ma, Xa-ha-ra; brief bài 5 ưu tiên Xa-ha-ra), cần ảnh khác cho `oasis_card`, `tray_oasis2`; `49 Palms Oasis` không thấy mặt nước, chỉ hợp `tray_oasis2` nếu biên tập sửa `alt` theo câu tả ảnh thật; `Blautopf (4)` → `tray_spring_pool` (nước karst trồi lên; cắt mái nhà, lan can; "chưa chắc" vì trông như ao); `Rain over the sea - Sochi.jpg` → `rain_over_sea_card`; `Dragonfly Larva - Flickr - treegrow.jpg` → `tray_nymph` (chưa chắc đúng chuồn chuồn); `Ornithorhynchus anatinus 254191145.jpg` → `platypus_card`; `Otter - Eurasian otter - Lutra lutra.jpg` → `explore_bank` (ảnh thật là rái cá bơi trên hồ cạnh lau sậy: biên tập sửa `alt` khi chọn, ví dụ "An otter swimming by the reeds" · "Rái cá bơi cạnh lau sậy"; đổi brief nếu designer chọn ảnh này). Chưa có ứng viên: `explore_spring`, `tray_seep` (mạch nước tự trồi, không ống), `explore_clouds`, `explore_three`, `explore_young`, `explore_fresh`. Bài 1 `tray_spring` (kệ) cùng vật với bài 5 `explore_spring`: designer được dùng chung một ảnh (kệ bài 1 và ô Học bài 5 không vướng luật 11); khi đó bài 5 brief đổi thành "Dùng lại hình", biên tập sửa.
- **Chưa chắc đúng khoa học (luật ảnh 9), tester đối chiếu:** mọi ảnh mạch nước (tự chảy ra, không ống, máng, bể); ốc đảo tự nhiên (không hồ nhân tạo); `explore_clouds`, `rain_over_sea_card` thấy rõ màn mưa; `explore_young`, `tray_nymph` đúng chuồn chuồn; cá, thú mỏ vịt ngoài tự nhiên, không bể kính.
- **Ảnh mượn chủ đề khác cần mở lại (luật ảnh 10):** liệt kê ở "Ghi chú cho hoạ sĩ" từng bài. Đáng chú ý: `tray_sandstone` (*Nhìn kỹ các loại đá*, chưa chắc là ảnh chụp), `explore_water` (*Đất và nước trên Trái Đất*, ảnh từ máy bay ưu tiên cửa sông Việt Nam: kiểm không ảnh vệ tinh, không thuyền), `tray_stream`, `tray_lake`, `tray_pond`, `tray_frog`, `tray_dragonfly`, `explore_fish`, `explore_tadpoles`, `w1_lotus` (Explorer, Discoverer #1–#2).
- Bảng "số chỗ dùng mỗi ảnh" ở "Ghi chú cho hoạ sĩ" mỗi bài: không ảnh nào quá ba chỗ; không ảnh hiện hai lần trong một lượt quiz (hình câu bị app ẩn không tính); không ảnh vừa là lựa chọn câu này vừa là thẻ câu khác.
- Sau khi designer chọn ảnh, cột "câu tả ảnh thật" lệch brief nào thì báo, biên tập sửa `alt` và brief trước tester vòng 2.

**7. Tự rà bằng grep (24/11, trên ba file bài 5–7)**
- Câu EN quá mười từ: grep dòng `.en:` từ mười một từ trở lên, xem tay từng dòng: mọi dòng đều là hai câu, mỗi câu tối đa mười từ (đã sửa một câu `feedback_true` bài 5 từ mười một xuống mười).
- Chữ cấm (mục B luật 4) trong chữ bé nghe: 0 (đã sửa "rải rác" ở bài 5, vì chứa "rác"). Chỉ còn ở dòng `>`, brief, `recall_from.lesson` (slug bài 4 có "dam").
- "water cycle", "vòng tuần hoàn" ở bài 5: 0 ngoài dòng `>`. "precipitation", "steam", "hoà tan", "bản đồ", "đập", "ô nhiễm": 0 trong chữ bé nghe.
- VI có chữ số, ký hiệu `% / & —`: 0 (chỉ ô trống `{1}` của câu Từ mới).
- "hơi nước" lần đầu mỗi bài: bài 6 câu w2 (kèm "không nhìn thấy được"); bài 5, bài 7 không dùng.
- Chưa chạy `validate`; phiên chính chạy rồi gửi lại dòng lỗi.

## Ghi chú content-editor (bài 1–4, _topic, G)

24/11, content-editor thứ nhất. Nháp AI, chưa duyệt; mọi `id:` để trống; chưa chạy `validate` (phiên chính chạy).

**File đã viết, sửa**
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md` (mới): frontmatter, Tiêu đề, Câu hỏi lớn, 7 key misconception, Ghi chú (Chốt sớm, map bài 6 → Oak lesson 14 và bảng sáu ý, chấm Mức, kế hoạch bảy bài, luật chung, Tên gọi thống nhất và bảng tên riêng, Ranh giới, Chữ cấm, An toàn, Quy ước hình và danh sách giấy cắt, Hình dùng chung, Ghép ý chính, Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, Còn mở). Hàng bài 5–7 ghi "bài 5–7 điền".
- `01-song-bat-dau-tu-dau.md` (`opener`), `02-thac-nuoc-va-hem-nui.md`, `03-song-boi-dat.md`, `04-ho-dam-va-vung-ngap-nuoc.md` (`core`): đủ mục TEMPLATE.
- `content/TEMPLATE.md` (mục G): luật 9–12 sau luật 8 đoạn "Khung ảnh, ghép ý chính, nguồn ảnh"; câu kiểu hình (ảnh đen trắng, gần đơn sắc, nền studio là kiểu khác) ở "Luật đi kèm" đoạn **Hình**; thêm "Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (SK-068)" vào danh sách chủ đề được dùng giấy cắt cả chủ đề; tiêu đề đoạn ghi nguồn luật 9–12.

**Quyết định tự chốt**
1. Slug giữ đúng mục A. Key misconception, key thẻ giữ đúng gợi ý mục B (không đổi key nào).
2. Chấm Mức **A3 · B3 · C2 · D2 · E2 = 12, Mức 4** (khớp Quyết định 3). Phiên chính đổi `level` danh mục từ 2 thành 4 ở bước H2.
3. **Na nói đúng ở bài 2** (câu q6 `water_too_soft_to_cut_rock`: "Water looks soft. But over a long time, it cuts rock."). Bài 1, 3, 4: Na chưa đúng. File bài 5 hiện cũng có q6 đáp án Đúng.
4. `multi_choice`: bài 1 ba đáp án đúng, bài 2 không có, bài 3 hai, bài 4 hai. Đề xuất bài 5–7 thêm một câu một đáp án đúng.
5. Mỗi ô Học ứng ý chính dùng **đúng nguyên câu ý chính** (ghép chắc chắn ≥ 4 từ; bảng ở `_topic.md`). Tính tay theo `LessonRecap.swift`; nhờ tester chạy `kp.py`.
6. Từ vựng lệch gợi ý: bỏ `gorge` (gần nghĩa `canyon`), `branch` (core Explorer nghĩa cành cây), `crater` (core *Mặt Trăng tròn, trăng khuyết*); thêm `marsh` (bài 4). Từ core dùng lại có ghi lý do: `silt`, `pond`, `migrate`. `spring` là `extra` bài 1, bài 5 nâng `core`.
7. Bài 3 ý chính hai EN viết "rainy season" (không "high-water", tránh máy đếm gạch nối thành hai từ; không "flood"). VI giữ "mùa nước lên".
8. Không lấy sông Nin làm ví dụ mùa nước lên (nay không dâng như xưa vì đập; Quyết định 9); dùng A-ma-dôn, sông Hồng, Mê Kông. Không gọi tên biển nơi sông đổ ra, không gọi tên nước có nguồn sông Mê Kông.
9. Thác Việt Nam: Đray Nur (không Pongour làm ví dụ chữ; Pongour có ảnh thì dùng làm ảnh được). Không thác Bản Giốc.
10. Hình giấy cắt biên tập thêm ngoài danh sách mục E: bài 2 `explore_steps` (lát cắt thác: đá cứng trên, đá mềm dưới bị khoét); bài 4 chuỗi ba khung vùng ngập nước qua hai mùa (câu q4). Bài 4 **không** vẽ sơ đồ ba cách hồ hình thành (dùng ảnh thật). Bài 1 câu q4 chọn bốn thẻ giấy cắt (không bốn ảnh).
11. Kệ Chơi bài 4: ba nhóm `required`, `capacity: 3` (lần đầu ở Discoverer); ios-dev kiểm dòng điều kiện không tràn.
12. Đồng bộ `correction` của ba key bài 5–7 trong `_topic.md` theo `explanation_correct` câu q6 trong file bài 5, 6, 7 hiện có (bài 5–7 đã viết trước khi tôi xong `_topic.md`).
13. Thẻ `delta_card`: đổi từ Ô-ca-van-gô sang "châu thổ trẻ từ máy bay" (ứng viên designer `Sea Grant - Wax Lake Pass.jpg`), "Em có biết?" đổi thành "Some deltas grow bigger every year, as silt piles up." vì designer không có ảnh Ô-ca-van-gô từ máy bay đạt. Ô-ca-van-gô còn ở ví dụ ba ô Châu thổ.

**Chỗ chưa chắc**
1. Bài 1 câu q6 `hint` "Can water flow uphill from the sea by itself?" là câu hỏi có/không; tôi cho là trỏ bằng chứng chứ chưa phải phán quyết (SK-047), có ghi phương án thay ở dòng `>`.
2. Bài 4 câu q5 `alt` "A blue-green lake below a glacier" nói đúng bằng chứng bé cần nhìn (sông băng phía trên); tester thấy lộ thì đổi theo dòng `>`.
3. Bài 2 câu q3 ba ảnh mẫu đá (`explore_soft`, `explore_hard` của *Đá nào cứng hơn*, `tray_dark_rock` của *Núi lửa*): brief gốc `tray_dark_rock` cho "nền trơn hoặc nền cỏ"; nếu ảnh thật là nền cỏ ngoài trời thì trộn kiểu với hai ảnh mẫu vật nền trơn (luật 5). Designer kiểm; lệch thì báo tôi đổi lựa chọn.
4. Bài 2 câu w2 dùng `explore_forces` (hình vẽ nét cũ của *Đá và đất*): câu `true_false` một hình nên không trộn kiểu, nhưng PM có thể muốn tránh hình nét cũ ở #10.
5. Ảnh designer chưa có (24/11): hồ Ba Bể, Biển Hồ, hẻm Tu Sản, hồ móng ngựa rõ nét, bãi bồi khúc sông cong không chữ. Brief đã ghi phương án thay (bài 4 `explore_recall`, `tray_bien_ho`, `tray_oxbow`; bài 2 `tray_gorge`). Riêng `tray_oxbow` không có ảnh đạt thì kệ bài 4 phải bỏ nhóm "Hồ do sông": báo tôi.
6. Designer đề xuất `Alatna.jpg` cho cả "suối nhập sông" (bài 1) và "bãi bồi khúc cong" (bài 3): hai ô Học khác bài không được chung ảnh (luật 11). Brief bài 3 `explore_settle` đã ghi.
7. Mốc Khởi động bài 6: ticket gợi ý "rất xa" trỏ *Nắng, mưa, gió, mây*, nhưng bài đó cách bài 6 bốn mươi bảy bài (ngoài mốc 21–45). Không chặn vì bài 1–4 đã đủ ba mốc; ghi ở bảng Khởi động `_topic.md`.
8. Slug bài 4 `ho-dam-va-vung-ngap-nuoc` chứa chuỗi "dam" (chữ cấm EN): grep `\bdam\b` bắt dòng `slug:`. Tester `ban.py` bỏ qua frontmatter và tên file.
9. Tên chủ đề (danh mục) có "water cycle", "vòng tuần hoàn": tester bỏ qua mục Tiêu đề của `_topic.md` khi grep chữ cấm bài 1–5.

**Tự rà bằng grep (24/11, thay cho `validate`)**
- Câu EN > 10 từ ở bài 1–4 và `_topic.md`: 0 (regex tách câu theo `.`, `!`, `?`; đã sửa ba câu mười một từ). Câu có gạch nối ("grown-up", "blue-green") đều ≤ 9 từ khi tách gạch nối.
- Chữ cấm mục B luật 4 (và "flood", "lũ", "phụ lưu", "lưu vực", "trọng lực") trong bài 1–4: chỉ ở dòng `>`, `image.brief`, mục Ghi chú, và dòng `slug:` bài 4 (mục 8 trên). 0 chỗ trong chữ bé nghe. 0 "vòng tuần hoàn", "water cycle" ở bài 1–4.
- Chuỗi `.vi:`, `.en:` có chữ số, "—", "%", "&", "/": 0 (chỉ ô trống `{1}`).
- Khởi động: 12 câu, mọi câu `recall_from.kind: lesson` trỏ bài Discoverer (không Explorer); đủ ba mốc ở bài 1–4.
- Key misconception: bảy key, mỗi key một câu q6, không trùng key đã có. Key thẻ: bảy key, không trùng.
- Mọi câu, lựa chọn, thẻ từ, thẻ xếp thứ tự, món kệ, ô Học, từ vựng, thẻ thưởng có `image.brief` + `alt.en` + `alt.vi`.

**`[CẦN KIỂM]` (bài 1–4, `_topic.md`; nguồn mở gợi ý)**
| Bài | Điều cần kiểm | Nguồn gợi ý |
| --- | --- | --- |
| 1 | Sông "bắt đầu ở nơi cao" là giản lược (có sông bắt đầu từ hồ, đầm) | USGS Water Science School "Rivers and streams" |
| 1 | Nguồn sông A-ma-dôn (An-đét, Pê-ru), Đa-nuýp (Schwarzwald, Đức), Mê Kông (cao nguyên Tây Tạng) | Britannica; NASA Earth Observatory |
| 1 | A-ma-dôn nhận nước từ hơn một nghìn sông nhánh | Britannica |
| 1 | Sông Nin ra Địa Trung Hải, sông Hồng ra vịnh Bắc Bộ (chữ bé chỉ nói "ra biển") | Britannica |
| 1 | Thẻ: Mi-xi-xi-pi bắt đầu từ hồ Itasca thành dòng nhỏ, nông | NPS Mississippi National River |
| 2 | Thác hình thành nơi đá cứng nằm trên đá mềm | USGS; Niagara Parks |
| 2 | I-goa-xu khoảng 275 thác; Vích-to-ri-a rộng khoảng 1,7 km; Đray Nur trên sông Krông Ana, đá ba-dan | UNESCO; Sở Du lịch Đắk Lắk |
| 2 | Ni-a-ga-ra: đô-lô-mít trên, đá phiến sét dưới; thác lùi dần (chỉ `>`) | Niagara Parks; USGS |
| 2 | Hẻm núi lớn hình thành trong khoảng 5–6 triệu năm; hẻm Tu Sản sâu khoảng 700–800 m (nguồn du lịch) | NPS Grand Canyon "Geology" |
| 2 | Nước bào mòn đá nhờ cát, sỏi mang theo; đá phấn mòn nhanh hơn đá hoa cương, ba-dan | USGS; British Geological Survey |
| 2 | Thẻ: lớp đá trầm tích dưới cùng lâu đời nhất | NPS Grand Canyon "Rock layers" |
| 3 | Sông chậm lại thì phù sa lắng; bãi bồi phủ phù sa khi tràn bờ; châu thổ chia nhánh | USGS "Sediment", "Floodplains"; NOAA "What is a delta?" |
| 3 | Bãi bồi ở bờ trong khúc sông cong | USGS; National Geographic Education "Point bar" |
| 3 | A-ma-dôn dâng nhiều mét mỗi mùa mưa; sông Hồng, Mê Kông dâng khoảng tháng 6–10; sông Nin dâng mỗi hè trước khi có đập (chỉ `>`) | Britannica |
| 3 | Châu thổ Nin hình quạt, Mi-xi-xi-pi hình chân chim; Ô-ca-van-gô là châu thổ giữa đất liền | NOAA; USGS; UNESCO |
| 3 | Thẻ: châu thổ Wax Lake lớn thêm mỗi năm | USGS; Louisiana Sea Grant |
| 4 | Phần lớn hồ do sông băng; hồ miệng núi lửa; hồ móng ngựa | USGS; National Geographic Education "Lake" |
| 4 | Vùng ngập nước "như miếng bọt biển" | U.S. EPA "Wetlands"; USGS "Wetlands" |
| 4 | Sông băng khoét chỗ trũng thành hồ | NSIDC "Glacier landforms" |
| 4 | Bai-can sâu nhất (khoảng 1 642 m), cổ nhất, nằm ở vùng nứt tách; Ba Bể là hồ tự nhiên lớn nhất Việt Nam | UNESCO "Lake Baikal"; Vườn quốc gia Ba Bể |
| 4 | Hồ Crây-tơ trong miệng núi lửa Ma-da-ma sụp; Biển Hồ (T'Nưng) là miệng núi lửa cũ; Ngũ Đại Hồ do sông băng | NPS Crater Lake; tỉnh Gia Lai (chưa có nguồn khoa học); EPA "Great Lakes" |
| 4 | Pan-ta-nan là vùng ngập nước nhiệt đới rộng nhất; sếu đầu đỏ về Tràm Chim mùa khô (khoảng tháng 12–5); Ê-vơ-glây có nhiều chim lội nước | UNESCO "Pantanal"; Vườn quốc gia Tràm Chim; NPS Everglades |
| 4 | Thẻ: choắt mỏ thẳng đuôi vằn bay thẳng A-lát-xca tới Niu Di-lân | USGS Alaska Science Center |
| _topic | Nguồn quan niệm của `rivers_come_from_sea`, `water_too_soft_to_cut_rock`, `rivers_only_take_land`, `all_lakes_dug_by_people` (biên tập nhớ, chưa tra nghiên cứu) | chuyên môn |

**Danh sách hình cho designer (bài 1–4)**

*Giấy cắt style E (SK-068), mười tám hình:*
| Bài | Key | Nội dung ngắn |
| --- | --- | --- |
| 1 | `q4` | đỉnh núi tuyết, chưa có sông (4:3) |
| 1 | `q4_source`, `q4_streams`, `q4_plain`, `q4_mouth` | bốn thẻ 0,72, cùng phong cảnh, mỗi thẻ sáng một chặng sông |
| 2 | `explore_steps` | lát cắt thác: đá cứng trên, đá mềm dưới bị khoét, hõm nước (1024 vuông; bản 4:3 cho từ `wear_away`) |
| 2 | `explore_grown_up` | người lớn và bạn nhỏ đứng xa ngắm thác, vẽ từ phía sau |
| 2 | `q4` | vách đá nhiều lớp màu (4:3) |
| 2 | `q4_shallow`, `q4_deeper`, `q4_deep` | ba thẻ 0,72, hẻm núi sâu dần cùng cảnh |
| 3 | `q4` | khúc sông nước nâu, không lọ (4:3) |
| 3 | `q4_cloudy`, `q4_settling`, `q4_clear` | ba thẻ 0,72, cùng một lọ không nhãn trên đá bờ sông, bùn lắng dần (`q4_clear` bản 4:3 cho từ `settle`) |
| 4 | `explore_grown_up` | người lớn và bạn nhỏ trên lối đi khô bên hồ, vẽ từ phía sau |
| 4 | `q4` | vùng ngập nước nhìn xa, dòng suối chảy ra (4:3 ngang) |
| 4 | `q4_full`, `q4_lower`, `q4_pools` | ba thẻ 0,72, vùng ngập nước qua mùa mưa tới mùa khô, suối vẫn chảy |

*Ảnh mới, theo bài (khoá: nội dung; ứng viên designer đợt 1 nếu hợp):*
- Bài 1 (chín): `explore_recall` sông dài uốn qua thung lũng; `explore_source` suối đầu nguồn dưới bãi tuyết (McCarthy hay Granite Creek Headwaters); `explore_join` hai dòng gặp nhau (`Alatna.jpg`); `explore_downhill` cửa sông ra biển (Klamath hay Rakaia); `tray_spring` mạch nước tự trồi; `tray_lake_end` sông đổ vào hồ; `q3_waves` sóng vỗ bãi cát; `q3_rain` màn mưa trên đồi; `mountain_stream_card` (Bradley Fork).
- Bài 2 (sáu): `explore_recall` cuội tròn nhẵn dưới lòng suối; `explore_waterfall` I-goa-xu; `explore_canyon` Hẻm núi lớn có sông dưới đáy; `tray_gorge` hẻm núi hẹp (Tu Sản nếu có); `cliff` vách đá bên sông; `canyon_card` hẻm núi xếp lớp đá.
- Bài 3 (năm): `explore_recall` sông nâu đục giữa đồi; `explore_settle` bãi bồi khúc sông cong; `explore_high_water` sông tràn bãi bồi tự nhiên mùa mưa; `explore_delta` châu thổ nhiều nhánh từ máy bay (Wax Lake Outlet); `delta_card` châu thổ trẻ từ máy bay (Wax Lake Pass).
- Bài 4 (mười): `explore_recall` hồ giữa núi rừng (Ba Bể nếu có); `explore_hollow` hồ Crây-tơ; `explore_sponge` vùng ngập nước rộng (Sawgrass Prairie NPS); `explore_birds` đàn chim lội nước kiếm ăn; `tray_bien_ho` Biển Hồ; `tray_glacier_lake` hồ dưới sông băng; `tray_oxbow` hồ móng ngựa; `q3_baikal` hồ Bai-can (Olkhon, kiểm lại giấy phép); `marsh` đầm lau sậy; `wetland_birds_card` đàn chim bay trên vùng ngập nước (Sandhill Cranes USFWS; ảnh ngỗng tuyết hợp `explore_birds` hơn).

*Ảnh mượn chủ đề khác (luật ảnh 10, mở lại, phóng to):* bảng "Ảnh mượn" ở Ghi chú cho hoạ sĩ từng bài; ticket mục E đã nêu `q4` cửa sông của *Đá bị bào mòn* (bài 1 từ `river_mouth`) và `explore_erosion` (bài 1 món kệ, bài 3 câu q6).

*Số chỗ dùng mỗi ảnh:* bảng ở Ghi chú cho hoạ sĩ từng bài; mọi ảnh ≤ 3 chỗ; không ảnh nào hiện hai lần trong một lượt quiz (đã tính cả hình câu `true_false`).

**Việc tiếp theo**
- Phiên chính: `validate` bài 1–4 và `_topic.md`, gửi lỗi; đổi `level` danh mục (H2); gom các ô "bài 5–7 điền" của `_topic.md`.
- Designer: brief bài 1–4 đã có key; câu tả ảnh thật cho mọi ảnh lệch brief để tôi sửa `alt` (luật 12).

## Tester vòng 1 (chữ)

24/11, tester. Chỉ phần chữ (`_topic.md` + 7 bài); ảnh để vòng 2 (designer đang làm). Không sửa `content/`, không chạy simulator, không commit.
Script: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-tester/` (`chk.py`, `ban068.py`, `kp.py`, `warm068.py`, `mc068.py`, `leak068.py`, `img068.py`, `misc068.py`, `safe068.py`, `hoc068.py`, `reuse068.py`, `dump.py`, `tf068.py`; trang tải về ở `web/`). Khuôn lấy từ SK-067 vòng 1, chỉnh chữ cấm và thư mục cho #10.

**Tóm tắt: 1 lỗi chặn · 6 nên sửa · 6 góp ý.**

### Đã chạy đạt

| Việc | Lệnh | Kết quả |
| --- | --- | --- |
| Cấu trúc quiz 7 bài | `python3 -I chk.py …/song-ho-va-vong-tuan-hoan-nuoc` | `OK: 0 loi cau truc` — 6 câu/bài, DOK 1·1·2·2·2·3 tăng dần, câu 1 DOK 1, đúng 1 câu misconception ở q6 `speaker: na`, số lựa chọn trong khoảng, đủ `hint`, `explanation_correct`, `explanation_wrong`, `feedback` nhánh sai, từ vựng 3–4 `core` / 4–8 tổng, 0 câu EN quá 10 từ |
| Số format | `dump.py` | bài 1 · 3 · 4 · 5 · 6: 5 format; bài 2: 4; bài 7: 5 (có `picture_bar_chart`). Ngưỡng ≥ 3 |
| Khởi động, `recall_from`, giãn cách | `warm068.py` | 21 câu, **mọi câu `kind: lesson` trỏ bài Discoverer, 0 câu trỏ Explorer**. Khoảng cách cả chủ đề: 1 ngày 7 · 1 tuần 7 · 1 tháng 7. 0 câu DOK 3, format đều `true_false` (hợp lệ) |
| `multi_choice_correct_spread` | `mc068.py` + `tools/content-cli/src/validate/age-rules.ts` | 6 câu `multi_choice`: 3 đáp án đúng ×2 (bài 1, 6), 2 đáp án ×3 (bài 3, 4, 5), 1 đáp án ×1 (bài 7). Nhóm lớn nhất 3 = `max(1, floor(0.5 × 6))` → **đạt** (`validate` cũng 0 lỗi) |
| Đúng/Sai cả chủ đề | `mc068.py` | 35 câu `true_false`: 18 Đúng, 17 Sai (khớp ghi chú biên tập). Na nói đúng ở bài 2 và bài 5 → đạt "ít nhất một câu q6 Na nói đúng" |
| Chữ cấm (mục B luật 4 + ô nhiễm, đập, đê, kênh, thuỷ điện, hút cát, giếng khoan, "hoà tan", nhũ đá, "precipitation", Bản Giốc) | `ban068.py` | **`OK: 0 chu cam`** trên chữ bé nghe của 8 file (bỏ dòng `>`, `image.brief`, `note`, `recall_from.note`, bảng, tiêu đề). Kiểm ngược trên **mọi** dòng: pattern có bắt (ví dụ `precipitation` 4 lần ở bài 6, "water cycle" 4 lần ở bài 5, "Bản Giốc" ở bài 2 và `_topic.md`) nhưng **chỉ ở dòng `>` và brief** → script chạy đúng, không phải âm tính giả |
| "water cycle", "vòng tuần hoàn" chỉ từ bài 6 | `ban068.py` (bài 01–05 thêm pattern) | 0 chỗ trong chữ bé nghe bài 1–5. Bài 6, 7 dùng tự do (đúng Quyết định 5) |
| An toàn chỉ ở ô "Cùng người lớn" | `safe068.py` | Câu an toàn **chỉ** ở `explore_grown_up` bài 2 (dòng 208–221) và bài 4 (dòng 214–227). 0 câu Khởi động, 0 câu Quiz hỏi an toàn, bơi, đuối nước. "bơi"/"swim" ở bài 4, 7 đều là con vật bơi |
| Ghép ý chính với ô Học | `kp.py` | **`0 y chinh ghep yeu`**; 21/21 ý ghép đúng ô của nó, điểm 5–11, ô đúng luôn là điểm cao nhất, cách ô đứng nhì ít nhất 3 điểm (thấp nhất: bài 2 ý 1 `explore_waterfall` 5 vs 1; bài 2 ý 3 `explore_canyon` 5 vs 1) |
| `alt` không lộ đáp án | `leak068.py` + `tools/content-cli/image-slots.json` | 11 dòng nghi vấn đều ở câu q1, q2, q3 — Discoverer bật `hide_question_image_with_picture_choices`, mọi lựa chọn, thẻ từ của ba câu này đều có hình nên **app ẩn hình câu hỏi**, `alt` không được đọc → không tính là lộ. Rà tay 21 câu `true_false` + `picture_bar_chart` (hình câu hỏi có hiện): `alt` đều tả cảnh làm bằng chứng, không tuyên bố đáp án |
| Hai đáp án đúng không tả cùng một thứ | `leak068.py` | 0 cặp đáp án đúng chung từ khoá (ngưỡng ≥ 2 từ sau khi bỏ stopword) trong 5 câu `multi_choice` nhiều đáp án |
| Key misconception, key thẻ | `grep -h '^misconception:' content/*/*/*.md \| sort \| uniq -d`; `grep -rh '^### [a-z_]*_card$' content/ \| sort \| uniq -d` | cả hai **rỗng**. 7 key misconception của #10 đều khai báo ở `_topic.md` (dòng 35, 45, 54, 63, 72, 82, 92) |
| `correction` ↔ `explanation_correct` câu q6 | `misc068.py` | 7/7 khớp từng chữ EN và VI. (`statement` ở `_topic.md` khác lời Na ở q6 là đúng khuôn: `nuoc-doi-dang` cũng vậy) |
| Tham chiếu "Dùng lại hình" | `reuse068.py` | `0 tham chieu hinh hong` (mọi key và slug bài đích có thật) |
| `image.brief` + `alt.en` + `alt.vi` ngoài Quiz | script ở báo cáo | 120/120 chỗ (ô Học, món kệ, từ vựng, thẻ thưởng) đủ cả ba |
| Danh mục ↔ file | `content/syllabus.json` + Tiêu đề 7 bài | 7 tên EN · VI khớp **từng chữ**; `order` 1–7 khớp số đầu tên file; `stage` opener · core ×5 · review; `level: 4` khớp `_topic.md`; 7 `lesson_id` đủ; `oak_lessons: []`, `statutory: false` giữ nguyên; `topic_id` có |
| `validate` | `node tools/content-cli/src/cli.ts validate content` | exit 0 · **0 lỗi** · 152 cảnh báo · "3 nhóm, 40 chủ đề, 317 bài; **131 bài có lesson_id**". 8 dòng của #10 đều là `md_needs_check` (còn `[CẦN KIỂM]`), 0 `image_missing` |
| Chuỗi hiển thị | script ở báo cáo | 0 chuỗi `.en`/`.vi` có chữ số, `%`, `&`, `/`, `—` (trừ ô trống `{1}`); 0 chính tả Mỹ (`vapor`, `color`, `gray`, `meter`, `center`) |

### Bài 6 ↔ sáu ý bắt buộc của Oak lesson 14 (mục A2, Quyết định 2)

Đọc hết `06-vong-tuan-hoan-cua-nuoc.md` và đối chiếu dòng lesson 14 của `docs/oak/introduction-to-states-of-matter-and-changing-states.md`. **Đủ cả sáu ý**; bảng map ở `_topic.md` dòng 137–158 đúng với file bài.

| Ý Oak | Chỗ trong bài 6 (đã kiểm tận dòng) | Đạt |
| --- | --- | --- |
| 1. Bay hơi từ biển, sông, hồ và mặt đất ướt | ý chính 1 (dòng 28–29); ô `explore_evaporate` `sentence` (156–157) + ví dụ 1 (164–165) + **ví dụ 2 "wet ground and puddles evaporate too"** (166–167) | có |
| 2. Hơi nước lên cao, lạnh đi, ngưng tụ thành mây | ý chính 2 (30–31); `explore_evaporate` ví dụ 3 (168–169); ô `explore_clouds` ví dụ 1 "rising vapour cools and turns into cloud drops" (187–188); câu w2 (70–89) | có |
| 3. Mưa, tuyết **và mưa đá** đều là nước từ mây (không chỉ mưa) | `explore_clouds` ví dụ 2, 3, 4 (189–194); kệ Chơi nhóm `tray_fall_group` "Rain, snow or hail" (285–288) và `tray_hail`; thẻ q4_fall; từ `extra` hail. Không có chữ "precipitation" ở chữ bé nghe | có |
| 4. Nước về sông, thấm đất, ra biển rồi lại bay hơi; đi vòng mãi, không có nước "mới" | ý chính 3 (32–33); ô `explore_cycle` `sentence` + ví dụ 1–3 (214–221); câu w1 (47–66); q2 (439–…); q4 (`order_sequence` 4 thẻ); q6 `rain_is_new_water` (618–…) | có |
| 5. Trên đường đi nước ở cả ba thể | ô `explore_three` `sentence` + ví dụ 1–3 (225–231); câu q3 "Which ones are water as solid ice?" (3 đáp án đúng) | có |
| 6. Vòng chạy cả khi trời lạnh (quan niệm sai Oak) | `explore_evaporate` ví dụ 4 (170–171); `explore_cycle` ví dụ 4 (222–223); **câu q5 "On a freezing winter day, the water cycle stops." đáp án Sai** (596–616); bài 7 câu w1 | có |

Mẹo Oak ("từ đâu tới, đi đâu tiếp, đang ở thể nào") dùng ở q4 (đi đâu tiếp), q3 (thể nào), q6 (`hint` "Think where the cloud drops came from before" = từ đâu tới). Mục tiêu "I can…" bài 6 lấy theo lesson 14. Lệch duy nhất (biên tập tự chốt, đã ghi): quan niệm Oak "chỉ khi trời nóng" nằm ở q5 (DOK 2) chứ không phải câu DOK 3 lời Na — vẫn đủ ý, PM quyết.

### G1–G5 cho 7 bài

| Bài | Ý chính, tên ô là hiện tượng tự nhiên (G1, G3) | Người, nghề, dụng cụ (G2) | Ví dụ Việt Nam đứng cạnh ví dụ nào (G5) | Số châu lục |
| --- | --- | --- | --- | --- |
| 1 | nguồn, suối, sông, cửa sông | không (giếng, thuyền không xuất hiện) | **sông Hồng** (dòng 183, 199) cạnh A-ma-dôn, Đa-nuýp (157–159) và sông Nin (199, cùng ví dụ); **Mê Kông** (161, 183) cạnh A-ma-dôn, Đa-nuýp | Nam Mỹ, Âu, Phi, Á |
| 2 | thác, bậc đá, hẻm núi | không | **Đray Nur, Tây Nguyên** (162) cạnh I-goa-xu (158) và Vích-to-ri-a (160) trong cùng ô; **Tu Sản, Nho Quế, Hà Giang** (202) cạnh hẻm núi Cô-lô-ra-đô (200) | Nam Mỹ, Phi, Bắc Mỹ, Á |
| 3 | lắng phù sa, mùa nước lên, châu thổ | không nói trồng lúa (ví dụ 4 ô Mùa nước lên chỉ nói "cây cỏ mọc tốt") | **sông Hồng + Mê Kông** (180) cạnh A-ma-dôn (178); **châu thổ sông Hồng + Cửu Long** (204) cạnh Nin (198), Mi-xi-xi-pi (200), Ô-ca-van-gô (202) | Nam Mỹ, Phi, Bắc Mỹ, Á |
| 4 | hồ, chỗ trũng, vùng ngập nước, chim di cư | không hồ nhân tạo, không đập | **Ba Bể** (143) cạnh Bai-can (145); **Biển Hồ Plây-cu** (165) cạnh Crây-tơ (163) và Ngũ Đại Hồ (167); **Tràm Chim, Đồng Tháp** (207) cạnh Ê-vơ-glây (205) và Pan-ta-nan (189) | Âu/Á (Nga), Bắc Mỹ, Nam Mỹ, Á |
| 5 | thấm, nước ngầm, mạch nước, ốc đảo | giếng chỉ một câu ở ô Ốc đảo, không vào quiz (đúng mục B bài 5) | **"mạch nước ở Việt Nam"** (208) đứng **cùng câu** với dãy An-pơ (208) | Âu, Phi, Á |
| 6 | bay hơi, mây, mưa, tuyết, vòng | không | **sông Mê Kông** (230) cạnh sông Hằng (230) cùng ví dụ | Á (bài ghép, ít địa danh — hợp) |
| 7 | nước ngọt, con non dưới nước, nước xiết và nước lặng | không câu cá, nuôi cá | **"suối núi ở Việt Nam cũng có loài cá bám đá"** (206) cạnh cá hồi Bắc Mỹ (204); **Mê Kông** (162) cạnh A-ma-dôn (164) | Bắc Mỹ, Nam Mỹ, Phi, Ô-xtrây-li-a, Á |

Kết luận G1–G5: **đạt**. Không ví dụ Việt Nam nào đứng một mình; không bài nào xoay quanh Việt Nam; sông, hồ, thác cả chủ đề trải 6 châu lục (ngưỡng 4). Tên gọi theo bảng mục B luật 5 dùng nhất quán: "mạch nước" cho spring (bài 1, 5), "suối" cho stream, "châu thổ", "phù sa", "hẻm núi", "vùng ngập nước", "băng" (không "đá") — không thấy chỗ lẫn.

### Đối chiếu `[CẦN KIỂM]` với nguồn mở (chạy ngay vòng 1)

`curl` thật, trang lưu ở `…/sk068-tester/web/`. usgs.gov chặn `curl` như dự đoán → dùng bản lưu `web.archive.org` (tải được). whc.unesco.org trả 403 với `curl` → cũng dùng bản lưu. scijinks.gov không phân giải được tên miền; australian.museum chặn 403 → bản lưu được. si.edu, ramsar.org, fws.gov, british-dragonflies.org.uk chặn (403/418) và không có bản lưu dùng được.

| Dòng `[CẦN KIỂM]` | Nguồn đã mở | Kết quả |
| --- | --- | --- |
| 05:36, 05:192 nước ngầm nằm trong khe giữa hạt cát, đá; chảy rất chậm | USGS "Aquifers and Groundwater" (bản lưu) | **khớp** về bản chất: "Permeable material contains interconnected cracks or spaces… Groundwater moves very slowly". **Lệch số:** nguồn ghi "several meters in a day; in other places only a few centimeters in a century", bài ghi "vài xăng-ti-mét tới vài mét **mỗi ngày**" → xem "Nên sửa 4" |
| 05:172 mưa một phần chảy tràn, một phần thấm | USGS "Infiltration and the Water Cycle" (bản lưu) | **khớp**: "a portion of the water that falls as rain and snow infiltrates into the subsurface soil and rock" |
| 05:192 hang đá vôi do nước ngầm khoét | USGS "Karst aquifers" (bản lưu) | **khớp**: "Karst terrain is created from the dissolution of soluble rocks, principally limestone… landforms (like springs, caves, sinkholes)". Chữ bé nghe nói "khoét", không nói "hoà tan" → đúng Quyết định 13 |
| 05:213, 05:561 mạch nước là chỗ nước ngầm tự trồi lên; nhiều suối bắt nguồn từ mạch nước; nước mạch trong | USGS "Springs and the Water Cycle" (bản lưu) | **khớp**: "A spring is a place where water moving underground finds an opening to the land surface and emerges"; "Water from springs usually is remarkably clear". "thường **mát**" chưa thấy ở trang này → **khớp một phần** |
| 05:233, 05:673 ốc đảo Xa-ha-ra có nước nhờ nước ngầm; nước mưa từ hàng nghìn năm trước | NASA Earth Observatory (URL cũ chuyển hướng về trang NASA chung) | **chưa đối chiếu** |
| 05:492 cát sỏi thấm nhanh, sét chậm, đá hoa cương gần như không thấm | USGS "Aquifers and Groundwater" (bản lưu) | **khớp**: "A very dense granite that will yield little or no water… a porous sandstone may yield hundreds of gallons per minute" |
| 03:34 sông chậm lại thì phù sa lắng | USGS "Sediment and Suspended Sediment" (bản lưu) | **khớp từng chữ với câu q4 của bài 3**: "If you leave your glass in a quiet spot for a while the sediment will start to settle to the bottom… The same thing happens in rivers in spots where the water is not moving so quickly" |
| 03:206 Ô-ca-van-gô là châu thổ giữa đất liền | UNESCO "Okavango Delta" (bản lưu) | **khớp**: "a large low gradient alluvial fan or 'Inland Delta'… one of a very few large inland delta systems"; Kalahari |
| 03:206 châu thổ Nin hình quạt, Mi-xi-xi-pi hình chân chim | NOAA Ocean Service (trang `riverdelta.html` tải được nhưng nội dung dựng bằng JS, không đọc được) | **chưa đối chiếu** |
| 01:649 Mi-xi-xi-pi bắt đầu từ hồ Itasca thành dòng nhỏ, nông | NPS "Mississippi River Facts" (trực tiếp) | **khớp**: "At Lake Itasca, the river is between 20 and 30 feet wide, the narrowest stretch for its entire length"; nguồn ở Lake Itasca |
| 01:35 "sông bắt đầu ở nơi cao" là giản lược | USGS "Rivers and streams" | **chưa đối chiếu** (trang chưa tải được) |
| 01:165 nguồn A-ma-dôn, Đa-nuýp, Mê Kông | Britannica (không mở bằng `curl`) | **chưa đối chiếu** |
| 02:166 I-goa-xu "khoảng 275 thác" (UNESCO) | UNESCO "Iguazu National Park" (bản lưu) | **lệch nguồn:** trang ghi "80 m high and 2,700 m in diameter… made up of many cascades", **không có số 275** → xem "Nên sửa 3" |
| 02:166 Vích-to-ri-a rộng khoảng 1,7 km (UNESCO) | UNESCO "Mosi-oa-Tunya/Victoria Falls" (bản lưu) | **khớp**: "it is 1708 m wide" |
| 02:166 Đray Nur trên sông Krông Ana, đá ba-dan | Sở Du lịch Đắk Lắk (chưa có nguồn mở quốc tế) | **chưa đối chiếu** |
| 02:205 hẻm núi lớn hình thành trong 5–6 triệu năm | NPS "Grand Canyon geologic formations" (trực tiếp) | **khớp một phần**: trang xác nhận "The Grand Canyon itself is a late Cenozoic feature… Vigorous cutting by the snow-fed Colorado River carved the Canyon's depth" nhưng **không nêu con số 5–6 triệu năm** ở trang này. Chữ bé nghe chỉ nói "rất, rất lâu" nên không ảnh hưởng |
| 02:35, 02:443 đá cứng trên đá mềm thành bậc thác; đá mềm mòn nhanh hơn | NPS Grand Canyon (trực tiếp) | **khớp**: "Harder, erosion-resistant rocks such as the Coconino Sandstone and the Redwall Limestone have eroded into bold cliffs. Softer layers melt into slopes" |
| 02:629 lớp đá trầm tích dưới cùng lâu đời nhất | NPS Grand Canyon (trực tiếp) | **khớp** (trang mô tả thứ tự lớp từ Proterozoic dưới cùng lên Paleozoic) |
| 02:186 Ni-a-ga-ra đô-lô-mít trên, phiến sét dưới; thác lùi dần | niagaraparks.com, niagarafallsstatepark.com đều 404 | **chưa đối chiếu** |
| 04:36 vùng ngập nước "như miếng bọt biển", nhả dần | U.S. EPA "Why are Wetlands Important" (trực tiếp) | **khớp từng chữ**: "natural sponges that traps and slowly releases surface water, rain, snowmelt, groundwater and flood waters" |
| 04:36 phần lớn hồ trên Trái Đất do sông băng khoét | USGS "Lakes and Reservoirs" (bản lưu) | **không thấy ở nguồn đã ghi** → xem "Nên sửa 6" |
| 04:113 sông băng khoét chỗ trũng thành hồ (NSIDC) | nsidc.org 404 ở cả hai URL thử | **chưa đối chiếu** |
| 04:151 Bai-can sâu nhất, cổ nhất; "khoảng 1 642 m" (UNESCO) | UNESCO "Lake Baikal" (bản lưu) | **"sâu nhất", "cổ nhất" khớp** ("the oldest (25 million years) and deepest… lake in the world"). **Số lệch:** UNESCO ghi **1,700 m**, không phải 1 642 m → xem "Nên sửa 2". Chữ bé nghe không có số nên chỉ sửa dòng `>` |
| 04:171 Crây-tơ trong miệng núi lửa Ma-da-ma sụp | NPS Crater Lake (trực tiếp) | **khớp**: "a violent eruption triggered the collapse of a tall peak"; trang có mục "Mount Mazama Geology", "caldera" |
| 04:171 Biển Hồ (T'Nưng) là miệng núi lửa cũ | chưa có nguồn khoa học mở | **chưa đối chiếu** (biên tập đã ghi rõ) |
| 04:191 Pan-ta-nan "rộng nhất thế giới" (UNESCO) | UNESCO "Pantanal Conservation Area" (bản lưu) | **khớp một phần**: trang ghi "**one of** the world's largest freshwater wetland ecosystems", không ghi "rộng nhất" → xem "Nên sửa 5". Chữ bé nghe đã nói "rất rộng", không nói "nhất" |
| 04:211 Ê-vơ-glây nhiều chim lội nước, chim dừng chân khi di cư | NPS Everglades "Birds" (trực tiếp) | **khớp**: "Sixteen different species of wading birds live in the Everglades"; "rested during lengthy migrations" |
| 04:211 sếu đầu đỏ về Tràm Chim tháng 12–5 | rsis.ramsar.org trả 418, ramsar.org 403 | **chưa đối chiếu** |
| 04:493 Bai-can nằm trong vùng nứt tách | UNESCO "Lake Baikal" (bản lưu) | **chưa đối chiếu** (trang không nhắc rift/tectonic) |
| 04:652 choắt mỏ thẳng đuôi vằn bay thẳng A-lát-xca → Niu Di-lân | USGS Alaska Science Center (404 ở cả hai URL thử) | **chưa đối chiếu** |
| 06:37 nước trên Trái Đất gần như không thêm, không bớt; đi vòng mãi | USGS "The Water Cycle" (bản lưu) + NASA GPM "Water Cycle" (trực tiếp) | **khớp một phần**: USGS ghi "all of this water is in constant motion across our planet"; NASA GPM ghi trọn vòng "water evaporates… condenses into rain or snow… collects in rivers and lakes, soil, and porous layers of rock, and much of it flows back into the oceans, where it will once more evaporate". Câu "không có nước mới, không mất đi" **không thấy nguyên văn** ở hai trang này |
| 06:192 giọt mây lớn dần thì rơi; mưa đá trong mây giông (NOAA SciJinks) | scijinks.gov không phân giải tên miền; bản lưu 404 | **chưa đối chiếu** |
| 06:616 nước, băng, tuyết vẫn bay hơi khi lạnh | USGS "Evaporation and the Water Cycle" (bản lưu) | **chưa đối chiếu** (bản lưu không có đoạn về bay hơi khi lạnh / thăng hoa) |
| 06:727 phần lớn mưa rơi xuống biển (thẻ) | USGS "Precipitation and the Water Cycle" (bản lưu, nội dung mỏng), NASA GPM | **chưa đối chiếu** |
| 07:209 cá hồi Thái Bình Dương về đúng sông nơi nở | NOAA Fisheries "Pacific Salmon and Steelhead" (trực tiếp) | **khớp từng chữ**: "They usually return as adults to the **same streams where they were born** to spawn" |
| 07:229, 07:696 thú mỏ vịt ở sông suối đông Ô-xtrây-li-a; nhắm mắt, tìm mồi bằng mỏ; đẻ trứng | Australian Museum "Platypus" (bản lưu) | **khớp cả ba**: "confined to the river systems of eastern Australia"; "The animal closes its eyes, ears and nostrils when foraging underwater and its primary sense organ is the bill"; "monotremes… lay eggs" |
| 07:229 hà mã ngâm nước ban ngày, ăn cỏ ban đêm | nationalzoo.si.edu 404 ở cả hai URL | **chưa đối chiếu** |
| 07:188 ấu trùng chuồn chuồn sống dưới nước vài tháng tới vài năm | si.edu 403, fws.gov 403, british-dragonflies 404, nps.gov 404 | **chưa đối chiếu** |
| 07:170 Mê Kông rất nhiều loài cá; cá heo hồng A-ma-dôn | chưa mở được nguồn mở | **chưa đối chiếu** |
| `_topic.md` 41, 51, 60, 69, 79, 89, 99 nguồn của 7 quan niệm sai | nghiên cứu học thuật, không có bản mở | **chưa đối chiếu** (đúng như biên tập ghi "chưa tra lại"; thuộc Câu hỏi còn mở 7, Duy duyệt) |

**Tổng `[CẦN KIỂM]`: 56 dòng `> [CẦN KIỂM]`** (`grep -c '^> \[CẦN KIỂM\]'`: `_topic` 7 · bài 1 5 · bài 2 7 · bài 3 5 · bài 4 8 · bài 5 9 · bài 6 7 · bài 7 8; `validate` đếm 61 vì tính cả 5 dòng chỉ *nhắc tới* `[CẦN KIỂM]`). **Khớp 14 · khớp một phần 5 · lệch nguồn 3 · chưa đối chiếu 34.** Không dòng nào **sai về khoa học**; ba dòng lệch đều là số hoặc mức độ khẳng định ghi sai nguồn, và đều **không nằm trong chữ bé nghe**.

### Lỗi chặn

**LC1 · Bài 6 dùng cùng một ảnh hai lần trong một lượt chơi (luật ảnh 11, mục E; tiêu chí designer "không ảnh hiện hai lần trong một lượt quiz")**

- File, dòng: `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/06-vong-tuan-hoan-cua-nuoc.md:102` (`image.brief` câu w3, khối w3 bắt đầu dòng 93) và `:636` (`image.brief` câu q6, khối q6 bắt đầu dòng 618). Cả hai ghi `image.brief: Dùng lại hình \`explore_clouds\`.` với cùng `image.alt.en: Grey rain falling from a cloud onto mountains`.
- Bước tái hiện: chạy `python3 -I img068.py` → dòng `!! TRUNG trong mot luot: …#explore_clouds -> ['Khởi động/w3(cauhoi)@93', 'Quiz/q6(cauhoi)@618']`. Kiểm tay: cả w3 và q6 là `true_false`, không có lựa chọn nào mang hình, nên app **hiện** hình câu hỏi ở cả hai (`tools/content-cli/image-slots.json`, `discoverer.hide_question_image_with_picture_choices` chỉ ẩn khi mọi lựa chọn có hình). Khởi động lấy 2–3 câu trong ba câu đã soạn, nên có lượt bé thấy đúng ảnh ấy hai lần trong một bài.
- Mong đợi: 0 ảnh xuất hiện hai lần trong một lượt (Khởi động + Quiz), kể cả hình câu `true_false` — đúng lỗi `q3_sand`/`q6`, `q2_condense`/`q6` đã bắt ở SK-067 và được nâng thành luật ở ticket này.
- Thực tế: `explore_clouds` hiện ở w3 và q6.
- Đề xuất (content-editor chọn một, không sửa ảnh): đổi `image.brief` + `alt` của **q6** sang một ảnh khác đã có trong bài, ví dụ `tray_rain` (`nuoc-doi-dang/nuoc-bay-hoi`, giọt mưa rơi xuống vũng nước — vẫn là "mưa đang rơi", đúng ý "hình là tình huống") hoặc `explore_three`; hoặc đổi hình câu w3 sang `tray_rain`. Nhớ giữ một kiểu hình (ảnh chụp) cho câu đó.

### Nên sửa

1. **Bài 6: `tray_peak_cloud` dùng 4 chỗ trong một bài (luật ảnh 2 "tối đa ba chỗ")** — `06-vong-tuan-hoan-cua-nuoc.md:79` (hình câu w2, **hiện**), `:332` (`item tray_peak_cloud` ở kệ Chơi, **hiện**), `:492` (hình câu q3, app **ẩn** vì mọi lựa chọn có hình), `:683` (thẻ từ `condense`, **hiện**). Bảng "số chỗ dùng mỗi ảnh" của chính bài (dòng **751**) đếm "ba" và **bỏ sót thẻ từ `condense`**. Tái hiện: `python3 -I img068.py` → `!! dung 4 cho trong bai: nuoc-doi-dang/suong-may-va-giot-nuoc#tray_peak_cloud [...]`. Mong đợi ≤ 3 chỗ. Thực tế 4 chỗ khai báo (3 chỗ hiển thị). Đề xuất: đổi hình câu q3 sang ảnh khác (câu q3 đã bị ẩn hình nên đổi không tốn gì), hoặc PM chốt rõ "chỗ" có tính hình câu hỏi bị ẩn không, rồi ghi vào `TEMPLATE.md` để dev viết cảnh báo mục K cho đúng.
2. **`04-ho-dam-va-vung-ngap-nuoc.md:151` — số độ sâu hồ Bai-can không khớp nguồn đã ghi.** Dòng `>` ghi "sâu nhất thế giới (khoảng một nghìn sáu trăm bốn mươi mét) … (UNESCO, mục 'Lake Baikal')". Trang UNESCO (bản lưu, tải 24/11) ghi "the oldest (25 million years) and **deepest (1,700 m)** lake in the world". Mong đợi: số trong dòng `>` đúng với nguồn được dẫn. Thực tế lệch ~58 m. Sửa: ghi "khoảng một nghìn bảy trăm mét (UNESCO)" hoặc giữ 1 642 m và đổi nguồn. Không ảnh hưởng chữ bé nghe ("hồ sâu nhất", không có số).
3. **`02-thac-nuoc-va-hem-nui.md:166` — "I-goa-xu khoảng 275 thác (UNESCO)" không có ở trang UNESCO.** Trang (bản lưu) chỉ ghi "80 m high and 2,700 m in diameter… made up of many cascades", "almost three kilometres wide". Mong đợi: nguồn dẫn chứa được con số. Thực tế không chứa. Sửa: bỏ con số hoặc đổi nguồn (Iguazú National Park Argentina / Parque Nacional do Iguaçu). Chữ bé nghe không có số nên chỉ sửa dòng `>`.
4. **`05-nuoc-ngam.md:36` — tốc độ nước ngầm ghi sai đơn vị so với nguồn.** Dòng `>` ghi "có nơi chỉ vài xăng-ti-mét tới vài mét **mỗi ngày** (USGS, cùng mục)". USGS "Aquifers and Groundwater" (bản lưu) ghi "In some permeable materials groundwater may move several meters in a day; in other places, **it moves only a few centimeters in a century**". Mong đợi: hai mốc là "vài mét mỗi ngày" và "vài xăng-ti-mét mỗi **thế kỷ**". Sửa dòng `>` (dòng 192 "nhiều năm mới đi được một quãng ngắn" thì đã đúng).
5. **`04-ho-dam-va-vung-ngap-nuoc.md:191` — "Pan-ta-nan là vùng ngập nước nhiệt đới rộng nhất thế giới (UNESCO)".** UNESCO ghi "**one of** the world's largest freshwater wetland ecosystems"; khu di sản chỉ là 1,3 % vùng Pantanal. Sửa dòng `>` thành "một trong những vùng ngập nước nước ngọt rộng nhất thế giới". Chữ bé nghe ("rất rộng") giữ nguyên.
6. **`04-ho-dam-va-vung-ngap-nuoc.md:36` — "Phần lớn hồ trên Trái Đất do sông băng khoét (USGS; National Geographic Education, mục 'Lake')".** Không tìm thấy khẳng định này ở USGS "Lakes and Reservoirs" (bản lưu; trang nói về hồ nước mặn, hồ chứa, không nói nguồn gốc phần lớn hồ). NSIDC "Glacier landforms" 404 ở cả hai URL thử. Mong đợi: một nguồn mở nói được "phần lớn". Sửa: đổi nguồn hoặc hạ xuống "rất nhiều hồ ở Bắc Mỹ và Bắc Âu do sông băng". Chữ bé nghe bài 4 nói "Sông băng, núi lửa hay dòng sông tạo ra chỗ trũng ấy" (không dùng "phần lớn") nên không chặn.

### Góp ý

1. **Bài 7 Khởi động không có mốc "1 tháng"**: w1 bài 6 (cách 1), w2 bài 1 (cách 6), w3 bài 5 (cách 2) — hai câu cùng rơi vào mốc "1 tuần", w3 sát mốc "1 ngày". Đúng chủ ý "bài 7 chỉ ôn trong chủ đề" như #9 bài 7, và cả chủ đề vẫn đủ 7 · 7 · 7, nên không tính lỗi. Nếu muốn chặt hơn: đổi w3 sang một bài Discoverer cách 21–45 bài vẫn giữ được ý nước ngầm (ví dụ *Đá nào thấm nước*).
2. **`01-song-bat-dau-tu-dau.md:562` `hint` câu q6** "Can water flow uphill from the sea by itself?" là câu hỏi có/không, trả lời xong gần như xong câu. Biên tập đã ghi phương án thay ở dòng `>`; tôi nghiêng về đổi, vì các `hint` q6 còn lại ("Think where the cloud drops came from before", "Think what happens to vapour when it meets cold") đều ở dạng "nghĩ về…".
3. **`04-ho-dam-va-vung-ngap-nuoc.md:543` `alt` câu q5 (gốc là `tray_glacier_lake`, dòng 320)** "A blue-green lake below a glacier" (câu "Ice dug the hollow for this lake." đáp án Đúng). Tôi **không** coi là lộ đáp án: `alt` tả đúng thứ bé phải nhìn thấy (sông băng phía trên), còn phán quyết "băng khoét chỗ trũng" vẫn phải suy. Giữ nguyên; ghi lại để PM khỏi phải mở lại.
4. **Bài 6, chữ "hơi nước" ở ý chính 2 (dòng 31) không kèm "không nhìn thấy được"** (luật mục B 5). Theo thứ tự chơi thì câu w2 (dòng 70, có đủ "không nhìn thấy được") nghe trước, và ô `explore_three` ví dụ 2 cũng nhắc lại, nên thực tế đủ. Nếu PM muốn đúng chữ luật thì thêm vào ô `explore_recall` ví dụ 1 (đã có) là xong — hiện đã có, chỉ là ý chính đứng trước trong file.
5. **Số từ EN một ô Học** (nhãn + câu chính + bốn ví dụ) của #10 là 29–55 từ, vượt "màn Học ≤ 30 từ EN" nếu đếm gộp. Đếm y hệt trên `nuoc-doi-dang` (đã nghiệm thu SK-067) ra 21–47 từ, tức cùng cách viết, **không phải lỗi mới của #10**. Đề nghị PM chốt một lần cách đếm (mỗi ví dụ là một dòng riêng trên màn, hay cả ô) rồi ghi vào `TEMPLATE.md`, để tester không phải báo lại mỗi chủ đề.
6. **`statement` ở `_topic.md` khác lời Na ở câu q6 cả 7 key** (`misc068.py` in ra 14 dòng "LECH"). Đây là **đúng khuôn**: `_topic.md` ghi quan niệm sai dạng gọn, q6 là lời Na hai câu dạng DOK 3; `nuoc-doi-dang` cũng lệch đúng 14 dòng như vậy. `correction` ↔ `explanation_correct` thì khớp 7/7. Ghi lại để lần sau không ai báo nhầm.

### Chưa kiểm ở vòng này

- Toàn bộ phần ảnh (giấy phép, cạnh dài, khung, ảnh mượn, `alt` khớp ảnh thật, hai đáp án đúng trông giống nhau, kiểu hình trộn, ảnh vệ tinh) → **vòng 2**, sau khi designer xong file chọn ảnh.
- Clip TTS tiếng Việt → vòng 2.
- Simulator: **không chạy** (luật một máy; phiên chính và ios-dev đang dùng).

### Content-editor sửa theo tester vòng 1 (24/11)

**Khoá hình đã đổi (designer cập nhật file chọn ảnh `06-vong-tuan-hoan-cua-nuoc.json`):**

| Bài · chỗ | Trước | Sau | `alt` mới (EN · VI) |
| --- | --- | --- | --- |
| 6 · hình câu q6 (`06…:636`) | `explore_clouds` (bài 6) | `q3_rain` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau` | Grey rain falling over green hills · Làn mưa xám rơi trên đồi xanh |
| 6 · thẻ từ `condense` (`06…:683`) | `tray_peak_cloud` (*Sương, mây*) | `explore_cloudy` ở bài `thoi-tiet-va-thien-tai/nang-mua-gio-may` | White and grey clouds over the fields · Mây trắng và mây xám trên cánh đồng |

- **LC1:** không dùng `tray_rain` như đề xuất, vì `tray_rain` đã là lựa chọn `q3_rain` của bài 6 (hiện trong lượt quiz), đổi sang sẽ lặp lỗi. Ảnh `q3_rain` của bài 1 cùng ý (mưa đang rơi, tình huống), chưa xuất hiện ở đâu trong bài 6. Nay `explore_clouds`: ô Học, câu w3 (hai chỗ).
- **Nên sửa 1:** `tray_peak_cloud` còn ba chỗ (w2, kệ, hình câu q3 bị ẩn); `explore_cloudy` thành ba chỗ (kệ `tray_cloud`, lựa chọn `q1_clouds`, từ `condense`; thẻ từ không thuộc lượt quiz). Bảng "số chỗ dùng" bài 6 đã sửa (dòng `explore_clouds`, thêm `q3_rain`, dòng `explore_cloudy`) và câu ghi chú luật 11 nay tính cả Khởi động.
- **Nên sửa 2–6 (chỉ dòng `>`, chữ bé nghe không đổi):** `04:151` Bai-can ghi một nghìn bảy trăm mét theo UNESCO, một nghìn sáu trăm bốn mươi hai mét theo Britannica; `02:166` bỏ số "275 thác" khỏi nguồn UNESCO; `05:36` sửa thành "vài mét một ngày, có nơi vài xăng-ti-mét một thế kỷ" (USGS); `04:191` "một trong những vùng ngập nước ngọt lớn nhất" (UNESCO); `04:36` câu "phần lớn hồ do sông băng khoét" ghi "chưa có nguồn", bỏ trỏ USGS.
- **Góp ý 2:** bài 1 câu q6 `hint` đổi thành câu trỏ bằng chứng: "Think about which way water runs down a slope." · "Em nghĩ xem trên dốc, nước chảy về phía nào nhé." (chín từ EN; khác `hint` câu q1). Dòng `>` dưới câu đã sửa theo.
- Góp ý 1, 3, 4, 5, 6: không sửa (ghi chú tester đã nói không lỗi hay chờ PM).

## Ghi chú designer (đợt 2)

24/11, designer. Làm hết phần hình của 7 bài theo key trong `.md` (không sửa `.md`): đổi tên hai mẫu sang key thật, vẽ mọi hình giấy cắt, chọn ảnh thật cho mọi khoá mới, mở lại ảnh mượn chủ đề khác, viết 7 file chọn ảnh, chạy `images fetch` từng file tới khi sạch.

**File repo đã đổi**
- `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/` (mới): 7 file chọn ảnh, 277 khoá, đủ khoá (0 khoá thiếu so với `images search`).
- `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/`: 41 JPEG giấy cắt tên thật `<slug>.<khoá>.jpg`; `mau.*` đã bỏ (đã xuất dưới tên thật).
- `content/images/composed/song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho.learn.explore.explore_fast_still.jpg` (mới): hình ghép trên dưới (suối xiết `q5` trên, ao súng `q3_pond` dưới), 869×1024, nền giấy kem.
- `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/`: `scenes.mjs` (mới, mọi cảnh; hai cảnh đã duyệt chuyển từ `samples.mjs`, giữ nguyên hình), `render.mjs` (mới, xuất theo key), `svg/` (41 SVG), `samples.mjs` (nay chỉ ghi ra thư mục tạm).
- Mục này.

Chạy lại: `node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/render.mjs --repo`.

**Kiểm đã chạy**
- `images fetch` từng file trong 7 file: 0 lỗi, 0 dòng "Ảnh lệch khung", 0 hình chờ ghép.
- `validate content`: 0 lỗi (chỉ cảnh báo `[CẦN KIỂM]` sẵn có); "3 nhóm, 40 chủ đề, 317 bài; 131 bài có lesson_id".
- Đếm chỗ dùng (script ngoài repo, đi theo `same_as`): 0 ảnh quá ba chỗ trong một bài; 0 ảnh hiện ở hai câu trong một lượt quiz (tính cả hình câu `true_false`, không tính hình câu bị app ẩn).
- Grep 41 SVG: 0 `stroke`, gradient, `<text>`, `<marker>`.
- Cạnh dài sau xử lý: 0 ảnh dưới 600 px trong 7 file (sau khi thay ảnh nòng nọc, xem dưới).

**1. Hình giấy cắt (41 file, style E, không mũi tên, chữ, số, nét viền, không làn khói cho hơi nước)**

| Bài | Khoá | Nội dung |
| --- | --- | --- |
| 1 | `q4` (4:3) | đỉnh núi tuyết, mây trắng, chưa có sông |
| 1 | `q4_source`, `q4_streams`, `q4_plain`, `q4_mouth` (0,72) | bãi tuyết và suối mảnh giữa đá; hai suối trong rừng thông nhập làm một; sông rộng uốn khúc giữa đồng bằng, núi mờ xa; sông nâu đổ ra biển chàm, vệt nâu loang ba lớp giấy trong mờ, bờ cát |
| 2 | `explore_steps` (vuông) + `vocab.wear_away` (4:3) | lát cắt thác: đá cứng nâu sẫm trên, mép nhô; đá mềm nhạt bị khoét thành hốc tối sau màn thác; hõm nước chàm, đá vỡ |
| 2 | `explore_grown_up` | vách đá tự nhiên có rừng trên mép, thác đổ xuống hõm nước ở xa; người lớn (áo gỉ đồng) nắm tay bạn nhỏ (áo đỏ son) trên lối đất xa mép nước, từ phía sau |
| 2 | `q4` (4:3), `q4_shallow`, `q4_deeper`, `q4_deep` | vách đá bảy lớp màu; cùng cao nguyên nhiều lớp, sông khoét từ rãnh nông tới hẻm rất sâu (vách sau tối hơn) |
| 3 | `q4` (4:3) | khúc sông nước nâu ngang khung, bờ rừng xa, bờ cỏ có đá |
| 3 | `q4_cloudy`, `q4_settling`, `q4_clear` (0,72) + `vocab.settle` (4:3) | lọ thuỷ tinh không nắp, không nhãn trên tảng đá phẳng bên sông nâu: đục đều; nửa trên nhạt, nửa dưới nâu; nước trong, lớp cát rồi lớp bùn dưới đáy |
| 4 | `explore_grown_up` | hồ có vịt ở xa, bờ lau sậy, bãi cỏ, người lớn và bạn nhỏ trên lối đi khô |
| 4 | `q4` (4:3), `q4_full`, `q4_lower`, `q4_pools` | vùng ngập nước có lau sậy, cò trắng (chỉ ở `q4`), suối chảy ra ở mép phải: mây mưa, nước phủ chân lau, suối to; nắng, nước thấp, lộ bùn; nắng gắt, còn vài vũng, đất nứt, suối mảnh vẫn chảy |
| 5 | `explore_soak` (= mẫu đã duyệt) + `vocab.soak` (4:3) | lát cắt sườn đồi có mưa, giọt nước đang thấm |
| 5 | `explore_groundwater` + `vocab.groundwater` (4:3) | cùng lát cắt, thêm vòng phóng to (đĩa giấy nổi) hạt cát tròn sát nhau, nước gỉ đồng lấp khe; đĩa mờ đánh dấu chỗ phóng to |
| 5 | `q4` (4:3), `q4_rain`, `q4_soak`, `q4_deep`, `q4_spring` | cùng lát cắt trung tính; một nhóm sáu, bảy giọt gỉ đồng có quầng sáng đổi chỗ: chạm cỏ đỉnh đồi (mưa), trong đất mặt (mưa cuối), sâu trong lớp cát, ở mạch nước chân đồi |
| 5 | `vocab.well` (4:3) | **thay ảnh bằng giấy cắt** (đề xuất đổi brief, mục 5): nhìn từ trên miệng giếng đá tròn xuống mặt nước tối có mảng trời phản chiếu, cỏ quanh |
| 6 | `explore_cycle` (= mẫu đã duyệt) + `vocab.water_cycle` (4:3) | cảnh toàn có dải khép kín, thêm hồ nhỏ và vũng nước trên đồng theo brief |
| 6 | `explore_evaporate` + `vocab.evaporate` (4:3) | khung bay hơi: Mặt Trời to, biển, sông, hồ, vũng nước lấp lánh; núi, đồi tô nhạt; đoạn dải đi lên sáng vàng hoè |
| 6 | `q4` (4:3) | cảnh toàn không dải, không mây mưa |
| 6 | `q4_sea`, `q4_cloud`, `q4_fall`, `q4_river` | bốn thẻ đã duyệt (thêm hồ nhỏ, vũng nước cho cùng cảnh) |

**2. Ảnh mượn chủ đề khác: đã mở lại 55 ảnh (luật 10)**

Thay bằng mục riêng trong chủ đề này (không sửa file chủ đề khác; PM quyết có sửa chỗ gốc không):
- `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray_pond` (Ao Sen Bình Quới): **có người đứng trên cầu gỗ ở nền**, lá là nong tằm Victoria chứ không phải lá sen như `alt` gốc ghi. Dùng ở bài 4 `q2`, `vocab.pond`, bài 7 `q3_pond` và phần dưới hình ghép `explore_fast_still`. Thay bằng `Water lily pads ponds.jpg` (PD).
- `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `explore_fish` ("Карп"): nền đen, nghi trong bể nuôi. Bài 7 `tray_carp`, `q1_carp` thay bằng `Karpfen (159381151).jpeg` (CC0, cá chép trong nước hồ).
- Cùng file đó, `explore_tadpoles` (Tadpoles-338633): bản xử lý chỉ 576–597 px. Bài 7 `tray_tadpoles`, `vocab.tadpole` thay bằng ảnh nòng nọc hồ Viksjön (CC BY 4.0).

Đạt, giữ (ghi để tester đỡ mở lại): ảnh sông băng, băng trên cát đen, mưa rơi vũng, tuyết tan chảy thành suối, sông lở bờ, cây giữa đồng, suối nhiều đá, thác rừng Whirinaki, mây tích (`explore_cloudy` là **ảnh chụp** mây trắng xám trên đồng cỏ, không phải hình vẽ nét: đạt cho thẻ từ `condense` mới), suối Coal Creek, cồn cát, cửa sông, núi lửa Arenal, ghềnh Kleanza, hồ gương Mt Hood, ba mẫu đá nền trơn (granite, chalk, ba-dan rỗ nền trắng: cùng kiểu "nền trơn", nên câu q3 bài 2 không trộn kiểu), đất đỏ, rùa biển, hoa đồng cỏ dưới núi băng, nước biển, vũng bùn đường đất (có vệt bánh xe, hàng rào: chấp nhận), giọt sương, mưa đá trên cỏ, cồn cát bụi cây, hồ lặng, tuyết trên cành thông, cầu vồng trên ruộng khoai môn (có ruộng: chấp nhận), cây tuyết, ếch trên lá sen mục, sao biển, hoa sen, cá rạn san hô, cá voi, đá rong triều, sóng bão, vũng triều, chuồn chuồn đậu cành.
- Ghi PM: `explore_forces` (bài 2 câu w2) là hình vẽ nét cũ của *Đá và đất*; câu `true_false` một hình nên không trộn kiểu, nhưng khác nét style E.

Sửa kỹ thuật trong file chọn ảnh (không đổi ảnh): `same_as` nay trỏ thẳng tới chỗ gốc (10 chỗ, ví dụ `tray_rain` → `nuoc-doi-dang/nong-len-lanh-di q2.q2_rain`); ảnh gốc ở nhóm Explorer (`tray_lotus`, `q4_bar_pond`, `q2_rainbow`) chép nguyên mục vì `same_as` không trỏ được sang nhóm tuổi khác; 18 chỗ lệch khung (thẻ lựa chọn 5:2, 4:5, thẻ từ 4:3) chép mục gốc kèm `crop` đúng tỉ lệ, tâm cắt chọn theo từng ảnh (ví dụ hoa đồng cỏ `q1_peaks` cắt dải trên để thấy núi băng).

**3. Ảnh mới: câu tả ảnh thật cho mọi ảnh (luật 12)** — biên tập sửa `alt` và brief theo cột này một lượt. Giấy phép đọc ở trang `File:` bằng hàm của `content-cli` (cùng hàm `images fetch` dùng để kiểm lại); credit trong file chọn ảnh đúng như Commons ghi.

| Bài | Khoá | File Commons | Giấy phép · tác giả | Cỡ nguồn | Câu tả ảnh thật (EN · VI) | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `learn.explore.explore_recall` | `A Meandering River in Costa Rica - aerial photo.jpg` | CC BY 2.0 · Luke Jones (Accretion Disc on Flickr) ht | 1600×1200 | A river winding through green fields and forest towards the sea, from a plane · Dòng sông uốn khúc qua đồng cỏ, rừng xanh ra phía biển, nhìn từ máy bay | Costa Rica (Luke Jones, CC BY 2.0). Cắt bỏ phần trên có vệt phản chiếu cửa sổ máy bay. Có đồng cỏ chăn thả (không nhà, không đường thấy rõ). Lệch brief: chụp từ máy bay, không từ đồi; có biển ở mép trên. |
| 1 | `learn.explore.explore_source` | `McCarthy Creek Headwaters (21602383192).jpg` | Public domain · National Park Service, Alaska Region | 5760×3840 | Snowy, icy peaks above a bare gravel valley where a creek begins · Đỉnh núi phủ tuyết, băng trên thung lũng sỏi trơ, nơi một con suối bắt đầu | NPS Alaska / Jacob W. Frank (PD, PD-USGov-NPS), đầu nguồn suối McCarthy, ảnh máy bay. Lệch brief: thấy sông băng, bãi tuyết và thung lũng, dòng suối nhỏ chỉ thấy mờ ở đáy thung lũng. |
| 1 | `learn.explore.explore_join` | `Alatna.jpg` | Public domain · Steve Hillebrand, U.S. Fish and Wildlife | 3000×2000 | Two rivers meeting and winding on across a wide green valley · Hai con sông gặp nhau rồi uốn khúc qua thung lũng xanh rộng | USFWS / Steve Hillebrand (PD), sông Alatna đổ vào sông Koyukuk, A-lát-xca, ảnh máy bay. Hai dòng cùng màu nước. |
| 1 | `learn.explore.explore_downhill` | `Rakaia River mouth, NZ.jpg` | CC BY 2.0 · Phillip Capper from Wellington, New Zeal | 3872×2592 | A wide, braided river spreading into the blue sea · Dòng sông rộng nhiều nhánh loang ra biển xanh | Phillip Capper (CC BY 2.0), cửa sông Rakaia, Niu Di-lân, chụp từ máy bay. Có ruộng phía trái (ví dụ, không chủ thể). Nước sông xám nhạt hơn là nâu. |
| 1 | `tray.tray_spring` | `Cave Spring overhang Needles District Canyonlands UT 2025-05-17 10-41-02 1.jpg` | CC BY 4.0 · G. Edward Johnson | 8256×5504 | Water seeping out under a rock overhang, with moss where it drips · Nước rỉ ra dưới mái đá, rêu mọc ở chỗ nước nhỏ giọt | G. Edward Johnson (CC BY 4.0), Cave Spring, Canyonlands NP: nước tự rỉ ra từ đá cát, không ống, máng. Lệch brief: không thấy dòng nước chảy rõ, chỉ thấy vệt ướt và rêu. Chưa chắc đúng khoa học ở cỡ thẻ: tester xem. |
| 1 | `tray.tray_lake_end` | `Hurricane River Flowing into Lake Superior (6a2cb927-d675-41b2-8804-17308b627143).JPG` | Public domain · NPS | 4032×3024 | A small river running over rocks into a big lake · Con sông nhỏ chảy qua đá đổ vào một hồ lớn | NPS (PD), sông Hurricane đổ vào hồ Superior. Lệch brief: chụp ngang tầm, không từ trên cao. |
| 1 | `q3.q3_waves` | `Northern coast Crete rocks waves detail.jpg` | CC0 1.0 · Jebulon | 4592×2759 | Waves breaking on a stony beach · Sóng vỗ vào bãi biển có đá | Jebulon (CC0), bờ bắc Crete. Lệch brief: bãi cát lẫn đá, không bãi cát trơn. |
| 1 | `q3.q3_rain` | `Rain shower in the distance (15251851395).jpg` | CC BY 2.0 · capt_tain Tom | 4288×2848 | Grey rain falling from clouds far across a wide green plain · Màn mưa xám rơi từ mây ở xa trên đồng cỏ rộng | capt_tain Tom (CC BY 2.0). Có hàng rào dây thép mảnh ở tiền cảnh. Lệch brief: đồng cỏ phẳng và núi xa, không đồi rừng. |
| 1 | `reward.mountain_stream_card` | `Water scenery along the Bradley Fork Trail (57af438b-ef74-46ff-9f92-1aaa57d4b04c).jpg` | Public domain · NPS Photo | 3840×2160 | A clear stream running over rocks in a green forest · Suối trong chảy qua đá giữa rừng xanh | NPS (PD), Bradley Fork, Great Smoky Mountains. Đá ít rêu hơn brief. |
| 2 | `learn.explore.explore_recall` | `Priest Hole Recreation Site (27804520653).jpg` | Public domain · BLM Oregon & Washington | 4272×2848 | Clear water flowing over smooth, round stones · Nước trong chảy qua những hòn đá tròn nhẵn | BLM Oregon & Washington (PD), Priest Hole. Đá tròn nhẵn cỡ to, nhìn gần; không thấy lòng suối rộng. |
| 2 | `learn.explore.explore_waterfall` | `Iguazu-Falls-January-2013.jpg` | CC BY 4.0 · Acediscovery | 3500×2534 | Many waterfalls pouring over cliffs in a forest · Nhiều dòng thác đổ qua vách đá giữa rừng | Acediscovery (CC BY 4.0), thác I-goa-xu phía Bra-xin. Bản 800 px không thấy người, lối đi; tester soi cỡ đầy đủ. |
| 2 | `learn.explore.explore_canyon` | `Colorado River as Seen from Plateau Point off the Bright Angel Trail - Grand Canyon National Park 2130.jpg` | CC BY 2.0 · Grand Canyon NPS | 2251×1266 | A deep canyon with a green river far below · Hẻm núi sâu, dòng sông xanh tít dưới đáy | Grand Canyon NPS (CC BY 2.0 trên trang; ghi công Grand Canyon NPS), nhìn từ Plateau Point. Không người, lan can. |
| 2 | `tray.tray_gorge` | `Verdon Trescaire.jpg` | CC BY 2.5 · Benh LIEU SONG | 3380×3295 | A narrow, deep gorge with a river far below · Hẻm núi hẹp, sâu, dòng sông tít dưới đáy | Benh LIEU SONG (CC BY 2.5), hẻm Verdon, Pháp (không có ảnh hẻm Tu Sản giấy phép hợp lệ). |
| 2 | `vocab.cliff` | `Parc Rives du Loup river bend 2.jpg` | CC0 1.0 · DimiTalen | 6016×4000 | A tall rock cliff above a river with a gravel bank · Vách đá cao bên sông có bãi sỏi | DimiTalen (CC0), sông Loup, Pháp. Vách đá ở một bên khung, chụp từ bãi sỏi bên này. |
| 2 | `reward.canyon_card` | `Entrenched meandering river (Goosenecks of the San Juan River, Utah, USA) 14 (49101828698).jpg` | CC BY 2.0 · James St. John | 3008×1957 | A river looping deep inside a canyon with layered rock walls · Dòng sông uốn vòng sâu trong hẻm núi có vách đá nhiều lớp | James St. John (CC BY 2.0), Goosenecks sông San Juan, Utah. |
| 3 | `learn.explore.explore_recall` | `ArialViewIquazuFallsTurbidRiver.JPG` | Public domain · Spouse of Leonard G. | 3456×2592 | A wide, muddy brown river between green forests, from the air · Dòng sông rộng nước nâu đục giữa rừng xanh, nhìn từ trên cao | PD (Spouse of Leonard G.), sông I-goa-xu phía trên thác. Lệch brief: ảnh máy bay, hai bờ là rừng phẳng chứ không đồi. |
| 3 | `learn.explore.explore_settle` | `Meandering river aerial photography.jpg` | Public domain · Hillebrand Steve, U.S. Fish and Wildlife | 2100×1398 | A river bend with a pale sandbank on the inside, from above · Khúc sông cong có bãi cát bồi nhạt màu ở bờ trong, nhìn từ trên cao | USFWS / Steve Hillebrand (PD), A-lát-xca. Khác ảnh bài 1. |
| 3 | `learn.explore.explore_high_water` | `Floresta inundada - panoramio (1).jpg` | CC BY 3.0 · James Martins | 4368×2912 | Brown river water spreading into a green forest · Nước sông nâu tràn vào rừng xanh | James Martins (CC BY 3.0), rừng ngập nước, Bra-xin. Không nhà, người. |
| 3 | `learn.explore.explore_delta` | `Sea Grant - Wax Lake Outlet.jpg` | CC BY 2.0 · Louisiana Sea Grant | 2281×3194 | A brown river splitting into many branches as it reaches the sea · Sông nâu chia nhiều nhánh khi ra tới biển | Louisiana Sea Grant (CC BY 2.0), châu thổ Wax Lake, Mỹ, chụp từ máy bay; khung dọc. |
| 3 | `reward.delta_card` | `Sea Grant - Wax Lake Pass.jpg` | CC BY 2.0 · Louisiana Sea Grant | 3151×2306 | Brown river channels around new muddy land · Các nhánh sông nâu quanh bãi bùn mới | Louisiana Sea Grant (CC BY 2.0), Wax Lake Pass. Cắt bỏ mép cửa sổ máy bay ở góc trên trái. |
| 4 | `learn.explore.explore_recall` | `Lake in Glacial Valley.jpg` | Public domain · Hillebrand, Steve | 1050×699 | A long blue lake in a green valley between mountains · Hồ xanh dài trong thung lũng xanh giữa núi | USFWS / Steve Hillebrand (PD), Togiak NWR, A-lát-xca (không có ảnh hồ Ba Bể giấy phép hợp lệ). |
| 4 | `learn.explore.explore_hollow` | `Crater Lake National Park - HCP - October 13, 2022 - 020.jpg` | CC0 1.0 · Vulturesong | 4032×3024 | A deep blue lake inside a round rim of rock, with a small island · Hồ xanh thẫm trong vành đá tròn, có đảo nhỏ | Vulturesong (CC0), hồ Crây-tơ; không phải ảnh NPS. Cây thông ở tiền cảnh phải. |
| 4 | `learn.explore.explore_sponge` | `Sawgrass Prairie NPS Photo G Gardner (42295786392).jpg` | Public domain · evergladesnps | 3504×2336 | Tall grass in shallow water with a thin channel · Cỏ cao mọc trong nước nông, có lạch nước nhỏ | NPS Everglades / G. Gardner (PD). |
| 4 | `learn.explore.explore_birds` | `Egrets Feeding in Marsh - DPLA - 1c4031b8f4282c44bd5508a4b36f408f.jpg` | Public domain · Department of the Interior. U.S. Fish an | 1024×683 | White egrets wading and feeding in shallow water · Đàn cò trắng lội nước kiếm ăn | U.S. Fish and Wildlife Service (PD, DPLA). 1024 px, dùng một chỗ ô Học và hai chỗ dùng lại. |
| 4 | `tray.tray_oxbow` | `Сердце Югры.jpg` | CC BY 4.0 · Ted.ns | 3200×2134 | A curved, heart-shaped lake beside a winding river, from above · Hồ cong hình móng ngựa cạnh dòng sông uốn khúc, nhìn từ trên cao | Ted.ns (CC BY 4.0), Khanty-Mansi, Nga (Tây Xi-bia, châu Á; không phải ảnh vệ tinh). Brief ghi ngoài châu Á: PM xem. |
| 4 | `tray.tray_glacier_lake` | `Kenai Glacier and Glacial Lake.jpg` | Public domain · Steve Hillebrand | 1050×699 | A grey-green lake with ice chunks below a glacier · Hồ xanh xám có tảng băng nhỏ dưới chân sông băng | USFWS / Steve Hillebrand (PD), Skilak Glacier, A-lát-xca. |
| 4 | `tray.tray_bien_ho` | `West Ukinrek Maar 1995.jpg` | Public domain · McGimsey, Game | 3072×2048 | A small muddy lake inside a bare volcanic crater · Hồ nước đục nhỏ trong miệng núi lửa trơ trụi | USGS/AVO (PD), maar West Ukinrek, A-lát-xca (không có ảnh Biển Hồ). Cắt bỏ viền phim và dấu ngày in đỏ ở góc dưới phải. Trông khác hẳn hồ Crây-tơ. |
| 4 | `q2` | `Water lily pads ponds.jpg` | Public domain · Jon Sullivan | 1000×750 | Water lilies and big round leaves floating on a still pond · Hoa súng và lá tròn lớn nổi trên ao lặng | Jon Sullivan (PD). Thay ảnh Ao Sen Bình Quới (be-mat-trai-dat tray_pond: có người đứng trên cầu ở nền; lá là nong tằm Victoria, alt cũ ghi lá sen). Cắt bỏ bờ vườn phía trên. |
| 4 | `q3.q3_baikal` | `Olkhon Island, Capes, cliffs at sunset, Lake Baikal, Russia.jpg` | CC BY 4.0 · Vyacheslav Argenberg | 4912×3264 | Golden rocky cliffs beside a huge lake at sunset · Vách đá vàng bên một hồ rất lớn lúc hoàng hôn | Vyacheslav Argenberg (CC BY 4.0 qua template người dùng), đảo Olkhon, hồ Bai-can. |
| 4 | `vocab.marsh` | `Cattail marsh at north end of Morse Pond, 2025-11-08.jpg` | CC0 1.0 · Peter Cooper Jr. | 6000×4000 | A marsh of brown reeds and cattails seen between trees · Đầm lau sậy, cỏ nến màu nâu nhìn qua hàng cây | Peter Cooper Jr. (CC0), mùa thu. Lệch brief: chụp qua thân cây, lau đã ngả nâu. |
| 4 | `reward.wetland_birds_card` | `Group of Waterfowl Flying up from a Prairie Pond Lake Andes Wetland Management District South Dakota (52391325880).jpg` | Public domain · USFWS Mountain Prairie | 1024×683 | A big flock of ducks taking off over a wetland · Đàn vịt trời lớn bay lên trên vùng ngập nước | USFWS Mountain-Prairie (PD), Lake Andes. Không thấy mặt nước phản chiếu như brief. |
| 5 | `learn.explore.explore_spring` | `Blautopf in Blaubeuren (4).jpg` | CC0 1.0 · Immanuel Giel | 4160×3120 | A clear blue pool where spring water rises from deep underground · Hồ nước xanh biếc nơi nước mạch từ sâu dưới đất trồi lên | Immanuel Giel (CC0), Blautopf, nguồn sông Blau, Đức. Cắt bỏ mái nhà, lan can góc trên phải. Lệch brief: không thấy khe đá, nước ló ra; là hồ mạch. Chưa chắc đúng khoa học ở mắt bé: tester xem. |
| 5 | `learn.explore.explore_oasis` | `Oasis in Libya.jpg` | Public domain · Sfivat | 1600×1200 | A pool with palm trees and reeds below tall sand dunes · Hồ nước có cây cọ, lau sậy dưới đồi cát cao | Sfivat (PD, tự phát hành), Um el Ma, Xa-ha-ra, Li-bi. |
| 5 | `tray.tray_spring_pool` | `Blautopf in Blaubeuren (3).jpg` | CC0 1.0 · Immanuel Giel | 4160×3120 | A clear blue spring pool seen between tree trunks · Hồ mạch nước xanh biếc nhìn qua các thân cây | Immanuel Giel (CC0), Blautopf, góc khác. Lệch brief: không thấy đáy cát gợn. |
| 5 | `tray.tray_oasis2` | `49 Palms Oasis (53732413071).jpg` | Public domain · Joshua Tree National Park | 7360×4912 | A grove of green palm trees among dry, rocky desert hills · Một khóm cọ xanh giữa đồi đá khô sa mạc | NPS Joshua Tree (PD), ốc đảo 49 Palms, Mỹ. Lệch brief: không thấy vũng nước (nước mạch nằm dưới tán cọ), không phải sa mạc cát, chụp ngang tầm. |
| 5 | `q3.q3_clay` | `Waterlogged Agricultural Beds.jpg` | CC0 1.0 · Paul The Writer | 3072×4080 | Rainwater lying on smooth reddish soil beside grass · Nước mưa đọng trên mặt đất đỏ nhẵn cạnh bãi cỏ | Paul The Writer (CC0). Đất đỏ nhẵn đọng nước. Chưa chắc là đất sét (ảnh ghi luống đất trồng): tester xem. |
| 5 | `q3.q3_granite` | `Panholes granite Corsica.jpg` | CC BY 4.0 · Cardioceras | 1200×1600 | Rainwater in a round hollow on a granite rock · Nước mưa đọng trong hõm tròn trên tảng đá hoa cương | Cardioceras (CC BY 4.0), panhole trên đá hoa cương, Corse. Có cỏ mọc trong hõm. |
| 5 | `q5` | `Big Bend Campground - Lower Crooked (42601237342).jpg` | Public domain · BLM Oregon & Washington | 2880×2160 | A river between dry grass and pine-covered hills · Dòng sông giữa bờ cỏ khô và đồi thông | BLM Oregon & Washington (PD), sông Lower Crooked. Lệch brief: sông chứ không suối nhỏ; đồi có thông, không toàn cỏ vàng. |
| 5 | `reward.oasis_card` | `Lake Gaberoun (5282881127).jpg` | CC BY 2.0 · David Stanley from Nanaimo, Canada | 1024×768 | A desert lake with palm trees and a tall sand dune behind · Hồ giữa sa mạc có cây cọ, đồi cát cao phía sau | David Stanley (CC BY 2.0), hồ Gaberoun, Li-bi. Lệch brief: không thấy hàng cọ soi bóng rõ. Ảnh hồ Mandara (CC BY 2.0) bị loại vì trang không ghi tác giả. |
| 6 | `learn.explore.explore_clouds` | `Rain over the Wrangell Mountains (40029449241).jpg` | Public domain · National Park Service, Alaska Region | 5760×3840 | Grey rain falling from dark clouds onto mountains · Màn mưa xám rơi từ mây đen xuống núi | NPS Alaska / Neal Herbert (PD), dãy Wrangell. |
| 6 | `learn.explore.explore_three` | `A view towards Torres Del Paine.jpg` | CC BY 2.0 · Winky from Oxford, UK | 3072×2048 | A blue lake below snowy, jagged peaks and white clouds · Hồ xanh dưới những đỉnh núi nhọn phủ tuyết và mây trắng | Winky (CC BY 2.0), Torres del Paine, Chi-lê. |
| 6 | `reward.rain_over_sea_card` | `Rain over the sea - Sochi.jpg` | CC BY 2.0 · Dmitry Karyshev | 6720×3780 | A curtain of rain falling from clouds onto the sea · Màn mưa rơi từ mây xuống biển | Dmitry Karyshev (CC BY 2.0), Sochi. Không thuyền, chữ. |
| 7 | `learn.explore.explore_fresh` | `Coho salmon Big Quilcene River 4 December 2021.png` | Public domain · Roger Tabor/USFWS | 1364×907 | Many salmon swimming over pebbles in a clear river · Đàn cá hồi bơi trên nền sỏi trong sông trong | Roger Tabor / USFWS (PD), sông Big Quilcene. Lệch brief: cá hồi lớn, không cá nhỏ; không thấy cây thuỷ sinh. |
| 7 | `learn.explore.explore_young` | `A teneral Odonate emerging from nymph 01.jpg` | CC BY 4.0 · Kingshuk Mondal | 2448×3264 | A new dragonfly with soft, shiny wings beside its empty skin, at night · Chuồn chuồn vừa lột xác, cánh còn mềm óng, cạnh lớp vỏ cũ, lúc ban đêm | Kingshuk Mondal (CC BY 4.0). Bám trên cọc gỗ, nền đen (đèn chớp). Chưa chắc là chuồn chuồn ngô hay chuồn chuồn kim: tester xem. |
| 7 | `learn.explore.explore_bank` | `River Otter (Lontra canadensis).jpg` | Public domain · Neal Herbert | 4805×3203 | A river otter swimming with its head above the water · Rái cá bơi, đầu nhô trên mặt nước | Neal Herbert / NPS (PD), Yellowstone. Lệch brief: bơi trên nước, không ngồi trên đá. |
| 7 | `tray.tray_nymph` | `Dragonfly Larva - Flickr - treegrow.jpg` | CC BY 2.0 · Katja Schulz from Washington, D. C., USA | 2000×1500 | A young dragonfly underwater on a muddy stone · Ấu trùng chuồn chuồn dưới nước trên hòn đá bùn | Katja Schulz (CC BY 2.0), Arizona. Chưa chắc đúng loài chuồn chuồn: tester xem. |
| 7 | `tray.tray_carp` | `Karpfen (159381151).jpeg` | CC0 1.0 · Sven Riewe | 1600×1014 | A carp swimming in green lake water · Cá chép bơi trong nước hồ xanh | Sven Riewe (CC0, nguồn 500px). Thay ảnh 'Карп' (ca-va-luong-cu explore_fish: nền đen, nghi trong bể nuôi). |
| 7 | `tray.tray_water_lily` | `American White Waterlily Nymphaea Odorata Moraine Hills State Park Illinois 2024-0133.jpg` | CC BY 4.0 · Prburley | 6240×4160 | A white water lily among floating leaves · Hoa súng trắng giữa những lá nổi | Prburley (CC BY 4.0), Nymphaea odorata, Illinois; nhìn từ trên xuống. |
| 7 | `tray.tray_tadpoles` | `Tadpoles in Viksjoen Ale municipality Vastergotland Sweden on May 16 2024.jpg` | CC BY 4.0 · R. Henrik Nilsson | 2560×1920 | Many black tadpoles in clear, shallow lake water · Rất nhiều nòng nọc đen trong nước hồ nông, trong | R. Henrik Nilsson (CC BY 4.0), hồ Viksjön, Thuỵ Điển. Thay ảnh Tadpoles-338633 (ca-va-luong-cu explore_tadpoles: bản xử lý chỉ 576–597 px, dưới ngưỡng 600). |
| 7 | `tray.tray_pond_fish` | `Bluegill fish lepomis macrochirus freshwater fish underwater in natural habitat.jpg` | Public domain · Tetzner Tom, U.S. Fish and Wildlife Serv | 1500×1125 | A bluegill sunfish swimming in golden water · Cá thái dương bơi trong làn nước vàng | Tom Tetzner / USFWS (PD). Nước ngả vàng; không thấy cây thuỷ sinh. |
| 7 | `q3.q3_pond` | `Water lily pads ponds.jpg` | Public domain · Jon Sullivan | 1000×750 | Water lilies and big round leaves floating on a still pond · Hoa súng và lá tròn lớn nổi trên ao lặng | Jon Sullivan (PD). Thay ảnh Ao Sen Bình Quới (be-mat-trai-dat tray_pond: có người đứng trên cầu ở nền; lá là nong tằm Victoria, alt cũ ghi lá sen). Cắt bỏ bờ vườn phía trên. |
| 7 | `q4` | `Great Pond Snail . Lymnaea stagnalis (42777690721).jpg` | CC BY 2.0 · gailhampshire from Cradley, Malvern, U.K | 3323×2879 | A pond snail on the muddy bottom of a pond · Ốc ao bò trên đáy ao bùn | gailhampshire (CC BY 2.0), Lymnaea stagnalis, Anh. Lệch brief: trên đáy, không trên lá. |
| 7 | `q4.q4_bar_river` | `Rocks and Small Rapids in the Conasauga River (5812230456).jpg` | Public domain · U.S. Fish and Wildlife Service Southeast | 3504×2336 | A calm river with rocks and green forest on the far bank · Dòng sông lặng có đá và rừng xanh ở bờ bên kia | USFWS (PD), sông Conasauga. |
| 7 | `q5` | `Cascade creek teton 20100822 122124 1.jpg` | CC BY 3.0 · G. Edward Johnson | 4288×2848 | A fast stream foaming over rocks in a forest · Suối chảy xiết sủi bọt qua đá giữa rừng | G. Edward Johnson (CC BY 3.0), Cascade Creek, Grand Teton. |
| 7 | `reward.platypus_card` | `Ornithorhynchus anatinus 254191145.jpg` | CC0 1.0 · george_vaughan | 2048×1536 | A platypus swimming at the top of a dark river · Thú mỏ vịt bơi trên mặt sông sẫm | george_vaughan (CC0, iNaturalist), ngoài tự nhiên. |

**4. Ảnh gần ngưỡng cỡ (cạnh dài sau xử lý 600–800 px, hay nguồn chỉ khoảng 1000 px)**
- `q1_field` bài 1 (cây giữa đồng, mượn): 611×244 sau cắt 5:2.
- `q1_peaks` bài 4, 6 (mượn): 725×290; `q3_pool` bài 7 (mượn): 723×289.
- `q3_canyon` bài 3 (Plateau Point cắt 4:5): 576×720.
- Nguồn khoảng 1000 px, dùng ở thẻ vuông hay ô Học: `Egrets Feeding in Marsh` (1024×683, ô Học bài 4), `Group of Waterfowl Flying up…` (1024×683, thẻ `wetland_birds_card`), `Lake Gaberoun` (1024×768, thẻ `oasis_card`), `Kenai Glacier and Glacial Lake`, `Lake in Glacial Valley` (1050×699), `Water lily pads ponds` (1000×750).

**5. Đề xuất cho biên tập viên (brief, `alt`; tôi không sửa `.md`)**
1. `alt` và brief: sửa theo cột "câu tả ảnh thật" ở bảng trên, nhất là các dòng ghi "Lệch brief".
2. Bài 5 `vocab.well`: đổi brief thành `[hình vẽ]` giấy cắt (miệng giếng đá nhìn từ trên xuống). Lý do: ảnh giếng có giấy phép nhận được đều có nhà, rào, cần kéo nước, chữ, hoặc là tranh khắc.
3. Bài 1 `tray_spring` (cũng là `q3_spring`, `vocab.spring`) và bài 5 `tray_seep` (cũng là `q2_groundwater`, `vocab.spring`) dùng chung một ảnh Cave Spring: nước rỉ ra dưới mái đá cát, rêu mọc chỗ nhỏ giọt. Không có ảnh "nước trong chảy ra từ khe đá" giấy phép hợp lệ. Biên tập xem câu q3 bài 1 có cần đổi chữ không.
4. Bài 5 `explore_spring` là hồ mạch Blautopf (nước từ sâu dưới đất trồi lên thành hồ). Ảnh không cho thấy "chỗ nước ló ra khỏi đá"; câu chính ô nên nói "nước từ dưới đất trồi lên thành hồ".
5. Bài 5 `tray_oasis2` là khóm cọ 49 Palms (không thấy nước), `oasis_card` là hồ Gaberoun. Ảnh hồ Mandara bị loại vì CC BY mà trang không ghi tác giả.
6. Bài 4 `tray_bien_ho`: không có ảnh Biển Hồ; dùng maar West Ukinrek (hồ đục nhỏ trong miệng núi lửa trơ trụi, A-lát-xca), trông khác hẳn hồ Crây-tơ như brief cho phép. Nếu biên tập giữ chữ "Biển Hồ" trong lựa chọn `q3_bien_ho` thì phải đổi chữ vì ảnh không phải Biển Hồ.
7. Bài 4 `explore_recall` là hồ ở A-lát-xca (không có ảnh Ba Bể); bài 2 `tray_gorge` là hẻm Verdon (không có ảnh Tu Sản). Chữ ô không gọi tên hồ, hẻm trong ảnh.
8. Bài 4 `tray_oxbow` chụp ở Tây Xi-bia (Nga, thuộc châu Á, ảnh máy bay, không vệ tinh). Brief ghi "ngoài châu Á": PM quyết giữ hay bỏ nhóm "Hồ do sông" khỏi kệ.

**6. Chưa chắc đúng khoa học (luật 9), tester đối chiếu**
- Bài 7 `tray_nymph` (Katja Schulz) và `explore_young` (con non vừa lột xác trên cọc gỗ, chụp đêm nền đen): đúng bộ Chuồn chuồn, nhưng chưa chắc là chuồn chuồn ngô hay chuồn chuồn kim.
- Bài 5 `q3_clay`: đất đỏ nhẵn đọng nước. Nguồn ghi là luống đất trồng ngấm nước, chưa chắc là đất sét.
- Bài 1 `tray_spring` / bài 5 `tray_seep` (Cave Spring): nước rỉ ra không thấy rõ ở cỡ thẻ.
- Bài 5 `explore_spring`, `tray_spring_pool` (Blautopf): mạch nước thật, nhưng ảnh trông như ao.
- Bài 3 `explore_settle`: bãi cát ở bờ trong khúc cong thấy rõ; ảnh từ máy bay A-lát-xca.

**7. Còn lại, ghi cho tester vòng 2**
- Ảnh mới đã xem ở bản 800 px (không người, tay, chữ, nhãn ở cỡ đó). Đã cắt bỏ: vệt phản chiếu cửa sổ máy bay (sông Costa Rica), mép cửa sổ (Wax Lake Pass), mái nhà và lan can (Blautopf), viền phim và dấu ngày in đỏ (maar Ukinrek), bờ vườn (ao súng). Chưa soi cỡ đầy đủ: thác I-goa-xu (lối đi bộ du khách có thể ở xa), sông Lower Crooked (bãi cắm trại BLM gần đó), mưa ở xa (hàng rào dây thép mảnh ở tiền cảnh).
- Kiểu hình: bài 7 `explore_young` nền đen chụp đêm (ô Học và từ `dragonfly`, không nằm trong câu, kệ có ảnh khác); `tray_pond_fish` nước ngả vàng nhưng là ảnh màu.

### Content-editor sửa theo ảnh thật (25/11)

- **`alt` và brief theo cột "câu tả ảnh thật" (luật 12):** 57 khoá ảnh gốc (bài 1: 9 · bài 2: 6 · bài 3: 5 · bài 4: 11 · bài 5: 10 · bài 6: 3 · bài 7: 13) và mọi chỗ "Dùng lại" trỏ tới chúng, kể cả chéo bài (bài 2 w1, bài 3 q1, q3, w3, bài 4 w1, bài 5 w1, q3, bài 6 q6, bài 7 w3). Sáu `alt` rút còn ≤ 10 từ EN. `alt` lựa chọn không lộ đáp án: bài 4 `tray_bien_ho` không nói "volcano"; bài 5 `explore_spring` không nói "rises from underground"; bài 7 cá chép nói "green water", không "lake"; bài 4 `explore_birds` bỏ "feeding"; bài 3 `explore_high_water` bỏ "brown river" để khỏi chung từ với đáp án đúng kia (`explore_delta`).
- **Brief "Dùng lại" ↔ ảnh riêng theo file chọn ảnh:** bài 5 `tray_seep`, `q2_groundwater`, từ `spring` → "Dùng lại hình `tray_spring` ở bài `song-bat-dau-tu-dau`" (Cave Spring); bài 4 `q2` thành ảnh riêng (ao súng), từ `pond` → "Dùng lại hình `q2`"; bài 7 `q3_pond`, `tray_carp`, `tray_tadpoles` thành ảnh riêng, `q1_carp` → `tray_carp`, từ `tadpole` → `tray_tadpoles`; hình ghép `explore_fast_still` nửa dưới → `q3_pond`.
- **Ảnh thay:** hồ A-lát-xca thay Ba Bể (bài 4 `explore_recall`), maar Ukinrek thay Biển Hồ (`tray_bien_ho`, `q3_bien_ho`; khoá giữ), hẻm Verdon thay Tu Sản (bài 2 `tray_gorge`), Cave Spring (bài 1 `tray_spring`, bài 5 `tray_seep`), Blautopf (bài 5 `explore_spring`). `alt` không gọi tên Ba Bể, Tu Sản, Biển Hồ; ba tên này chỉ còn ở chữ ví dụ ô Học.
- **PM chốt:** bài 5 từ `well` brief đổi sang `[hình vẽ]` giấy cắt; bài 2 w2 giữ `explore_forces`; bài 4 `tray_oxbow` giữ ảnh Tây Xi-bia, brief bỏ "ngoài châu Á"; bài 4 câu q3 đổi chữ theo ảnh maar (dưới).
- **Chữ bé nghe đổi (chạy lại TTS EN và VI):**
  - bài 1: nhãn kệ `tray_valley_river` "Winding river" · "Sông uốn khúc"; nhãn `tray_spring` "Spring under a rock" · "Mạch nước dưới mái đá"; nhãn `q3_spring` "spring under a rock" · "mạch nước dưới mái đá"; nhãn `q3_rain` "falling rain" · "mưa đang rơi"; câu ví dụ từ `spring`.
  - bài 3: nhãn `q3_plain` "land along a river" · "bãi đất ven sông"; `explanation_correct`, `explanation_wrong` câu q3.
  - bài 4: nhãn `tray_bien_ho` "Small muddy lake" · "Hồ nhỏ nước đục"; nhãn `q3_bien_ho` "small muddy lake" · "hồ nhỏ nước đục"; câu q3 `prompt` "Which lakes fill a hollow made by a volcano?", `hint`, `explanation_correct`, `explanation_wrong`; lời nhắn `missing.tray_volcano_group`.
  - bài 5: ví dụ bốn ô `explore_spring` "some springs fill deep, clear, blue pools"; câu ví dụ từ `spring`.
- `_topic.md`: bảng "Hình dùng chung" viết lại theo ảnh thật (thêm `tray_bien_ho`, `q2`), danh sách giấy cắt thêm `vocab.well`, tả lại hai ô "Cùng người lớn" theo hình designer vẽ, bảng tên riêng ghi Ba Bể, Tu Sản, Biển Hồ chỉ còn ở chữ, bảng `multi_choice` theo câu q3 mới của bài 3, 4.

## Tester vòng 2 (ảnh, clip) (25/11)

Tester, 25/11. Gói đóng 01:29: `content/.build/pack/topics/cfa274b0-3f14-4458-8a8b-aa3e2cd45174/4d6f9bcbc28d/pack.json`, `content/.build/pack/catalog/v1/manifest.json`, ảnh ở `content/.build/pack/assets/`. **Đã mở và nhìn từng ảnh** (159 asset / 277 khoá) bằng montage theo bài, rồi phóng to từng ảnh designer đánh dấu và mọi ảnh nghi ngờ. Không chạy simulator, không `xcodebuild` (phiên chính đang dùng máy). Không sửa `content/`, `design/`.

Script và ảnh montage ở scratchpad (không vào repo): `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/` (`extract2.py` → `rows.json`, `dup.py`, `mix.py`, `mont.py` → `mont/L1-1.png`…`mont/L7-2.png`, `zoom/*.png`, `nghe-thu/`).

### Đã chạy đạt

| Kiểm | Kết quả |
| --- | --- |
| Số khoá ảnh | 277 khoá, 159 asset riêng (khớp con số designer) |
| `alt` đủ `en` + `vi` | 277/277, 0 khoá thiếu |
| Giấy phép | PD 83 · CC BY 2.0 65 · Science Kids 43 · CC0 39 · CC BY 4.0 24 · CC BY 3.0 14 · CC BY 2.5 9. **0 ảnh BY-SA, NC, ND, NoC-US**; mọi ảnh CC BY đều có `author` trong manifest |
| Luật 2 (≤ 3 chỗ một bài) | 0 vi phạm. Đếm cả khi gộp các bản cắt khác nhau của cùng một `source_url` (ví dụ `Lotus flower` bài 7 = `tray_lotus` + `q4_bar_pond` = 2 chỗ) |
| Luật 2 (không vừa lựa chọn câu này vừa thẻ câu khác) | 0 vi phạm |
| Luật 11 (một ảnh không hiện hai lần trong một lượt quiz) | 0 vi phạm. 7 trường hợp "cùng asset ở hai câu" (L1 Alatna q1+q5, L2 Loup q1+q2, L2 Priest Hole q2+q3, L3 Iguazu-trên q1+q2, L3 Rakaia q1+q3, L4 Lake in Glacial Valley q1+q6, L6 Calm Waters q1+q2) đều có ít nhất một chỗ là hình câu bị app ẩn (`hide_question_image_with_picture_choices`, mọi thẻ có hình) |
| Luật 11 (hai ô Học hai bài chung ảnh) | 0 vi phạm |
| Luật 11 (một ảnh cho hai từ vựng khác nghĩa) | 0 vi phạm. Hai ảnh dùng cho hai thẻ từ là **cùng một từ**: `waterfall` bài 1+2 (Whirinaki), `spring` bài 1+5 (Cave Spring) |
| Bản đồ, địa cầu, ảnh vệ tinh, ảnh từ vũ trụ | **0 ảnh**. Mọi ảnh "nhìn từ trên cao" là ảnh chụp từ máy bay (Costa Rica, Alatna, Rakaia, Wax Lake, Klamath, Khanty-Mansi). Không khung nào thấy Đông Nam Á. (`Pangetkon, Shan Hills, Myanmar` ở `q1_field` bài 1 là ảnh chụp mặt đất một cái cây, không phải ảnh vệ tinh) |
| 41 SVG giấy cắt | `grep` 0 `stroke=`, 0 `linearGradient`, 0 `<text`, 0 `marker`. Trên ảnh xuất ra: 0 mũi tên, 0 chữ, 0 số |
| `multi_choice` 3 đáp án đúng | 2/5 câu (bài 1 q3, bài 6 q3) ≤ 3 theo luật mục B6 |
| `multi_choice_correct_spread` | n = 5 câu MC, giới hạn `max(1, floor(0.5×5))` = 2; phân bố 3-đúng ×2, 2-đúng ×2, 1-đúng ×1 → đạt |
| Cạnh dài ≥ 600 px | 158/159 đạt; **1 ảnh không đạt** (lỗi chặn 5) |
| Lọc clip VI theo bảng từ khoá mục J | 58/807 clip còn đánh dấu. **"phù sa", "mạch nước", "vòng tuần hoàn", "ngưng tụ", "A-ma-dôn", "An-đét", "Ni-a-ga-ra", "Lê-na", "Bai-can" không có clip nào bị đánh dấu.** Bảng còn lại ở mục "Nên sửa" |

### Lỗi chặn

**1. Bài 5 `q3.q3_clay` — có rác trong khung, và ảnh không phải đất sét**
- File ảnh: `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam.json` khoá `q3.q3_clay` (`Waterlogged Agricultural Beds`, CC0, Paul The Writer, 771×1024).
- Tái hiện: mở asset `assets/818495ff4ca1ef3790b481a2a5317260fe7859b0fa06e7d2740fafb3db7dbc72.jpg`, phóng to góc trên phải (crop `260x200+511+0`).
- Mong đợi: mặt đất sét, không vật nhân tạo, không rác (danh sách "Không dùng" mục E; luật 9).
- Thực tế: **một vỏ gói màu vàng-trắng nằm trên bãi cỏ**, thêm vài mảnh trắng và một mảnh xanh xám; một **cọc gỗ** ở mép trên. Nội dung ảnh là **đường đất/lối mòn ngấm nước có vệt bánh xe**, không nhận ra là đất sét; nước đọng ở đây do đất bị nén, không do sét.
- Gợi ý: đổi ảnh. Cần một mặt đất sét nứt hoặc đất sét ướt dính, không có đường, cọc, rác.

**2. Bài 2 `learn.explore.explore_waterfall` (+ `tray_iguazu`, `q1.q1_falls`) — thác I-goa-xu có cầu đi bộ du khách, nhà, cầu thang bê tông và người tí hon**
- File ảnh: `.../thac-nuoc-va-hem-nui.json` khoá `learn.explore.explore_waterfall` (`Iguazu-Falls-January-2013.jpg`, CC BY 4.0, Acediscovery, 1024×742); `tray.tray_iguazu` và `q1.q1_falls` trỏ về nó bằng `same_as` → **3 chỗ trong bài 2**, trong đó một chỗ là ô Học và một chỗ là **đáp án đúng của q1**.
- Tái hiện: `assets/2fd724227092f8072991c7825ed79fa343e45d5b6344019f1880c6e9fbcffa98.jpg`, crop `220x60+440+320` (dải giữa) và `160x120+880+600` (góc dưới phải).
- Mong đợi: luật 6 ("không người tí hon đi giữa cảnh ở bài có ô an toàn — **bài 2**, 4"), luật 10 (ảnh mượn/ảnh được designer đánh dấu phải soi cỡ đầy đủ), "Không dùng: … cầu làm chủ thể".
- Thực tế: ở cỡ 1024 px thấy rõ **một cầu đi bộ trên cọc bắc ngang đỉnh thác** (giữa khung, ngay trên dãy thác chính) và một sàn ngắm thứ hai bên trái; góc dưới phải có **nhà mái xanh, một cầu thang bê tông chạy dài trong rừng, và vài chấm người mặc áo phao cam**. Designer ghi "bản 800 px không thấy người, lối đi" — ở 1024 px thì thấy.
- Gợi ý: cắt bỏ dải trên (mất cầu) và dải dưới phải (mất nhà, cầu thang, người) — nhưng cắt như vậy mất gần hết thác; nên đổi sang ảnh I-goa-xu khác hoặc Vích-to-ri-a / Ni-a-ga-ra không có công trình. Nếu đổi, nhớ bài 2 dùng ảnh này 3 chỗ.

**3. Bài 4 `tray.tray_bien_ho` (+ `q3.q3_bien_ho`) — có người đứng trên vành miệng núi lửa**
- File ảnh: `.../ho-dam-va-vung-ngap-nuoc.json` khoá `tray.tray_bien_ho` (`West Ukinrek Maar 1995.jpg`, PD, USGS/AVO, 794×751); `q3.q3_bien_ho` `same_as` nó và là **một trong hai đáp án đúng của q3**.
- Tái hiện: `assets/f03885b4a2f8a829b4d09f54a78698a75013c7c99c73e876c94e9340157cfc40.jpg`, crop `180x120+620+70`.
- Mong đợi: luật 6 — bài 4 có ô "Cùng người lớn" (mục D) nên **không được có người tí hon đi giữa cảnh**.
- Thực tế: một bóng người đứng rõ trên mép miệng núi lửa, góc trên phải (không nhận ra mặt, nhưng là người giữa cảnh).
- Gợi ý: cắt bỏ dải trên của ảnh (vành miệng vẫn còn đủ để đọc là miệng núi lửa), hoặc tìm ảnh maar khác.

**4. `q1.q1_peaks` (bài 4 q1 và bài 6 q1) — ảnh là bông hoa tím mờ nhoè, `alt` nói "đồng cỏ xanh dưới đỉnh núi băng"**
- File ảnh: `.../ho-dam-va-vung-ngap-nuoc.json` và `.../vong-tuan-hoan-cua-nuoc.json`, cùng khoá `q1.q1_peaks` (`Glacier National Park Shooting Star 4283.jpg`, PD, 725×290 sau cắt).
- Tái hiện: `assets/d3f1feff55c37758a8aa6576cbe40bd38bbce8ac23d8e9d3bc549146824717bb.jpg`.
- Mong đợi: luật 12 (`alt` khớp ảnh thật) và luật 9 (ảnh đọc được đúng ý). Nhãn lựa chọn: bài 4 "icy mountain peaks" · "đỉnh núi băng giá"; bài 6 "mountain tops" · "đỉnh núi".
- Thực tế: khung cắt rơi vào **cận cảnh một bông hoa tím (shooting star) nằm góc dưới phải**, nền sau mờ nhoè hoàn toàn (bokeh). Không thấy đồng cỏ, không nhận ra đỉnh núi băng. `alt` hiện tại "Green summer meadow below icy peaks" · "Đồng cỏ xanh mùa hè dưới những đỉnh núi phủ băng" sai hẳn với khung cắt. Thêm nữa chỉ 725×290 (gần ngưỡng) và rất mờ.
- Gợi ý: đổi hẳn ảnh (một đỉnh núi phủ tuyết/băng rõ nét), hoặc cắt lại dải trên của ảnh gốc rồi sửa `alt`. Chú ý: designer đã ghi "cắt dải trên để thấy núi băng" nhưng bản trong gói không phải vậy — kiểm lại `crop` trong cả hai file chọn ảnh (hai file khai riêng, cùng cho ra một sha).

**5. Bài 3 `warmup2` (w2) — ảnh 499×228, dưới ngưỡng 600 px của luật 1**
- File ảnh: `.../song-boi-dat.json` khoá `w2` → `same_as: tray.tray_red_soil`, `lesson: be-mat-trai-dat/nui-lua` (`Terra roxa (Sao Paulo, Brazil)`, CC0; mục gốc có `crop` 0,39×0,27).
- Tái hiện: `node -e` / python đọc `manifest.json` cho sha `f3f0e2e064dcf61a95a6b81d3ee6ec4838b56840cb22c3e9cdb1af440febdf05` → `width 499, height 228`.
- Mong đợi: "Cạnh dài nguồn và sau cắt ≥ 600 px" (luật 1). Designer ghi "0 ảnh dưới 600 px trong 7 file" — số này sai vì script của designer không tính ảnh `warmup` mượn qua `same_as`.
- Thực tế: 499×228. Đây là **hình câu hỏi** `true_false` (app hiện, khung 4:3 ~348×237 pt → cần ~700–1050 px): sẽ nhoè rõ, lại còn lệch khung 2,19:1 → 4:3.
- Gợi ý: theo luật 10, mở mục riêng cho `w2` trong `song-boi-dat.json` (không sửa file `nui-lua.json`) với `crop` rộng hơn của cùng ảnh gốc, hoặc dùng ảnh đất đỏ khác ≥ 1280 px. Mục gốc cũng nên được PM ghi lại để sửa ở `be-mat-trai-dat` sau.

**6. Chuỗi `order_sequence` có một thẻ nền trời khác màu hẳn — chỉ điểm thẻ đầu/cuối (luật 4)**
- Bài 6 `q4` (`vong-tuan-hoan-cua-nuoc.json`, hình giấy cắt `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/vong-tuan-hoan-cua-nuoc.q4.q4_*.jpg`): `q4_sea` có **nền trời màu kem**, còn `q4_cloud`, `q4_fall`, `q4_river` và cả hình câu `q4` đều **nền trời xám**. `q4_sea` đúng là thẻ phải xếp đầu ("Start at the sea") → trẻ nhận ra thẻ đầu bằng màu nền, không bằng nội dung.
- Bài 4 `q4` cùng lỗi: `q4_full` nền trời xám-lam, `q4_lower` nền xám, `q4_pools` **nền kem** — và `q4_pools` đúng là thẻ cuối.
- Tái hiện: `scratchpad/sk068-t2/zoom/seq.png` (montage 6 chuỗi ở 200 px).
- Mong đợi: luật 4 "cùng cảnh, cùng góc, **cùng ánh sáng**".
- Gợi ý: xuất lại ba/bốn khung với cùng màu nền trời (hoặc đổi nền trời của **mọi** khung theo thời tiết, để không có khung nào là ngoại lệ). Script: `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/scenes.mjs` + `render.mjs`.

**7. Bài 5 `q3.q3_granite` — búa địa chất nằm giữa tiền cảnh, đầu búa có vết dập chữ**
- File ảnh: `.../nuoc-ngam.json` khoá `q3.q3_granite` (`Panholes granite Corsica.jpg`, CC BY 4.0, Cardioceras, 768×1024).
- Tái hiện: `assets/f8269f4459f48a1e0cfa021e2cc8277b0a87b58b3aa587475c4c674d11ecadea.jpg`, crop `420x300+140+700` rồi `110x70+300+855`.
- Mong đợi: luật 8 "Không vật có nhãn, chữ **dù nhỏ hay ở mép**"; mục B luật 3 (hiện tượng tự nhiên là ý chính).
- Thực tế: một **búa địa chất** (đầu thép, cán bọc da) đặt làm thước tỉ lệ ngay giữa tiền cảnh, chiếm khoảng 1/8 chiều ngang; trên đầu búa có vết dập chữ (mờ, không đọc được ở cỡ giao). Với lựa chọn "solid rock · đá liền khối", trẻ nhìn thấy cái búa trước.
- Gợi ý: cắt bỏ dải dưới (mất búa, vẫn còn hõm nước trên đá hoa cương), hoặc đổi ảnh panhole khác.

### Nên sửa

**Ảnh không đọc được đúng ý (luật 9) — đúng những chỗ designer đánh dấu**

| Chỗ | Ảnh | Tôi thấy gì | Gợi ý |
| --- | --- | --- | --- |
| Bài 1 `tray_spring` + `q3.q3_spring` + `vocab.spring`; bài 5 `tray_seep` + `q2.q2_groundwater` + `vocab.spring` (6 chỗ, 2 bài) | Cave Spring (`26a49186…`) | **Đúng là mạch nước tự rỉ, không ống, không máng** (đạt phần đó của luật 9). Nhưng ở cỡ thẻ 101 px và cỡ thẻ lựa chọn 5:2 **không nhìn thấy nước**: chỉ thấy vách đá hồng-nâu, một dải rêu xanh và nền cát. Mặt cát có **nhiều vết chân người**. Trên vách có vài vệt đỏ cam (vệt khoáng hoặc hình vẽ đá cổ của Cave Spring; không phải chữ). | Thẻ từ "mạch nước / spring" mà không có nước thì dạy sai hình ảnh. Đề xuất: dùng hình giấy cắt mạch nước đã có (`nuoc-ngam.q4.q4_spring` — nước chảy ra ở chân đồi) cho `vocab.spring`, và tìm ảnh mạch nước có dòng chảy thấy rõ cho thẻ kệ, câu q3 bài 1 |
| Bài 5 `explore_spring` + `q1.q1_spring`, và `tray_spring_pool` | Blautopf (`4a845bdf…`, `d15e2335…`) | Đúng là hồ mạch (karst) nhưng ảnh **trông y như một cái ao xanh biếc nhìn qua tán lá**: không thấy nước trồi, không thấy khe đá, không thấy dòng chảy ra. Ở q1 bài 5 ("Hình nào là nước từ dưới lòng đất trồi lên?") trẻ không có manh mối nào trong ảnh; `alt` đã cố tình không lộ đáp án nên câu chỉ trả lời được bằng trí nhớ từ ô Học. | Hoặc đổi `q1_spring` sang hình giấy cắt lát cắt có mạch nước, hoặc giữ ảnh nhưng cho `explore_spring` một khung thứ hai thấy chỗ nước chảy ra khỏi hồ |
| Bài 5 `tray_oasis2` + `vocab.oasis` | 49 Palms (`68706253…`) | Khóm cọ xanh giữa đồi đá khô, **không thấy một giọt nước**. Thẻ từ "ốc đảo / oasis" không có nước | Dùng `reward.oasis_card` (hồ Gaberoun) cho `vocab.oasis`; để 49 Palms ở kệ thôi |
| Bài 6 `q3.q3_hail` + `vocab.hail` | `A field of hailstones` | Ở cỡ thẻ lựa chọn, bãi mưa đá trông như **một đồng hoa trắng nhỏ trên cỏ**. Là một trong ba đáp án đúng của câu "nước ở thể rắn" | Cắt gần hơn để thấy viên đá tròn, hoặc đổi ảnh mưa đá cận cảnh |
| Bài 7 `vocab.dragonfly` | `A teneral Odonate emerging from nymph 01` | **Đúng bộ Chuồn chuồn**: mắt kép to và chạm nhau trên đỉnh đầu, cánh sau rộng → **Anisoptera (chuồn chuồn ngô)**, không phải phù du (phù du có 2–3 đuôi dài, mang bụng) cũng không phải cà cuống. Nhưng đây là **con vừa lột xác**: thân trắng ngà, cánh chụm, chụp ban đêm nền đen — không phải hình điển hình của "chuồn chuồn" cho thẻ từ | Gói đã có ảnh chuồn chuồn trưởng thành đẹp (`bài 7 q6`, `Dragonfly perched on a stem`, CC0). Dùng ảnh đó cho `vocab.dragonfly`, giữ ảnh lột xác ở ô Học `explore_young` (đúng chỗ, đúng ý) |

**Loài và vật liệu designer nhờ đối chiếu**

- **Bài 7 `tray_nymph` + `q3` (`Dragonfly Larva - Flickr - treegrow`, Katja Schulz)**: **đúng ấu trùng chuồn chuồn (Anisoptera)** — thân mập, mắt kép lớn hai bên, mầm cánh trên ngực, 6 chân, **không có ba mang đuôi dạng lá** (dấu hiệu của chuồn chuồn kim Zygoptera) và không có càng bắt mồi kiểu cà cuống. Phù du bị loại (phù du có 2–3 sợi đuôi dài). `alt` "A young dragonfly underwater on a muddy stone" khớp. Ghi chú: ở cỡ thẻ 101 px con vật **lẫn hẳn vào nền bùn** — nên cắt gần hơn.
- **Bài 7 `explore_young` / `vocab.dragonfly`**: đúng chuồn chuồn ngô (Anisoptera), xem trên.
- **Bài 5 `q3_clay`**: **không phải đất sét** → lỗi chặn 1.
- **Bài 1/5 Cave Spring**: nước tự trồi, không ống, không máng → **đạt phần khoa học**, nhưng không nhìn thấy → bảng trên.
- **Bài 5 Blautopf**: là mạch nước thật, nhưng **đúng là trông như cái ao** → bảng trên.
- **Bài 2 I-goa-xu**: có lối đi du khách, có người → lỗi chặn 2.
- **Bài 1 `q3_rain` / bài 6 `q6` (`Rain shower in the distance`)**: **màn mưa thấy rõ** (vệt xám dưới mây, trên nền trời sáng) → đạt phần "thấy rõ hạt hay màn mưa". Nhưng vật nhân tạo nhiều hơn designer ghi: ngoài "hàng rào dây thép mảnh" còn một **hàng rào ống thép đậm chạy hết chiều ngang ở 1/3 dưới**, **ba đường dây điện vắt ngang trời** và **một cột điện** bên phải. → đổi ảnh mưa khác, hoặc cắt bỏ 1/3 dưới và dải trời có dây điện.

**Trộn kiểu hình trong một câu (luật 5)**

- **Bài 5 q3** (4 lựa chọn): `q3_sand` và `q3_pebbles` là **ảnh texture phẳng lấp khung** (mẫu vật liệu), còn `q3_clay` và `q3_granite` là **ảnh phong cảnh ngoài trời có trời, cỏ, cây**. Hai kiểu rõ rệt trong một câu. Gợi ý: cả bốn dùng ảnh cận cảnh mặt đất/mặt đá, bỏ trời và cây.
- **Bài 2 q3** (3 lựa chọn): `q3_granite`, `q3_chalk` là **mẫu đá cắt rời, nhỏ, trên nền kem có bóng mềm**; `q3_basalt` là **cận cảnh mẫu đá lấp kín khung, nền trắng, chạm ba mép**. Designer coi là cùng kiểu "nền trơn"; tôi thấy khác hẳn về cỡ và cách đặt — trên thẻ 5:2 thì hai thẻ gần như toàn nền kem, một thẻ toàn đá xám đen. Đáp án đúng là `chalk` nên không lộ đáp án, nhưng nên đưa basalt về cùng kiểu cắt rời.

**Chuỗi khung không cùng một cảnh (luật 4, brief mục E)**

- **Bài 1 `q4_source` / `q4_streams` / `q4_plain` / `q4_mouth`**: brief ghi "bốn khung cùng một phong cảnh". Thực tế bốn khung khác nhau: `q4_source` nền đất **nâu vàng** có sỏi, núi tuyết trắng đặt trên một dải trắng rời; `q4_streams` nền **xanh lá** có rừng thông, núi xám-lam; `q4_plain` nền xanh lá, núi **xám nhạt** khác kiểu; `q4_mouth` sông đổi từ **xanh sang nâu**. Chuỗi vẫn chơi được (thứ tự đọc ra được) nhưng không phải một phong cảnh. Riêng `q4_source` đọc kém: đỉnh tuyết như trôi lơ lửng trên một dải trắng, dòng suối chỉ là một nét xanh mảnh.
- **Bài 5 `q4_*`**: nhóm giọt nước chỉ là mấy chấm trắng nhỏ; ở cỡ ô 101 px khó thấy giọt đổi chỗ. Nên làm giọt to hơn hoặc thêm quầng sáng đậm hơn.
- **Bài 3 `q4_clear` vs `q4_settling`**: ở cỡ nhỏ hai lọ khá giống nhau (đều nhạt phía trên). Nên tăng tương phản lớp bùn.

**Ảnh nguồn nhỏ hơn 1280 px ở ô Học hoặc dùng từ 3 chỗ (luật 1)**

| Ảnh | Cỡ trong gói | Chỗ dùng | Vì sao phạm |
| --- | --- | --- | --- |
| `Egrets Feeding in Marsh` | 960×640 (nguồn 1024×683) | bài 4 ô Học `explore_birds` + `q1_wetland` + `vocab.migrate` = 3 chỗ | vừa là ô Học vừa 3 chỗ; designer đã tự ghi "1024 px" |
| `Lake in Glacial Valley` | 960×639 (nguồn 1050×699) | bài 4 ô Học `explore_recall` + hình câu q1 + hình câu q6 = 3 chỗ | như trên |
| `Sandy soil surface` | 800×460 | bài 5 ô Học `explore_recall` + `q3_sand` | ô Học; ngoài ra 800×460 vào khung 4:5 → hệ số cắt ×2,17, sát `max_factor` 2,2 |
| `Water lily pads ponds` | 960×540 (nguồn 1000×750) | bài 4 `q2` + `vocab.pond`; bài 7 `q3_pond` + nửa dưới hình ghép ô Học `explore_fast_still` | vào ô Học qua hình ghép |
| `Kenai Glacier and Glacial Lake`, `Group of Waterfowl…`, `Lake Gaberoun` | 960×639 / 960×640 / 960×720 | thẻ kệ, thẻ thưởng (≤ 2 chỗ) | không phạm cứng, nhưng thẻ thưởng hiện to nên nên tìm bản lớn hơn |
| `Waterfall Forest` (StockSnap) | 960×639 | bài 4 `tray_falls` (khung 1:1) | là bản `960w` của StockSnap; cắt vuông còn 639 px (góp ý 2 của SK-067) |

**Khác**

- `alt` 11 từ EN (luật mục B6 "câu EN tối đa 10 từ"; biên tập đã rút 6 `alt` nhưng sót chỗ này): `learn.explore.explore_hollow`, `tray.tray_crater`, `q3.q3_crater` bài 4 — "A deep blue lake in a round rim, with an island". `validate` không bắt vì không đếm `alt`.
- `vocab.river mouth` bài 1 (`A river flowing into the sea`, Olympic NP, PD): mép trên phải có **một xóm nhà và ruộng**. Không làm chủ thể nhưng rõ ở cỡ thẻ từ 4:3. Cắt lại bỏ dải trên là xong.
- Bài 5: `tray_puddle`/`q1_puddle` ("vũng trên đường đất", có vệt bánh xe và hàng rào) và `q3_clay` ("vũng trên đường đất") là **hai ảnh cùng một ý** trong cùng một bài, ở hai câu khác nhau. Sau khi đổi `q3_clay` (lỗi chặn 1) thì hết.
- Bài 5 `q5` (`Big Bend Campground - Lower Crooked`): **đã soi cỡ đầy đủ, sạch** — không thấy bãi cắm trại, lều, xe, người, biển báo. Đạt.

**Clip VI còn đánh dấu (58 clip) — lọc theo mục J**

Tôi **không nghe tay** file `.m4a` (xem "Chưa kiểm"); bảng dưới lọc theo bản "máy nghe" hai seed ghi trong `content/.build/tts/review-07-vi.txt`. Đã cắt sẵn 27 clip ưu tiên ra `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/nghe-thu/` (kèm `00-danh-sach.txt`) để Duy nghe nhanh.

Từ khoá mục J **không có clip nào bị đánh dấu**: phù sa, mạch nước, vòng tuần hoàn, ngưng tụ, A-ma-dôn, An-đét, Ni-a-ga-ra, Lê-na, Bai-can. "châu thổ", "hẻm núi", "thác", "nước ngầm", "ốc đảo" chỉ xuất hiện làm **văn cảnh** trong clip bị đánh dấu vì chữ khác, bản thân chúng máy nghe đúng.

Ưu tiên sửa (lặp nhiều, hoặc là từ core / nhãn trẻ nghe):

| Chữ viết | Máy nghe | Số clip | Ví dụ |
| --- | --- | --- | --- |
| **Crây-tơ** | "sê ray tơ", "xê rây tơ", "c jaiter", "c reiter" | 5 | `04-…#/play/items/2/label`, `#/quiz/2/options/0/label`, `#/quiz/5/feedback_true` |
| **khoét** | "khuét" | 4 | `02-…#/quiz/1/sentence`, `#/quiz/4/prompt`, `#/quiz/5/statement` |
| **giếng** | "diến", "diễn" | 3 | `05-…#/vocab/4/term`, `#/vocab/4/example` |
| **sỏi cuội** | "sỏi cụi" | 3 | `05-…#/quiz/2/options/2/label` |
| **nòng nọc** | "nồng nọc" | 2 | `07-…#/learn/0/groups/0/examples/2` |
| **đọng** | "động" | 2 | `05-…#/play/messages/has_limited` |
| **cầu vồng** | "cầu vòng" | 2 | `06-…#/quiz/1/bank/0/label` |
| **con** (Con non, con suối) | "còn" | 2 | `07-…#/play/groups/2/label`, `06-…#/quiz/2/options/3/label` |
| **chuồn chuồn** (từ core bài 7) | "chuồng chuồng" | 1 | `07-…#/vocab/1/example` |
| **và** trong tiêu đề bài 4 | "vào" → "Hồ đầm **vào** vùng ngập nước" | 1 | `04-…#/title` |
| **khe nứt** | "khe nước" | 1 | `05-…#/learn/0/groups/2/examples/1` (đổi nghĩa) |
| Tên riêng đọc sai hẳn | Đray Nur → "the rainer"; Plây-cu → "pelecu"; Ê-vơ-glây → "everton lây"; Pan-ta-nan → "bán ta nang"; Bra-xin → "braa sinh"; Đa-nuýp → "đa nuyết"; Ô-xtrây-li-a → "ô ích chây ly a"; I-goa-xu → "iwa su" | 8 | bài 2, 3, 4, 7 |
| Nhẹ, có thể bỏ qua | Mê Kông → "mê công" (đúng cách đọc), Mi-xi-xi-pi → "mississippi", Cô-lô-ra-đô → "colorado", Xa-ha-ra → "sahara", Vích-to-ri-a → "victoria", "li ti" → "ly ti" | 11 | |

Một chỗ cần nghe tay: clip 55 `06-vong-tuan-hoan-cua-nuoc.json#/quiz/0/options/1/label` ("mây", nhãn **đáp án đúng** của q1 bài 6) — một seed cho bản ghi **rỗng**. Có thể chỉ vì clip quá ngắn (~0,9 s) nên máy nghe không ra, nhưng phải nghe để chắc không phải clip câm. File đã cắt: `nghe-thu/55-may.m4a`.

`tools/content-cli/tts-vi/variants.json` đã có đủ các chữ trên (bước tự kiểm đã thử seed khác), nên 58 clip này là phần **còn sót sau khi đổi seed** — cần dev xử lý ở mức khác (từ điển đọc, tách âm tiết tên riêng), không phải đổi seed nữa.

### Góp ý

1. **Credit ảnh ghép.** Ảnh `composed` trong manifest ghi `author: "Science Kids"`, `license` lấy theo ảnh gốc (ví dụ `explore_fast_still` bài 7 là CC BY 3.0), tác giả thật nằm trong `credit.parts`. CC BY đòi ghi công tác giả gốc ở chỗ người dùng thấy → nên kiểm app có đọc `parts` để hiện dòng credit không; nếu không thì là việc của `ios-dev`/`dev`, không chặn SK-068. Cùng chuyện đó với `q3_granite`, `q3_chalk` bài 2 (mượn của *Đá và đất*).
2. **Bài 7 q3 là `multi_choice` nhưng chỉ có một đáp án đúng** (`q3_pond`; `q3_pool` tide pool và `q3_sea` đều sai). Luật không cấm (`option_count.multi_choice` 2–6, `multi_choice_correct_spread` vẫn đạt), nhưng câu "chọn nhiều" mà chỉ có một ô đúng dễ làm trẻ tìm mãi ô thứ hai. PM cân nhắc đổi thành `single_choice` hoặc thêm một nơi nước ngọt nữa (suối, hồ).
3. **Ruộng, đồng trồng trọt chiếm nhiều khung ở vài ảnh** (bài 6 `q2_rainbow` ruộng khoai môn chiếm nửa dưới; bài 1 `explore_recall` Costa Rica gần hết khung là ruộng và lô trồng; bài 1 `q1_silt`/`vocab.silt` Rakaia có ruộng vuông bên trái). Không phạm luật nào, nhưng với G1/G3 ("hiện tượng tự nhiên là ý chính") thì hơi nhiều.
4. **`q4` picture_bar_chart bài 7**: cột "ao" minh hoạ bằng cận cảnh **một bông sen** (`Lotus flower`), chủ thể là hoa chứ không phải cái ao; cột "sông" và "suối" đều là cảnh rộng. Ba cột nên cùng một kiểu khung cảnh.
5. **Thêm cho mục K (dev)**: cảnh báo `image_small` phải tính cả ảnh `warmup` mượn qua `same_as` (lỗi chặn 5 lọt lưới chính vì script của designer bỏ qua chỗ này). Nên thêm cảnh báo `alt_words_en` > 10 nữa, vì `validate` hiện không đếm `alt`.
6. **TEMPLATE**: luật 7 ("không người làm chủ thể") hiện không chừa ngoại lệ cho hình ô "Cùng người lớn" (bài 2, 4 của #10 đều vẽ người lớn + bạn nhỏ làm chủ thể, đúng brief mục E). Nên ghi một câu ngoại lệ vào `content/TEMPLATE.md` để lần sau không ai báo nhầm.

### Chưa kiểm

- **Không nghe tay** `content/.build/tts/review-07-vi.m4a` (phiên này không phát được audio). Phần clip lọc theo bản ghi "máy nghe" hai seed trong `review-07-vi.txt`; 27 clip ưu tiên đã cắt ra `scratchpad/sk068-t2/nghe-thu/` để nghe.
- **Clip EN**: chưa lọc (mục J chỉ yêu cầu VI, nhưng ghi để biết).
- **Simulator**: không chạy (phiên chính đang dùng máy, luật một máy). Chưa xem ảnh trên máy thật → chưa kiểm khung cắt thật của app, chưa xem hai ô "Cùng người lớn" trên màn hình, chưa kiểm ảnh ở cỡ iPad.
- **Trang `File:` trên Commons**: chưa mở lại từng trang để đối chiếu giấy phép, tác giả; tôi đọc `credit` trong `manifest.json` (do `images fetch` ghi từ chính trang đó).
- **Ảnh mượn chủ đề khác**: đã mở lại và nhìn hết ở cỡ montage; chỉ phóng to cỡ đầy đủ những ảnh nghi ngờ. Các ảnh mượn còn lại (sao biển, cá rạn, cá voi, rùa biển, sóng bão, cồn cát, sương, băng…) chưa soi 100% ở cỡ gốc.

## Designer sửa theo tester vòng 2 (25/11)

Designer, 25/11. Sửa đủ 7 lỗi chặn và mọi mục "Nên sửa" về hình (trừ các mục ghi ở "Bỏ, vì sao"). Mọi ảnh mới đã mở trang `File:` (credit qua `commonsFileInfoUrl` + `commonsCredit` của `content-cli`, đúng hàm `images fetch` dùng), xem ở bản 1920 px (ảnh gốc nhỏ hơn thì cỡ gốc), phóng to các góc nghi ngờ, rồi xem lại bản đã xử lý trong `content/.images/`. Không sửa file chủ đề khác (luật 10): ảnh mượn có lỗi đều thành mục riêng trong file của #10. Không sửa `.md`, không chạy tts, build, simulator.

**File repo đã đổi**
- `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/*.json`: cả 7 file (mục ghi `note` "SK-068 designer sửa theo tester vòng 2 (25/11)", có câu tả ảnh thật).
- `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/`: vẽ lại `song-bat-dau-tu-dau.q4.q4_{source,streams,plain,mouth}`, `vong-tuan-hoan-cua-nuoc.q4.q4_{sea,cloud,fall,river}`, `ho-dam-va-vung-ngap-nuoc.q4.q4_{full,lower,pools}`, `nuoc-ngam.q4.q4_{rain,soak,deep,spring}`, `song-boi-dat.q4.q4_{settling,clear}` + `vocab.settle`; mới `song-boi-dat.w2.jpg`, `nuoc-ngam.vocab.spring.jpg`.
- `content/images/composed/song-ho-va-vong-tuan-hoan-nuoc/`: mới `ho-dam-va-vung-ngap-nuoc.tray.tray_bien_ho.jpg`, `thac-nuoc-va-hem-nui.q3.q3_basalt.jpg`; ghép lại `sinh-vat-o-song-va-ho.learn.explore.explore_fast_still.jpg`.
- `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/`: `scenes.mjs` (thêm `riverPath`, `redSoilField`; tuỳ chọn `sky` của `cycleScene`; trời một màu ở `wetlandScene`; giọt q4 bài 5 to hơn; lọ bùn tương phản hơn), `render.mjs` (job mới, `docZoom`), `compose.mjs` (mới, dựng ba hình ghép), `svg/` (xuất lại).

Chạy lại: `node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/render.mjs --repo`, `node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/compose.mjs`.

**Kiểm đã chạy**
- `images fetch content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc`: 7 file, 123 ảnh, **0 lỗi, 0 dòng "Ảnh lệch khung"**, 0 hình chờ ghép.
- `validate content`: **0 lỗi** (152 cảnh báo sẵn có, không cảnh báo mới ở #10).
- Grep `svg/`: 0 `stroke`, `linearGradient`, `<text`, `marker`.
- Đếm chỗ dùng theo `source_url` (đi theo `same_as`): 0 ảnh quá ba chỗ một bài. Ảnh mới ba chỗ: thác I-goa-xu bài 2 (ô Học, kệ, q1), hồ Lower Twin bài 4 (ô Học, hình câu q1 bị ẩn, hình câu q6), đàn sếu bài 4 (ô Học, q1, từ migrate). Không ảnh nào hiện hai lần trong một lượt quiz: bài 5 q1 (Niagara Springs) khác q2 (Lost Maples); bài 1 và bài 6 dùng chung ảnh mưa Yellowstone nhưng khác bài.
- Cạnh dài sau xử lý: mọi ảnh mới ≥ 600 px (nhỏ nhất: `vocab.river_mouth` 614×460, `q3_hail` 546×683, hồ Lower Twin 623×623); `w2` bài 3 nay 1024×768.

**1. Lỗi chặn**

| # | Chỗ | Đã làm |
| --- | --- | --- |
| 1 | bài 5 `q3.q3_clay` | Ảnh mới đất sét xám mịn nứt mảng (BLM Nevada, PD). Không rác, cọc, vết bánh xe. |
| 2 | bài 2 `explore_waterfall`, `tray_iguazu`, `q1_falls` | Ảnh I-goa-xu khác (Martin St-Amant, CC BY 3.0, phía Ác-hen-ti-na). Đã soi bản 1920 px và phóng to vành thác, bãi sỏi: không cầu, sàn ngắm, nhà, cầu thang, người. `q1_falls` mục riêng cắt 5:2. |
| 3 | bài 4 `tray_bien_ho`, `q3_bien_ho` | Giữ ảnh maar (nhãn "small muddy lake" vẫn đúng), làm **hình ghép**: xoá hai bóng người tí hon trên vành (bên phải rõ, bên trái nghi; tô màu trời trắng đục ngay cạnh), cắt vuông bỏ viền phim và dấu ngày. Không đổi gì khác trong ảnh. |
| 4 | `q1.q1_peaks` bài 4, bài 6 | Ảnh mới Denali (NPS, PD): núi phủ tuyết, băng dưới trời xanh trong; cắt 5:2 bỏ đám mây nhỏ (bài 6 có lựa chọn "mây"). 1024×410. |
| 5 | bài 3 `w2` | Mục riêng, **giấy cắt** 4:3: ruộng đất đỏ vừa cày, xa là núi lửa cũ thấp tròn phủ cỏ. Không có ảnh đất đỏ ba-dan hợp lệ đủ lớn và sạch (Terra roxa chỉ có dải ruộng 228 px dưới dây điện; ảnh khác có rào, cột điện, đường sỏi, mảnh lạ, hoặc là đất đỏ do đá cát như Đảo Hoàng tử Ê-đu-a). Câu `true_false` một hình nên không trộn kiểu. **PM ghi:** mục gốc `be-mat-trai-dat/nui-lua tray_red_soil` (cắt 499×228) còn được *Đá và đất* dùng ở `explore_red`, `w3_red`, `tray_red_soil`, `reward.red_soil_card`. |
| 6 | chuỗi `order_sequence` bài 6, bài 4 | Mọi thẻ cùng màu trời `RV.sky`; thời tiết chỉ đọc qua mây mưa, Mặt Trời, mặt nước. Bài 6 thêm tuỳ chọn `sky` cho bốn thẻ (ô Học `explore_evaporate` giữ trời nắng vì không nằm trong chuỗi). |
| 7 | bài 5 `q3.q3_granite` | Ảnh mới mặt đá hoa cương hồng có hõm đọng nước mưa, nhìn gần (Larry D. Moore, CC BY 4.0, Enchanted Rock). Không búa, không trời. |

**2. Nên sửa đã làm**
- Cave Spring bỏ khỏi cả 6 chỗ. Bài 1 `tray_spring` (+ `q3_spring`): Niagara Springs, nước ngầm tuôn ra giữa sườn dốc phủ rêu, phía trên không có sông, thác (đúng luật 9: nước tự ra, không ống, máng). Bài 5 `tray_seep` (+ `q2_groundwater`): Lost Maples, nước rỉ dưới gờ đá vào vũng. `vocab.spring` bài 1, bài 5: giấy cắt mới phóng to chân đồi của lát cắt nước ngầm (lớp cát ngấm nước gặp sườn dốc, nước chảy ra thành suối).
- Bài 5 `q1_spring`: Niagara Springs cắt 5:2 (ảnh chụp như hai lựa chọn kia; không dùng giấy cắt để khỏi trộn kiểu). Blautopf chỉ còn ở ô Học `explore_spring` và kệ `tray_spring_pool`.
- Bài 5 `vocab.oasis` → `same_as reward.oasis_card` (hồ Gaberoun).
- Bài 6 `q3_hail`, `vocab.hail`: mục riêng, cắt sát góc dưới ảnh mưa đá (546×683 và 910×683 là sát nhất còn ≥ 600 px).
- Bài 7 `vocab.dragonfly` → cùng ảnh chuồn chuồn đậu cành của `q6`; `tray_nymph` cắt vuông sát con vật (640×640).
- Mưa (bài 1 `q3_rain`, bài 6 `q6`): ảnh mới dông trên hồ Yellowstone (NPS, PD), màn mưa rõ, không hàng rào, dây điện, cột điện; bài 6 thành mục riêng khung 4:3.
- Bài 5 q3: bốn lựa chọn cùng kiểu cận cảnh mặt đất, mặt đá (cát mới, sét mới, cuội giữ, đá hoa cương mới). Bài 2 q3: ba-dan thành hình ghép tách nền trắng ngà #F7F6F4 có bóng mềm như granite, chalk.
- Bài 1 `q4_*`: vẽ lại bốn thẻ **cùng một phong cảnh** (cùng trời, núi tuyết, sườn rừng, đồng bằng, biển); chỉ khác nước đã đi tới đâu: suối mảnh dưới bãi tuyết → hai suối gặp nhau → sông uốn qua đồng bằng → sông ra biển, nước loang ra. Nước một màu gỉ đồng ở mọi thẻ (bỏ sông nâu). `alt` hiện có vẫn khớp.
- Bài 5 `q4_*`: nhóm giọt to gần gấp đôi (bán kính 13 → 21), quầng sáng đậm hơn, giãn ra; thẻ mạch nước dịch vào để không chạm mép.
- Bài 3 `q4_settling`: nửa trên vẫn đục nâu nhạt và còn hạt bùn đang chìm, nửa dưới nâu đặc; `q4_clear`: nước trong ngả xanh, đáy hai lớp rõ (cát vàng, bùn sẫm).
- Luật 1: thay Egrets (bài 4 ô Học, 3 chỗ) bằng đàn sếu Sherburne (5760 px); Lake in Glacial Valley (ô Học, 3 chỗ) bằng hồ Lower Twin (5025 px); Sandy soil surface (ô Học bài 5) bằng mặt đất cát (2560 px); Water lily pads (bài 4 q2 + từ pond, bài 7 q3_pond + hình ghép ô Học) bằng ao Crosagny (4864 px); `tray_falls` bài 4 (StockSnap 960w) bằng thác nhỏ gần Virginia Falls (6007 px).
- Bài 1 `vocab.river_mouth`: mục riêng, cùng ảnh cửa sông Elwha, cắt bỏ dải trên (xóm nhà, ruộng, cột ăng-ten). Nguồn chỉ 1280×854 nên `images fetch` lấy bản 960 px; cắt còn 614×460 (sát ngưỡng).
- Bài 7 `q4_bar_pond`: ao rộng Friends Pond (cảnh rộng như cột "suối", "sông"), cắt bỏ mép trái có mái nhà xa.

**3. Bảng ảnh mới và câu tả ảnh thật (luật 12)**: content-editor sửa `alt` (và brief: tên file, "Dùng lại…") theo cột cuối. Cỡ = nguồn → sau xử lý.

| Bài | Chỗ | Ảnh (Commons) | Giấy phép · tác giả | Cỡ | Câu tả ảnh thật (EN · VI) |
| --- | --- | --- | --- | --- | --- |
| 1 | `tray.tray_spring`, `q3.q3_spring` (same_as) | `NiagaraSpringsIdaho.jpg` | CC0 · Samoht27 | 4000×2250 → 720×720 | Spring water gushing out of a mossy hillside · Nước mạch tuôn ra từ sườn đồi phủ rêu |
| 1 | `q3.q3_rain` | `Thunderstorm over Yellowstone Lake, Mt (686aaa1f-…).jpg` | PD · NPS/Jim Peaco | 2000×1333 → 683×853 | Heavy rain falling from dark clouds over a lake · Mưa nặng hạt rơi từ mây đen xuống mặt hồ |
| 1 | `vocab.river_mouth` | `Elwha river mouth … (17325108891).jpg` (cắt lại) | PD · Olympic National Park | 1280×854 → 614×460 | A river flowing out into the misty sea · Dòng sông chảy ra biển có sương mờ |
| 1 | `vocab.spring` | same_as bài 5 `vocab.spring` (giấy cắt) | Science Kids | 1024×768 | A cut-away hill, with water flowing out at its foot · Sườn đồi cắt ngang, nước chảy ra ở chân đồi |
| 2 | `explore_waterfall`, `tray_iguazu` (same_as) | `Iguazu Décembre 2007 - Panorama 4.jpg` | CC BY 3.0 · Martin St-Amant (S23678) | 2716×1971 → 929×929 | Many waterfalls pour over cliffs into a forest river · Nhiều dòng thác đổ qua vách đá xuống sông giữa rừng |
| 2 | `q1.q1_falls` | cùng ảnh, cắt 5:2 | như trên | → 1024×410 | Many waterfalls pouring over cliffs in a forest · Nhiều dòng thác đổ qua vách đá giữa rừng (giữ `alt` hiện có) |
| 2 | `q3.q3_basalt` | hình ghép từ `Vesicular basalt (Quaternary; Snake River Plain, Idaho, USA) 1.jpg` | CC BY 2.0 · James St. John | 2481×1608 → 1024×768 | A dark grey rock with round holes · Hòn đá xám sẫm có nhiều lỗ tròn |
| 3 | `w2` | giấy cắt mới | Science Kids | 1024×768 | A red ploughed field below a low, round hill · Ruộng đất đỏ vừa cày dưới một ngọn đồi tròn thấp |
| 4 | `explore_recall`, hình câu `q1`, `q6` | `Lower Twin Lake.jpg` | PD · Lake Clark National Park & Preserve | 5025×3350 → 623×623 | A long lake in a valley between mountains · Hồ dài nằm trong thung lũng giữa núi |
| 4 | `explore_birds`, `vocab.migrate` | `Sandhill cranes in a shallow wetland at Sherburne National Wildlife Refuge (38413763761).jpg` | CC BY 2.0 · USFWS Midwest Region | 5760×3840 → 853×853 | A big flock of cranes resting in a shallow wetland · Đàn sếu lớn nghỉ chân trong vùng ngập nước nông |
| 4 | `q1.q1_wetland` | cùng ảnh, cắt 5:2 | như trên | → 1024×410 | Many cranes standing in shallow wetland water · Rất nhiều sếu đứng trong nước nông của vùng ngập nước |
| 4, 6 | `q1.q1_peaks` | `Denali National Park and Preserve AK2006-0377.jpg` | PD · NPS Digital Image Archives | 3072×2048 → 1024×410 | Snowy, icy mountain peaks above a green forest · Đỉnh núi phủ tuyết, băng trên rừng cây xanh |
| 4 | `q2`, `vocab.pond` | `Nénuphars & roseaux @ Étang de Crosagny @ Albens (50866215626).jpg` | CC BY 2.0 · Guilhem Vellut | 4864×3648 → 1024×768 | A pond covered in water lily leaves, with reeds · Ao phủ đầy lá súng, có lau sậy quanh bờ |
| 4 | `tray.tray_falls` | `Small Waterfall near Virginia Falls (54005567295).jpg` | PD · GlacierNPS | 6007×4005 → 853×853 | A waterfall pouring over rock steps into a pool · Thác nước đổ qua những bậc đá xuống vũng nước |
| 4 | `tray_bien_ho`, `q3_bien_ho` | hình ghép từ `West Ukinrek Maar 1995.jpg` (xoá người) | PD · McGimsey, Game (USGS/AVO) | 3072×2048 → 1024×1024 | A small muddy lake inside a bare, steep crater · Hồ nhỏ nước đục trong lòng hố trơ trụi, vách dốc (`alt` hiện có vẫn dùng được) |
| 5 | `explore_recall`, `q3.q3_sand` | `Sand and weeds for use as texture.jpg` | PD · Titus Tscharntke | 2560×1920 → 960×960, 768×960 | Sandy ground with big grains and tiny green plants · Mặt đất cát hạt to, có vài cây non nhỏ |
| 5 | `q3.q3_clay` | ~~`Mud Cracks Close Up (54458825631).jpg`~~ → `Natural Texture in Mud (f4420e90-b757-4b6a-afdb-71398a608c3f).jpg` (lượt hai, xem dưới) | PD · Andrew Cattoir (Lake Mead NRA) | 3648×5472 → 820×1024 | Smooth, wet, shiny clay mud seen up close · Bùn đất sét ướt, mịn, bóng nhìn gần (đã sửa trong `.md`) |
| 5 | `q3.q3_granite` | `Vernal Pools Enchanted Rock SNA Texas 2023.jpg` | CC BY 4.0 · Larry D. Moore | 2999×2000 → 649×811 | Rainwater lying in hollows on pink granite rock · Nước mưa đọng trong các hõm trên mặt đá hoa cương hồng |
| 5 | `q1.q1_spring` | `NiagaraSpringsIdaho.jpg`, cắt 5:2 | CC0 · Samoht27 | → 1024×410 | Spring water gushing out of a mossy hillside · Nước mạch tuôn ra từ sườn đồi phủ rêu. **`alt` lựa chọn không lộ đáp án:** đề xuất "Water pouring out of a mossy hillside" · "Nước tuôn ra từ sườn đồi phủ rêu" |
| 5 | `tray.tray_seep`, `q2.q2_groundwater` (same_as) | `Lost Maples Spring 2022.jpg` | CC BY 4.0 · Larry D. Moore | 3556×2000 → 720×720 | Spring water trickling from under a rock into a pool · Nước mạch rỉ ra dưới tảng đá, chảy vào vũng nước |
| 5 | `vocab.spring` | giấy cắt mới | Science Kids | 1024×768 | A cut-away hill, with water flowing out at its foot · Sườn đồi cắt ngang, nước chảy ra ở chân đồi |
| 5 | `vocab.oasis` | same_as `reward.oasis_card` (`Lake Gaberoun`) | CC BY 2.0 · David Stanley | 1024×768 | A desert lake with palm trees and a dune behind · Hồ giữa sa mạc có cây cọ, đồi cát cao phía sau (`alt` của thẻ thưởng) |
| 6 | `q6` | ảnh mưa Yellowstone, mục riêng 4:3 | PD · NPS/Jim Peaco | → 1024×768 | Heavy rain falling from dark clouds over a lake · Mưa nặng hạt rơi từ mây đen xuống mặt hồ |
| 6 | `q3.q3_hail`, `vocab.hail` | `A field of hailstones.jpg` (mục riêng, cắt sát) | PD · Nerdybeng | 1920×2560 → 546×683, 910×683 | Round white hailstones lying on green grass · Những viên mưa đá tròn trắng nằm trên cỏ xanh |
| 7 | `vocab.dragonfly` | same_as `tray_dragonfly` của *Trái Đất rất lâu về trước* (như `q6`) | CC0 · Jeevan Jose | 1024×768 | dùng `alt` của `q6` |
| 7 | `tray.tray_nymph` (+ hình câu q3) | cùng ảnh, cắt sát | CC BY 2.0 · Katja Schulz | → 640×640 | giữ: A young dragonfly underwater on a muddy stone · Ấu trùng chuồn chuồn dưới nước trên hòn đá bùn |
| 7 | `q3.q3_pond` | ao Crosagny, cắt 5:2 | CC BY 2.0 · Guilhem Vellut | → 1024×410 | A pond covered in water lily leaves, with reeds · Ao phủ đầy lá súng, có lau sậy quanh bờ |
| 7 | `q4.q4_bar_pond` | `Friends Pond (10997925726).jpg` | CC BY 2.0 · USFWS Mountain-Prairie | 1600×1200 → 1024×834 | A still pond with reeds and trees reflected · Ao nước lặng có lau sậy, bóng cây in trên mặt nước |
| 7 | `explore_fast_still` | ghép lại: suối `q5` trên, ao Crosagny dưới | CC BY 3.0 (nghiêm nhất) | 869×1024 | A rushing stream above a still pond with lily leaves · Suối chảy xiết ở trên, ao lặng phủ lá súng ở dưới |

- **Lượt hai (25/11, theo content-editor):** bài 5 `q3_clay` đổi từ đất sét khô nứt mảng sang **mặt bùn sét ướt, mịn, bóng, không nứt**, nhìn gần (`Natural Texture in Mud`, Andrew Cattoir / Lake Mead NRA, PD, 3648×5472 → 820×1024, cắt 4:5 bỏ góc nền tối). Lý do: vết nứt rộng dễ làm bé hiểu "khe rộng = thấm nhanh", và `w2` cũng là đất nứt. Bốn lựa chọn q3 vẫn cùng kiểu cận cảnh mặt đất, mặt đá. Designer sửa luôn `alt` `q3_clay` trong `05-nuoc-ngam.md` ("Smooth, wet, shiny clay mud seen up close" · "Bùn đất sét ướt, mịn, bóng nhìn gần") và xoá dòng `[CẦN KIỂM]` về vết nứt; `w2` giữ. Còn lại cho content-editor: `image.brief` của `q3_clay` vẫn tả ảnh nứt cũ, cần viết lại theo ảnh mới; đề xuất 7 ở mục 4 không còn cần. `images fetch` 0 lỗi, 0 lệch khung; `validate` 0 lỗi.

**4. Đề xuất cho content-editor (chữ trẻ nghe, brief; tôi không sửa `.md`)**
1. Bài 1 nhãn kệ `tray_spring` "Spring under a rock" · "Mạch nước dưới mái đá" và nhãn `q3_spring` "spring under a rock" · "mạch nước dưới mái đá" không còn khớp ảnh (nay là mạch nước trên sườn đồi). Đề xuất "Hillside spring" · "Mạch nước sườn đồi" (kệ) và "spring on a hillside" · "mạch nước trên sườn đồi" (q3). Đổi nhãn thì chạy lại TTS hai chỗ. Xem lại câu ví dụ từ `spring` bài 1, bài 5 nếu có nhắc "mái đá".
2. Bài 5 ghi chú câu q3 nói "Hai lựa chọn sai đều có nước đọng trên mặt (đất sét, đá liền khối)": ảnh sét mới không có nước đọng (ảnh đất sét có nước đọng hợp lệ đều là đường, ruộng có vết bánh xe, nhà, máy). Sửa ghi chú; câu chữ trẻ nghe không phải đổi.
3. Bài 4 brief `explore_birds`, `q1_wetland`, `vocab.migrate` đổi "đàn cò trắng" thành "đàn sếu" (khớp ví dụ ba "sếu đầu đỏ ghé Tràm Chim"). Không còn ảnh cò; con cò chỉ còn ở hình giấy cắt q4.
4. Brief chuyển kiểu: bài 3 `w2` → `[hình vẽ]` giấy cắt; bài 1, bài 5 `vocab.spring` → `[hình vẽ]` giấy cắt (bài 1 "Dùng lại hình `vocab.spring` ở bài `…/nuoc-ngam`"); bài 2 `q3_basalt` → hình ghép tách nền; bài 4 `tray_bien_ho` → hình ghép đã xoá người.
5. Brief "Dùng lại…" đổi theo file chọn ảnh: bài 5 `tray_seep`, `q2_groundwater` không còn dùng lại `tray_spring` bài 1; bài 5 `q1_spring` không còn dùng lại `explore_spring`; bài 5 `vocab.oasis` dùng lại `oasis_card`; bài 5 `explore_recall`, `q3_sand` không còn dùng lại `sandy_soil`; bài 6 `q6` thành ảnh riêng (cùng ảnh mưa bài 1 nhưng khung 4:3); bài 4 `tray_falls` không còn dùng lại `tray_waterfall` của *Đại dương*; bài 7 `vocab.dragonfly` dùng lại hình `q6`.
6. `_topic.md`: bảng "Hình dùng chung" (bỏ Cave Spring, thêm Niagara Springs bài 1 + bài 5, mưa Yellowstone bài 1 + bài 6, ao Crosagny bài 4 + bài 7, Denali bài 4 + bài 6, giấy cắt `vocab.spring` bài 1 + bài 5) và danh sách giấy cắt (thêm bài 3 `w2`, `vocab.spring`).
7. Bài 5: câu `w2` (đất khô nứt nẻ, ảnh của #9) và lựa chọn `q3_clay` (đất sét nứt mảng) nay là hai ảnh khác nhau cùng có vết nứt. Không phạm luật 11 (hai ảnh khác nhau); đúng khoa học (đất sét co lại nứt khi khô). Biên tập xem có muốn đổi ảnh `w2` không.

**5. Bỏ, vì sao**
- Tìm bản lớn hơn cho `Kenai Glacier and Glacial Lake` (kệ, 1 chỗ), `Group of Waterfowl…` (thẻ thưởng), `Lake Gaberoun` (thẻ thưởng + nay thêm `vocab.oasis`, 2 chỗ): tester ghi "không phạm cứng"; cả ba ≤ 2 chỗ, không ở ô Học. Không làm vòng này.
- `alt` 11 từ (`explore_hollow`, `tray_crater`, `q3_crater`) và góp ý ruộng trong vài khung (`q2_rainbow`, Costa Rica, Rakaia): việc của content-editor hoặc không nằm trong danh sách sửa.
- Mưa đá: không cắt sát hơn được, vì `images fetch` lấy bản 1280 px của nguồn; 546×683 là khung 4:5 nhỏ nhất còn ≥ 600 px.

**6. Chưa chắc, tester xem**
- Bài 5 `tray_seep`, `q2_groundwater` (Lost Maples): dòng nước rỉ ra mảnh; ở ô 101 px thấy rõ vũng nước và gờ đá, dòng rỉ nhỏ. Nếu vẫn khó đọc thì đổi sang một khung khác của Niagara Springs (nhưng phải khác ảnh `q1_spring` của cùng bài).
- Bài 4 maar: bóng nhỏ bên trái vành (x ≈ 0,2 ảnh gốc) có thể chỉ là tảng đá; đã xoá cả hai cho chắc.
- Bài 1 thẻ q4: thứ tự đọc ra từ chỗ nước đã tới (dài dần), không cần mũi tên; nhờ tester xem ở cỡ thẻ thật.
- Chưa xem trên máy (không chạy simulator).

**7. Cho PM (ảnh mượn có lỗi, gốc ở chủ đề khác; không sửa ở đó)**
- `be-mat-trai-dat/nui-lua` `tray_red_soil` (Terra roxa, cắt 499×228): dưới 600 px, vẫn được *Đá và đất* (`cac-loai-dat-o-viet-nam`) dùng ở 4 chỗ.
- `da-va-dat/da-bi-bao-mon-theo-thoi-gian` `q4` (Elwha): khung gốc còn xóm nhà, ruộng, cột ăng-ten ở dải trên.
- `dai-duong/song-va-thuy-trieu` `tray_waterfall` (StockSnap 960w): cắt vuông 639 px.
- `thoi-tiet-va-thien-tai/giong-sam-va-set` `explore_ice` (mưa đá): ở cỡ thẻ trông như hoa trắng trên cỏ.
- `da-va-dat/cac-loai-dat-o-viet-nam` `sandy_soil` (800×460).

### Content-editor sửa theo tester vòng 2 (25/11)

Content-editor, 25/11. Chỉ sửa `content/` (7 file bài, `_topic.md`, `TEMPLATE.md`). **Chưa chạy `validate`** và không cần `ids`: phiên này không có công cụ chạy lệnh; không thêm khối, câu, lựa chọn nào (không có id mới). Phiên chính chạy `node tools/content-cli/src/cli.ts validate content` trước khi build. Không chạy tts, build, simulator; không commit.

**1. `alt` (EN · VI) theo bảng designer mục 3, mọi chỗ, kể cả chỗ "Dùng lại".** Mọi `alt` EN ≤ 10 từ (đếm cả từ có gạch nối là hai). Brief ghi ảnh mới, giấy phép, lý do thay; kiểu hình đổi theo đề xuất 4 (bài 3 `w2`, bài 1 + 5 `vocab.spring` → `[hình vẽ]`; bài 2 `q3_basalt`, bài 4 `tray_bien_ho` → `[ảnh ghép]`, có "Từ khoá tìm ảnh (EN)"); "Dùng lại…" đổi theo đề xuất 5.
- Bài 1: `tray_spring`, `q3_spring`; `q3_rain`; `vocab.river_mouth`; `vocab.spring` (`[hình vẽ] Dùng lại hình vocab.spring ở bài …/nuoc-ngam`); brief `q4_mouth` (nước gỉ đồng, không còn sông nâu).
- Bài 2: `explore_waterfall`, `tray_iguazu` ("Many waterfalls pour over cliffs into a forest river"); `q1_falls` giữ `alt` cũ, brief ghi mục riêng 5:2; `q3_basalt`.
- Bài 3: `w2`; brief `q4_settling`, `q4_clear` theo bản vẽ lại.
- Bài 4: `explore_recall` + hình câu q1, q6; `explore_birds`, `vocab.migrate`; `q1_wetland` ("Many cranes standing in shallow wetland water"); `q1_peaks`; `q2`, `vocab.pond`; `tray_falls`; brief `tray_bien_ho` (giữ `alt` cũ, designer ghi vẫn dùng được, không nói "crater" để `q3_bien_ho` khỏi lộ đáp án).
- Bài 5: `explore_recall`, `q3_sand`; `q3_clay`; `q3_granite`; `q1_spring` = "Water pouring out of a mossy hillside" · "Nước tuôn ra từ sườn đồi phủ rêu" (không "spring", "underground"); `tray_seep`, `q2_groundwater` (Lost Maples, brief `[ảnh]` riêng, `q2_groundwater` "Dùng lại hình `tray_seep`"); `vocab.spring`; `vocab.oasis` = `alt` của `oasis_card`.
- Bài 6: `q1_peaks` (Denali); `q3_hail`, `vocab.hail`; `q6` (mưa Yellowstone). `tray_hail` giữ khung cũ và `alt` cũ (designer không đổi).
- Bài 7: `q3_pond`; `q4_bar_pond` (Friends Pond); `explore_fast_still`; `vocab.dragonfly` = `alt` của `q6` ("A dragonfly" · "Con chuồn chuồn"); brief `tray_nymph` (cắt vuông sát).
- `vocab.spring` (bài 1, 5) rút từ câu designer: "A cut-away hill with water flowing from its foot" (mười từ khi "cut-away" tính hai).

**2. Nhãn bài 1** (đề xuất 1): `tray_spring` "Hillside spring" · "Mạch nước sườn đồi"; `q3_spring` "spring on a hillside" · "mạch nước trên sườn đồi". Ghi chú dev (ví dụ màn Chơi) đổi theo.

**3. `alt` 11 từ** (tester "Khác"): `explore_hollow`, `tray_crater`, `q3_crater` bài 4 → "A deep blue lake inside a round, rocky rim" · "Hồ xanh thẫm nằm trong vành đá tròn" (chín từ; bỏ "with an island", không nói "volcano").

**4. Bài 7 q3: giữ `multi_choice` một đáp án đúng** (không theo cả hai nhánh của phiên chính). Lý do: luật "ít nhất ba format" và DOK đều đạt nếu đổi, nhưng còn luật `multi_choice_correct_spread` (mức **lỗi** từ 15/11, SK-047): chủ đề có sáu câu `multi_choice` (ba đúng ×2: bài 1, 6; hai đúng ×3: bài 3, 4, 5; một đúng ×1: bài 7).
- Đổi sang `single_choice` → còn năm câu, hai đúng ×3 > giới hạn `max(1, floor(0.5 × 5)) = 2` → `validate` lỗi.
- Thêm một lựa chọn nước ngọt đúng → hai đúng ×4 > giới hạn 3 → `validate` lỗi.
- TEMPLATE mục Quiz còn ghi chủ đề nên có câu một đáp án đúng, giữ `instruction` "Pick all the right answers." cả khi chỉ một (ticket này mục Ghi chú content-editor ý 8 đặt câu này đúng vì vậy).
- Muốn đổi thì phải đổi kèm một câu hai đáp án (bài 3, 4 hay 5) sang một hay ba đáp án: **PM quyết**. Đã ghi ở bài 7 (dòng `>` câu q3) và `_topic.md` (bảng `multi_choice`).

**5. Brief, `_topic.md`, chữ nhắc ảnh cũ**
- Bài 4: "đàn cò trắng" → "đàn sếu" ở brief, `alt` ô Học, `q1_wetland`, từ `migrate`, thẻ `wetland_birds_card` ("khác đàn sếu đứng nghỉ"); ghi chú câu q6 bỏ "hình là hồ Ba Bể". Con cò chỉ còn ở giấy cắt câu q4 (đúng hình). Ghi chú hoạ sĩ: danh sách ảnh mượn, bảng số chỗ dùng.
- Bài 5 câu q3: bỏ "hai lựa chọn sai đều có nước đọng"; ghi lại bốn ảnh cùng kiểu cận cảnh mặt đất, mặt đá. Bảng số chỗ dùng, danh sách giấy cắt, ảnh mượn, ghi chú kệ (ba ảnh mới).
- Bài 6: chuỗi q4 "cùng màu nền trời" (brief `q4_sea`, `q4_fall` bỏ "trời nắng vàng nhạt", "trời xám xanh"); bảng số chỗ dùng, ảnh mượn.
- Bài 1, 2, 3, 7: ghi chú hoạ sĩ, bảng số chỗ dùng, ảnh mượn không còn dùng.
- `_topic.md`: bảng "Hình dùng chung" (Niagara Springs bài 1 → bài 5 `q1_spring`; mưa Yellowstone bài 1 → bài 6; Denali bài 4 → bài 6; ao Crosagny bài 4 → bài 7; giấy cắt `vocab.spring` bài 5 → bài 1; bỏ Cave Spring); danh sách giấy cắt (thêm bài 3 `w2`, bài 5 `vocab.spring`; chuỗi q4 bài 1, 4, 6 theo bản vẽ lại); quy ước kiểu hình (bài 2 q3, bài 3 w2); bảng `multi_choice` (mục 4).
- Chữ bé nghe có nhắc ảnh cũ (kiểm cả feedback, câu Học, ví dụ từ vựng): chỉ ba chỗ phải đổi, ghi ở "Chữ có tiếng" dưới đây. Câu ví dụ bài 7 từ `dragonfly` ("zips over the pond") không tả ảnh lột xác nên giữ.

**6. `content/TEMPLATE.md`** (góp ý 6): luật ảnh 9 (= SK-068 mục E luật 7, "không người làm chủ thể") thêm câu ngoại lệ: hình giấy cắt ô "Cùng người lớn" được vẽ một người lớn và một bạn nhỏ làm chủ thể theo brief (từ phía sau, không nét mặt, trên lối đi xa mép nước, không lội, bơi, trèo); ảnh chụp ở bài có ô này vẫn không có người tí hon giữa cảnh.

**7. Bài 5 `w2` (đất khô nứt, ảnh #9) và `q3_clay` (đất sét nứt mảng): có gây nhầm.**
- Câu w2 dạy "đất khô có khe nhỏ đầy không khí" bằng ảnh đất nứt; câu q3 hỏi "nơi nào cho nước thấm nhanh", lựa chọn sai `q3_clay` cũng là mặt đất nứt, vết nứt rộng. Bé dễ nối "vết nứt = khe rộng = thấm nhanh" và chọn đất sét. `hint` cũ ("Look for big grains with wide gaps between them") còn đẩy thêm về phía đó.
- Đã làm trong `content/`: đổi `hint` câu q3 sang cỡ hạt (mục "Chữ có tiếng"); thêm dòng `[CẦN KIỂM]` ở `q3_clay`: đất sét khô nứt lúc đầu hút nước nhanh qua vết nứt rồi mới nở ra và thấm chậm, nên ảnh nứt rộng không phải ảnh tốt nhất cho ý "đất sét thấm chậm".
- **Đề xuất cho designer (không tự đổi ảnh):** (a) ưu tiên: đổi ảnh `w2` sang mặt đất khô tơi, hạt vụn, không nứt mảng, mục riêng trong `nuoc-ngam.json` (luật 10, không sửa `nuoc-doi-dang`); `alt` gợi ý "Dry, crumbly soil seen up close" · "Đất khô tơi xốp nhìn gần". (b) Nếu tìm được: `q3_clay` dùng mặt đất sét ướt, mịn, dính, không nứt, không đường, cọc, vết bánh xe. Làm (a) là đủ để hai câu không chung hình ảnh nứt; (b) để ảnh sét đúng ý hơn. Biên tập sửa `alt` khi designer giao.

**Chữ có tiếng (chạy lại TTS EN và VI)**
- Bài 1 `01-song-bat-dau-tu-dau`: nhãn `tray_spring` "Hillside spring" · "Mạch nước sườn đồi"; nhãn `q3_spring` "spring on a hillside" · "mạch nước trên sườn đồi"; ví dụ từ `spring` "At a spring, water comes out of the ground." · "Ở mạch nước, nước từ trong lòng đất chảy ra."
- Bài 5 `05-nuoc-ngam`: `hint` câu q3 "Look at the grains. Are they big or tiny?" · "Em nhìn xem các hạt to hay rất nhỏ nhé."; ví dụ từ `spring` "At a spring, groundwater flows out of the hillside." · "Ở mạch nước, nước ngầm chảy ra từ sườn đồi."
- `alt` không có audio (đã xem `content/.build/tts/…/05-nuoc-ngam.json`: `image.alt` không có `audio`), nên các `alt` đổi không cần TTS. Nghe thử VI "sườn đồi", "mạch nước".

**Còn chưa chắc**
- Chưa chạy `validate`: chỗ dễ vướng nhất là brief mới `[ảnh ghép]` (bài 2 `q3_basalt`, bài 4 `tray_bien_ho`, đều có "Từ khoá tìm ảnh (EN)") và `[hình vẽ] Dùng lại hình \`vocab.spring\` ở bài \`song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam\`` (bài 1), `Dùng lại hình \`oasis_card\`` (bài 5), `Dùng lại hình \`tray_seep\`` (bài 5). Đã đọc `tools/content-cli/src/images/slots.ts` và `validate/age-rules.ts`: các dạng này hợp `checkBriefs`.
- Bài 4 `q1_wetland`, bài 5 `q1_spring`: `alt` lựa chọn không gọi tên đáp án, nhưng nhãn lựa chọn ("wetland", "spring") hiện trên thẻ như trước.

## Phiên chính: đóng gói, test, chạy thử (25/11)

*(phiên chính, 25/11/2026; một máy iPhone 16 `3E0435D8…`, có hẹn giờ tự dừng)*

**Đóng gói**
- Lượt 1 (01:29): `tts` → `images fetch` → `build` → `check-pack` OK, 0 lỗi ảnh. 805 clip VI tự kiểm, 58 clip máy còn đánh dấu.
- Lượt 2 (03:26, sau khi designer và content-editor sửa theo tester vòng 2): `validate` 0 lỗi, 131 `lesson_id`; `check-pack` OK, 2502 ảnh kiểm, 0 lỗi. Gói có ảnh mới, ví dụ `q3_clay` (Andrew Cattoir, PD, 820×1024) và nhãn "Hillside spring".
- Phiên chính sửa `image.brief` của `q3_clay` bài 5 theo ảnh bùn sét ướt mới (designer ghi lại việc này).
- Các dòng "Ảnh lệch khung" ở bước build đều thuộc chủ đề cũ (`noi-song-tren-trai-dat` 25, `da-va-dat`, `ho-hap`, `khung-long`, `chuoi-thuc-an`), không có ở #10.

**Test iOS** (sau khi ios-dev sửa test đếm và thêm khoá `rivers_lakes`; chạy trên gói lượt 1)
- Unit **445/445 đạt** (40 phút hẹn giờ, chạy hết 1 phút 43 giây). Có các test đọc gói: `PlayTrayPackTests` 131 khay, `WordFitLayoutTests` 136 kho từ, `OnboardingTests.packLessonsTakeTheirSlots` `[5,5,4,4,5,14,8,8,7,7]` và 67 bài chơi được, `SyllabusTests` #10.
- UI `testSK062RunThrough` **1/1 đạt** (5 phút 22 giây).
- Gói lượt 2 chỉ đổi ảnh, chữ, nhãn, không đổi số bài, khay, kho từ. Vì vậy không chạy lại test, theo luật "chạy một lần".

**Chạy thử một lần trên iPhone 16** (build lại app với gói lượt 2)
- Bản đồ:
  - #10 "Sông, hồ và vòng tuần hoàn nước · Level 4 · 0/7 lessons" nằm cuối chặng 2;
  - "Coming soon" bắt đầu từ #11 "Cây sống thế nào?";
  - màn chủ đề có đủ 7 bài và "Topic words · 31 words".
- Chơi trọn bài 6 *Vòng tuần hoàn của nước* tới màn Thưởng: Quiz 6/6, +90 sao, thẻ "Rain over the sea / Mưa trên biển".
  - Khởi động: hình nước ngầm giấy cắt, mây trên núi đá, mưa trên núi.
  - Học: 6 ô.
  - Kệ Chơi: 4 nhóm, sức chứa 4; khay đúng thì nút mũi tên hiện ra.
  - Quiz: q1 ảnh Denali mới; q2 kho từ; q3 mưa đá đã cắt gần, thấy viên đá tròn; q4 chuỗi bốn thẻ **cùng màu trời**; q5 hồ băng; q6 lời Na với ảnh mưa Yellowstone mới (không còn hàng rào, dây điện).
  - Tổng kết có ba ý chính, khớp ô Học [2, 3, 4].
- Tab Thẻ: bộ **"River and lake cards" / "Sông, hồ và vòng tuần hoàn nước"**, 1/7; tổng 2/67 thẻ; "4 more topics are coming soon".
- Ô Học bài 2, bài 4 (xem ảnh trong gói): thác mới không còn lối đi, nhà hay người; hồ Crater; đàn sếu; hình ô "Cùng người lớn" vẽ người lớn và bạn nhỏ đúng brief.
- Mọi ảnh đã xem ở bài 6 đều không có người, bàn tay, chữ hay nhãn.

**Ghi nhận khi chạy thử (góp ý, không chặn)**
1. Ảnh mây trên cánh đồng (`tray_cloud`, `vocab.condense`, q1 `q1_clouds` bài 6) có **một turbine gió nhỏ ở mép trái**. Vật nhân tạo này không phải chủ thể; nên cắt bỏ dải trái khoảng 15%.
2. Bài 6: câu khởi động w3 và ô Học 3 "Clouds and rain" dùng **cùng ảnh mưa trên núi**, cách nhau hai màn. Không phạm luật 11 (luật 11 chỉ tính trong một lượt quiz), nhưng lặp sát nhau.
3. Kệ Chơi bài 6 `tray_snow` "Snow on pines" (mượn của #7, nguồn Flickr "Snow Gums") hiện ra ở dạng **cành lá kim phủ băng tơi**. Trông giống sương muối hơn tuyết rơi. Nhờ tester vòng 3 xem lại.
4. Khay bài 6 sức chứa 4: khi khay đúng, nút mũi tên làm hàng khay lấn lề phải (còn khoảng 7 pt thay vì 20 pt), không bị cắt. Đúng như ios-dev đã tính; đã có từ #7.

## Tester vòng 3 (ảnh đổi) (25/11)

Tester, 25/11. Gói mới `content/.build/pack/topics/cfa274b0-3f14-4458-8a8b-aa3e2cd45174/2a7539fd2f01/pack.json` + `catalog/v1/manifest.json`. Chạy lại `extract2.py`, `dup.py`, `mix.py`, `mont.py` trên gói mới, so với `rows.json` vòng 2 → **43 asset mới ở 54 chỗ**; **mở và phóng to từng asset mới**, cộng các bộ thẻ liên quan ở đúng cỡ hiển thị. Mở **26 trang `File:` trên Commons** (API `extmetadata`, User-Agent chung) để đối chiếu giấy phép. Không chạy simulator, không `xcodebuild`. Không sửa `content/`, `design/`.

Script, montage, ảnh phóng to: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/v3/` (`rows.json`, `mont/new-1..4.png`, `mont/L1-1.png`…, `zoom/seq-v3.png`, `zoom/l5q3-v3.png`, `zoom/l2q3-v3.png`, `zoom/l4tray-v3.png`, `zoom/tray-v3.png`, `zoom/springpairs.png`, `zoom/z-*.png`, `commons.txt`).

### Đạt

**Bảy lỗi chặn vòng 2: đã kiểm từng cái bằng mắt, cả bảy đạt.**

| # | Chỗ | Tôi thấy gì ở gói mới |
| --- | --- | --- |
| 1 | bài 5 `q3_clay` | Ảnh mới `Natural Texture in Mud` (PD, Andrew Cattoir / Lake Mead NRA). **Hết rác, hết cọc, hết vệt bánh xe, hết cỏ.** (Còn một việc khác về ảnh này ở "Nên sửa" 1.) |
| 2 | bài 2 `explore_waterfall`, `tray_iguazu`, `q1_falls` | Ảnh I-goa-xu mới (Martin St-Amant). Soi bản 929 px và phóng to góc trên trái, dải giữa, góc dưới phải: **không cầu đi bộ, không sàn ngắm, không nhà, không cầu thang, không người**. Dải sáng trên đỉnh thác là sương mù, không phải công trình. |
| 3 | bài 4 `tray_bien_ho`, `q3_bien_ho` | Hình ghép mới 1024×1024: **bóng người trên vành miệng núi lửa đã mất hẳn**, không thấy vệt chỉnh sửa; đã cắt vuông bỏ viền phim và dấu ngày. Vẫn đọc ra là hồ nhỏ trong miệng núi lửa. |
| 4 | `q1_peaks` bài 4, bài 6 | Ảnh Denali (NPS, PD) 1024×410: **đỉnh núi tuyết, băng rõ nét, trời xanh, rừng xanh phía dưới; không có mây** (quan trọng cho bài 6 vì lựa chọn đúng là "mây"), không người, không công trình. `alt` "Snowy, icy mountain peaks above a green forest" khớp ảnh. |
| 5 | bài 3 `w2` | Giấy cắt mới 1024×768. **Cả chủ đề 0 ảnh có cạnh dài < 600 px** (đo từ `manifest.json`, 168 asset). |
| 6 | chuỗi `order_sequence` | `zoom/seq-v3.png`: **bài 6** bốn thẻ `q4_sea/cloud/fall/river` **cùng nền trời xám**; **bài 4** ba thẻ `q4_full/lower/pools` **cùng nền trời xám**. Không còn thẻ nào khác màu nền để chỉ điểm thứ tự. |
| 7 | bài 5 `q3_granite` | Ảnh Enchanted Rock mới: cận cảnh mặt đá hoa cương hồng có hõm đọng nước. **Không búa, không trời, không vật nhân tạo.** |

**Mục "Nên sửa" vòng 2 đã làm được, kiểm bằng mắt:**

- **Cave Spring biến mất khỏi cả 6 chỗ** (grep gói: 0 chỗ còn dùng). Thay bằng Niagara Springs (bài 1 `tray_spring` + `q3_spring`, bài 5 `q1_spring`) — ở cỡ thẻ 101 px **thấy rõ dòng nước trắng tuôn ra sườn đồi rêu**, đúng luật 9 (nước tự ra, không ống, máng). Nhãn đã đổi theo ảnh: `tray_spring` "Hillside spring" · "Mạch nước sườn đồi", `q3_spring` "spring on a hillside" · "mạch nước trên sườn đồi".
- `vocab.spring` bài 1 và bài 5 nay là **giấy cắt lát cắt sườn đồi có nước chảy ra ở chân đồi** — thẻ từ "mạch nước" đã có nước. Hai bài dùng chung một ảnh cho **cùng một từ** → không phạm luật 11.
- **Bài 2 q3 hết trộn kiểu** (`zoom/l2q3-v3.png`): ba mẫu đá granite, chalk, basalt nay **cùng kiểu cắt rời trên nền kem có bóng mềm, cùng cỡ**.
- **Bài 5 q3 hết trộn kiểu** (`zoom/l5q3-v3.png`): bốn lựa chọn đều là cận cảnh mặt đất, mặt đá, không còn ảnh có trời, cây.
- **Ảnh mưa**: Yellowstone (NPS, PD) ở bài 1 `q3_rain` và bài 6 `q6` — **màn mưa rõ, không hàng rào, không dây điện, không cột điện**.
- `vocab.dragonfly` bài 7 nay dùng ảnh chuồn chuồn trưởng thành đậu cành (cùng ảnh `q6`); `tray_nymph` cắt vuông sát (640×640) nên **ấu trùng chuồn chuồn nay nổi rõ trên nền bùn** ở cỡ thẻ.
- `vocab.oasis` bài 5 nay là hồ Gaberoun (có nước); `q3_hail` + `vocab.hail` cắt sát, **ở cỡ thẻ đọc ra là viên mưa đá tròn trắng trên cỏ**, không còn giống đồng hoa.
- **Luật 1 (nguồn > 1280 px cho ô Học và ảnh ba chỗ)**: thay đủ — đàn sếu Sherburne 5760 px (bài 4 ô Học + `q1_wetland` + `vocab.migrate`), hồ Lower Twin 5025 px (bài 4 ô Học + q1 + q6), mặt đất cát 2560 px (bài 5 ô Học + `q3_sand`), ao Crosagny 4864 px (bài 4 `q2` + `vocab.pond`; bài 7 `q3_pond` + nửa dưới hình ghép ô Học), thác gần Virginia Falls 6007 px (bài 4 `tray_falls`, thay bản StockSnap 960w). 0 chỗ còn dùng Egrets, Lake in Glacial Valley, Sandy soil surface, Water lily pads ponds.
- `vocab.river_mouth` bài 1 cắt lại: **hết xóm nhà, hết ruộng, hết cột ăng-ten** ở dải trên.
- `q4_bar_pond` bài 7 nay là ao rộng Friends Pond, **cùng kiểu cảnh rộng với hai cột kia**, không còn cận cảnh bông sen.
- `explore_fast_still` bài 7 ghép lại (suối trên, ao Crosagny dưới), nền giấy kem, không chữ, không mũi tên, không người.
- Chuỗi **bài 1** vẽ lại: `zoom/seq-v3.png` cho thấy bốn thẻ **đúng là một phong cảnh** (cùng trời, cùng ba đỉnh tuyết, cùng dải rừng, cùng đồng bằng, cùng dải biển), chỉ khác nước đã chảy tới đâu; nước một màu ở cả bốn thẻ. Thứ tự đọc ra được ở cỡ 101 px.
- Chuỗi **bài 5**: nhóm giọt to gần gấp đôi, **thấy rõ ở cỡ thẻ**; cả bốn cùng nền trời.
- Chuỗi **bài 3** (lọ bùn): `q4_cloudy` nâu đều, `q4_settling` nửa trên nhạt nửa dưới nâu đặc, `q4_clear` nước trong có hai lớp đáy — **ba thẻ nay phân biệt được ở cỡ thẻ**.

**Máy kiểm trên gói mới**

| Kiểm | Kết quả |
| --- | --- |
| Khoá ảnh | 277 khoá, 168 asset riêng, 0 khoá thiếu `alt` `en`/`vi` |
| `alt` EN ≤ 10 từ | **277/277 đạt** (vòng 2 có 3 chỗ 11 từ, nay đã rút) |
| Cạnh dài ≥ 600 px | **168/168 đạt**. Nhỏ nhất: `q3_hail` 546×683, `vocab.river_mouth` 614×460, `q1_field` 611×244, `explore_recall` bài 4 623×623, `tray_nymph` 640×640 |
| Giấy phép | PD 82 · CC BY 2.0 71 · Science Kids 46 · CC0 36 · CC BY 3.0 17 · CC BY 4.0 16 · CC BY 2.5 9. **0 BY-SA, NC, ND, NoC-US**; mọi ảnh CC BY có `author` |
| Trang `File:` Commons | **26/26 ảnh mới (kể cả phần của hình ghép) khớp giấy phép trong gói.** Đáng chú ý: I-goa-xu `Iguazu Décembre 2007 - Panorama 4.jpg` → Commons ghi **CC BY 3.0** (`cc-by-3.0`, `AttributionRequired: true`), tác giả Martin St-Amant (S23678), **không phải BY-SA**; 2716×1971 khớp. Lost Maples và Enchanted Rock (Larry D. Moore) CC BY 4.0; Sherburne, Crosagny, Friends Pond, tray_nymph, basalt CC BY 2.0; Niagara Springs CC0; Denali, Lower Twin, Virginia Falls, Yellowstone, `Natural Texture in Mud`, `Sand and weeds`, mưa đá, maar PD. Kết quả đầy đủ ở `v3/commons.txt` |
| Luật 2 (≤ 3 chỗ một bài, gộp theo `source_url`) | 0 vi phạm. Ba chỗ: I-goa-xu bài 2; Lower Twin bài 4; đàn sếu bài 4 |
| Luật 2 (không vừa lựa chọn câu này vừa thẻ câu khác) | 0 vi phạm |
| Luật 11 (một ảnh không hiện hai lần trong một lượt quiz) | **0 vi phạm** (đã trừ hình câu app ẩn). Bảy trường hợp "cùng asset ở hai câu" đều có ≥ 1 chỗ bị ẩn |
| Luật 11 (ô Học hai bài, thẻ từ hai nghĩa) | 0 vi phạm. `vocab.spring` bài 1 + 5 và `vocab.waterfall` bài 1 + 2 là **cùng một từ** |
| Bản đồ, địa cầu, vệ tinh, ảnh từ vũ trụ | **0 ảnh** → không khung nào thấy Đông Nam Á |
| Luật 5 (một kiểu hình mỗi câu, mỗi kệ) | Bài 2 q3 và bài 5 q3 đã sửa. `mix.py` báo bài 4 q3 và kệ bài 4 "trộn ANH/GHEP" — **xem lại bằng mắt thì không phải lỗi**: `tray_bien_ho` là ảnh chụp đã xoá người, nhìn hệt các ảnh chụp khác (`zoom/l4tray-v3.png`). Script phân loại theo `credit.source` nên báo nhầm |
| Luật 3 (hai đáp án đúng không giống nhau) | Bài 1 q3 (tuyết tan / mưa Yellowstone / mạch nước sườn đồi) và bài 5 q1 (thác rừng xanh / mạch nước sườn đồi nâu / vũng đường đất) đều khác hẳn nhau ở cỡ thẻ (`zoom/springpairs.png`) |

### Lỗi chặn

**Không có.** Bảy lỗi chặn vòng 2 đã đóng; không phát sinh lỗi chặn mới.

### Nên sửa

1. **Bài 5 `q3.q3_clay` ở cỡ thẻ trông đúng là sô-cô-la chảy** (`zoom/l5q3-v3.png`, dựng ở 318×412 = khung `choice_4` 4:5 trên iPhone ×2). Mặt bùn nâu đỏ, bóng loáng, có vệt sáng phản chiếu, **không hạt, không cỏ, không vật nào cho biết cỡ** → bé 7–9 tuổi đọc ra "kem sô-cô-la", không ra "đất sét". Về khoa học thì đúng (bùn sét, `Natural Texture in Mud`, Lake Mead NRA) nên không phải lỗi chặn, nhưng là lựa chọn duy nhất trong bốn ảnh của câu q3 mà bé không đoán ra chất gì. **Gợi ý:** tìm mặt sét ướt **mờ (không bóng)**, hoặc để lọt vào khung một mẩu cỏ, hòn sỏi làm mốc cỡ như ảnh `q3_sand` đang có; nếu giữ ảnh này thì ít nhất giảm độ bóng bằng cách cắt sang vùng ít phản chiếu hơn. (Đây là lượt thứ hai đổi ảnh này, nên PM cân nhắc chốt một hướng.)
2. **Bài 4 `learn.explore_recall` (hồ Lower Twin) chỉ 623×623 trong gói.** Nguồn 5025 px (luật 1 đạt ở nguồn), nhưng `images fetch` tải bản 1280 px rồi mới cắt 0,4866×0,73 → còn 623 px. Ô Học trên iPhone 16 là 332×373 pt (~1000–1120 px ở ×3), iPad 523×644 pt → ảnh sẽ bị phóng lên ~1,6–2×, mềm hơn cả ảnh cũ (960×639). Cùng chỗ này còn là hình câu q1 (ẩn) và hình câu q6 (hiện). **Gợi ý (dev/designer):** cho `images fetch` tải bản gốc khi mục có `crop` nhỏ, hoặc nới khung cắt. Ba chỗ khác cũng sát ngưỡng vì cùng lý do: `q3_hail` 546×683, `vocab.river_mouth` 614×460 (nguồn chỉ 1280×854), `tray_nymph` 640×640 (đủ cho ô kệ 101 pt).
3. **Bài 5 `tray_seep` (Lost Maples) chưa đọc được ở cỡ ô kệ** (`zoom/tray-v3.png`): thấy gờ đá, lá rụng và một vũng nước, **không thấy dòng nước rỉ ra**. Nhãn ô là "Water from a rock" · "Nước rỉ ra từ đá" nên chữ gánh hết. Đây đúng là chỗ designer tự ghi "chưa chắc" — tôi xác nhận nên đổi. **Gợi ý:** cắt sát vào gờ đá chỗ nước rỉ, hoặc dùng một khung khác của Niagara Springs (phải khác hẳn ảnh `q1_spring` của cùng bài để không trùng).
4. **Bài 4 `q4_lower` và `q4_pools` còn khá giống nhau ở cỡ thẻ** (cùng nền trời xám, cùng Mặt Trời, cùng nền đất nâu, chỉ khác số và cỡ vũng nước). Ở ô 101 pt bé dễ xếp nhầm hai thẻ cuối. **Gợi ý:** cho `q4_pools` khô hơn rõ rệt (bỏ hẳn một, hai vũng, thêm mảng đất nứt hoặc lau ngả vàng).
5. **Bài 1 `q4_plain` và `q4_mouth` chỉ khác đoạn cuối** (sông chạm dải biển + vệt loang). Ở ô 101 pt vẫn phân biệt được nhưng sát. **Gợi ý:** làm vệt loang ở cửa sông to và sáng hơn.
6. **Bài 5 `q1_puddle` + `tray_puddle` (vũng trên đường đất) vẫn là ảnh nhiều vật nhân tạo nhất của chủ đề**: đường đất có vệt bánh xe, hàng rào dây thép và cọc rào thấy rõ ở cỡ thẻ 5:2. Sau khi `q3_clay` đổi thì đây là chỗ duy nhất còn lại. Không phạm danh sách "Không dùng", nhưng lệch G1/G3. **Gợi ý:** đổi sang vũng nước mưa trên nền đá hoặc trên cỏ, không đường, không rào.
7. **Bài 1: hình câu `q4` (app ẩn) vẫn là bản vẽ cũ** — một đỉnh tuyết đơn trên nền xám, không còn giống bốn thẻ mới (ba đỉnh, rừng, đồng bằng, biển). Không ảnh hưởng vì app ẩn khi mọi thẻ có hình, nhưng nên xuất lại cho khớp phòng khi app đổi cách hiển thị.
8. **Bài 5 `tray_oasis2` (49 Palms) vẫn không thấy nước**, nhãn "Palm oasis" · "Ốc đảo có rừng cọ". Sau khi `vocab.oasis` đổi sang hồ Gaberoun thì chỗ này nhẹ hơn hẳn, nhưng kệ "Ốc đảo" có một thẻ không nước vẫn hơi yếu. Để PM quyết, không chặn.
9. **Bài 2 I-goa-xu: một đốm vàng nhỏ (~6×8 px) sát mép phải ảnh**, ở x ≈ 925/929, y ≈ 410 (`zoom/z-iguazu-yellow.png`). Phóng hết cỡ vẫn không đọc ra là gì — nhiều khả năng là mảng cây, địa y vàng; không nhận ra người. **Gợi ý:** cắt thêm 1–2 % mép phải cho chắc, vì bài 2 có ô an toàn (luật 6).
10. **Cho dev (mục K):** `mix.py` của tôi và mọi script phân loại kiểu hình theo `credit.source` sẽ báo nhầm với **ảnh chụp đã ghép/chỉnh** (`tray_bien_ho`). Nếu dev làm cảnh báo "trộn kiểu hình" trong `check-pack` thì phải phân biệt "ghép từ ảnh chụp" với "hình vẽ / cắt rời nền studio", không dùng `source` làm cờ.

### Chưa kiểm

- Không chạy simulator, không `xcodebuild` (phiên chính đang dùng máy): chưa xem ảnh mới trên máy thật, chưa kiểm khung cắt thật của app, chưa xem ở cỡ iPad.
- Clip TTS: vòng này **không kiểm lại**. Content-editor đã đổi nhãn bài 1 (`tray_spring`, `q3_spring`), ví dụ từ `spring` bài 1 và bài 5, `hint` câu q3 bài 5 → **phải chạy lại TTS EN và VI cho hai bài đó**, rồi nghe lại. Bảng clip còn đánh dấu ở "Tester vòng 2" vẫn còn nguyên giá trị (58 clip, ưu tiên Crây-tơ, khoét, giếng, sỏi cuội, chuồn chuồn…); các clip đã cắt sẵn ở `scratchpad/sk068-t2/nghe-thu/`.
- `validate content` và `build`: content-editor ghi **chưa chạy `validate`** sau đợt sửa chữ. Gói 03:26 dựng được nên schema hợp lệ, nhưng phiên chính nên chạy `validate` một lượt trước khi đóng ticket (brief `[ảnh ghép]`, `[hình vẽ] Dùng lại…` là chỗ dễ vướng).
- 125 asset không đổi so với vòng 2: không mở lại ở cỡ gốc vòng này (đã xem ở vòng 2).

*(25/11, PM)* Hai mục "chưa kiểm" ở trên đã có người làm. Phiên chính xác nhận:
- Lượt đóng gói 03:26 đã chạy lại TTS (`tts.sh`; câu không đổi lấy từ cache) sau đợt content-editor sửa chữ. Gói có nhãn "Hillside spring".
- `validate content` chạy sau đợt sửa chữ: 0 lỗi, 131 `lesson_id`.

## Nghiệm thu PM (25/11)

*(PM, chế độ auto: Duy 22/11 "làm đi, ko cần confirm thêm")*

**34/35 tiêu chí đạt.** Trạng thái `done`, chờ Duy review và commit. Chưa commit.

- **Chưa đạt:** tiêu chí dev (mục K, cảnh báo ảnh trong `content-cli`). Tiêu chí này không chặn đóng ticket; PM tách sang [SK-069](SK-069-content-cli-image-warnings.md).
- **Bằng chứng theo nhóm tiêu chí:**
  - **content-editor (13/13):**
    - Tester vòng 1, các script `chk.py`, `warm068.py`, `mc068.py`, `ban068.py`, `safe068.py`, `kp.py`, `misc068.py`, `reuse068.py`, `leak068.py`:
      - cấu trúc quiz: 0 lỗi, DOK 1·1·2·2·2·3;
      - Khởi động: 0 câu trỏ Explorer; `recall_from` đủ 7 · 7 · 7; có q6 Na nói đúng ở bài 2 và 5;
      - 0 chữ cấm; "vòng tuần hoàn" chỉ ở bài 6, 7;
      - câu an toàn chỉ ở `explore_grown_up` bài 2, 4;
      - 21/21 ý chính ghép đúng ô Học, 0 ghép yếu;
      - `misconception` trùng: 0;
      - G1–G5 đạt, ví dụ ở 6 châu lục;
      - bài 6 đủ sáu ý Oak lesson 14, chỉ ra được từng dòng.
    - `[CẦN KIỂM]`: 56 dòng. Ba dòng `>` lệch nguồn đã sửa.
    - `TEMPLATE.md` có luật 9–12, câu kiểu hình, dòng #10 (SK-068) và ngoại lệ ô "Cùng người lớn" (25/11).
    - `alt` và brief đã sửa theo câu tả ảnh thật trước tester vòng 2 ("Content-editor sửa theo ảnh thật (25/11)").
    - Lượt cuối: `alt` EN ≤ 10 từ ở cả 277 khoá.
  - **designer (9/9):** số liệu từ tester vòng 3 trên gói 03:26.
    - 277 khoá ảnh, 168 asset, 0 khoá thiếu `alt`.
    - Giấy phép: 0 BY-SA, NC, ND. 26/26 ảnh mới khớp trang `File:` trên Commons.
    - Cạnh dài ≥ 600 px: 168/168.
    - Luật 2 và luật 11: 0 vi phạm.
    - 0 ảnh bản đồ hay ảnh vệ tinh.
    - Bảy lỗi chặn của vòng 2 đã đóng: người ở thác I-goa-xu và ở hồ maar, búa, rác, ảnh nhỏ, nền trời chỉ điểm thứ tự, `alt` lệch.
    - 41 SVG: 0 `stroke`, gradient, `<text>`, `marker`.
    - Hai mẫu: phiên chính duyệt 24/11 ("Sửa sau duyệt mẫu"); tờ kiểm khung ở scratchpad `sk068/`.
    - `images fetch`: 0 lỗi, 0 lệch khung (designer sửa vòng 2). Lượt build 03:26 chỉ báo lệch khung ở chủ đề cũ.
    - Ảnh mượn có lỗi đã thành mục riêng của #10 (luật 10). Năm lỗi ở chủ đề gốc ghi ở `docs/tasks.md` mục 4.
  - **phiên chính (5/5):**
    - Dòng lesson 14 trong `docs/oak/introduction-to-states-of-matter-and-changing-states.md` (dòng 36, mở 24/11) đủ sáu ý của mục A2.
    - `content/syllabus.json`: PM nhờ chạy `git diff -U0 HEAD` ngày 25/11. Có 9 hunk, cùng nằm trong dòng 1722–1798, trong khối `new-rivers-and-lakes` (dòng 1714–1799). Thay đổi gồm: `level` 2 → 4, `topic_id`, 7 `lesson_id`, và dấu phẩy đi kèm. Khối khác không đổi.
    - `validate`: "3 nhóm, 40 chủ đề, 317 bài; 131 bài có lesson_id", 0 lỗi (tester vòng 1; phiên chính chạy lại sau đợt sửa chữ ngày 25/11).
    - TTS EN và VI: chạy ở lượt 1 (01:29), chạy lại ở lượt 2 (03:26, cache cho câu không đổi).
    - `build`: OK. `check-pack`: OK, 2.502 ảnh, 0 lỗi.
    - Chạy thử một lần trên iPhone 16:
      - #10 hết "Sắp có"; "Coming soon" bắt đầu từ #11.
      - Chơi trọn bài 6 tới màn Thưởng: Quiz 6/6, thẻ vào bộ "River and lake cards". Khoá VI "Thẻ sông và hồ" có ở `Localizable.xcstrings`.
      - Tổng kết khớp ô Học `[2, 3, 4]`; ô "Cùng người lớn" bài 2, 4 đúng.
      - **Ghi chép thiếu:** số ảnh đã xem và đường dẫn ảnh chụp màn hình. PM nhận vì tester vòng 3 đã mở từng asset mới. Ticket sau phải ghi đủ.
  - **ios-dev (3/3):**
    - Test đếm trên gói mới: 131 khay, 136 kho từ, 67 `lesson_id` cho #1–#10, 131 `lesson_id` cả app, `[5,5,4,4,5,14,8,8,7,7]`.
    - Grep 25/11: số cũ (124, 122, 60) chỉ còn trong chú thích lịch sử và trong kiểm `prefix(9) == 60`; kiểm đó đúng cho #1–#9.
    - Khoá `collectible.set.rivers_lakes` có.
    - Unit 445/445 (hẹn giờ 40 phút). `testSK062RunThrough` 1/1.
  - **tester (3/3):**
    - Vòng 1: 1 lỗi chặn (ảnh lặp ở bài 6), đã sửa. Vòng 2 kiểm lại luật 11: 0.
    - Vòng 2: 7 lỗi chặn, đã sửa hết. Vòng 3: 0 lỗi chặn.
    - Danh sách clip VI cho Duy: 58 clip, 27 clip ưu tiên đã cắt sẵn.
- **PM đã chốt ở lượt này:** Quyết định 15–23 ở trên. Tóm tắt:
  - Không sửa ngay mục nào trong 10 "Nên sửa" của tester vòng 3 và 4 góp ý khi chạy thử. Các mục ảnh gom vào lượt sửa ảnh #10.
  - `q3_clay` chốt hướng: ảnh sét mờ có mốc cỡ, nếu không có thì giấy cắt.
  - Giữ: `tray_oasis2`, ảnh mưa dùng chung ở w3 và ô Học, bài 7 q3 một đáp án đúng.
  - Cách đếm "chỗ" của luật 2 và luật 11.
  - Mục K cùng bốn đề xuất của tester chuyển sang SK-069.

  | Mục | Hướng | Ở đâu |
  | --- | --- | --- |
  | V3-1 `q3_clay` như sô-cô-la | Việc sau, theo Quyết định 16 | `docs/tasks.md` mục 4 (lượt sửa ảnh #10) |
  | V3-2 Lower Twin 623 px (và `q3_hail`, `vocab.river_mouth`) | Việc sau: dev làm SK-069 (tải bản gốc), designer chạy `images fetch` lại | SK-069; tasks mục 4 |
  | V3-3 `tray_seep` khó đọc | Việc sau | tasks mục 4 |
  | V3-4 bài 4 `q4_lower`/`q4_pools` giống nhau | Việc sau, **ưu tiên đầu** (câu có chấm điểm) | tasks mục 4 |
  | V3-5 bài 1 `q4_plain`/`q4_mouth` sát nhau | Việc sau | tasks mục 4 |
  | V3-6 vũng trên đường đất có rào | Việc sau | tasks mục 4 |
  | V3-7 hình câu q4 bài 1 (app ẩn) còn bản cũ | Việc sau | tasks mục 4 |
  | V3-8 `tray_oasis2` không thấy nước | Giữ (Quyết định 17) | không |
  | V3-9 đốm vàng mép phải ảnh I-goa-xu | Việc sau: cắt thêm 1–2 % mép phải | tasks mục 4 |
  | V3-10 kiểu hình theo `credit.source` | Việc sau | SK-069 |
  | Chạy thử 1: turbine gió ở ảnh mây (mượn của #5) | Việc sau: mục riêng trong #10, cắt 15 % trái | tasks mục 4 |
  | Chạy thử 2: w3 và ô Học 3 chung ảnh | Giữ (Quyết định 18) | không |
  | Chạy thử 3: `tray_snow` giống sương muối | Việc sau: designer xem lại | tasks mục 4 |
  | Chạy thử 4: khay sức chứa 4 lấn lề | Nhận (Quyết định 19) | tasks mục 4 (bố cục chip kệ Chơi) |

- **Còn cho Duy (không chặn):**
  1. Nghe clip VI: 58 clip ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/nghe-thu/00-danh-sach.txt`, cộng các clip sinh lại lúc 03:26 (nhãn "Mạch nước sườn đồi", ví dụ từ `spring`, `hint` q3 bài 5). Thư mục scratchpad có thể mất khi máy khởi động lại.
  2. `[CẦN KIỂM]`: 56 dòng, 34 dòng chưa đối chiếu.
  3. Câu hỏi còn mở 2–4: thác Bản Giốc (PM đề xuất không dùng); dấu Oak lesson 14 (PM đề xuất giữ ở `_topic.md`); chữ "precipitation" (PM đề xuất không dạy).
  4. Ghi công ảnh ghép CC BY (tester vòng 2 góp ý 1): app có hiện tác giả gốc trong `credit.parts` ở màn Nguồn hình không? Đây là việc giấy phép. PM ghi thành việc kiểm cho ios-dev ở `docs/tasks.md` mục 4; nếu app chưa hiện thì cần sửa trước khi phát hành.
  5. Commit: chưa commit. Thay đổi gồm SK-068 và ticket mới SK-069.
