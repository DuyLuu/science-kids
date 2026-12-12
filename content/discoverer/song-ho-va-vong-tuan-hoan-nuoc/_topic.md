---
id: cfa274b0-3f14-4458-8a8b-aa3e2cd45174
slug: song-ho-va-vong-tuan-hoan-nuoc
age_group: discoverer
order: 10
strand: earth_sky
level: 4
difficulty:
  abstraction: 3
  prior_knowledge: 3
  misconception: 2
  vocabulary: 2
  science_skill: 2
prerequisites: [nuoc-doi-dang, da-va-dat]
is_free: false
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Rivers, lakes and the water cycle
vi: Sông, hồ và vòng tuần hoàn nước
> Giữ đúng tên ở `content/syllabus.json` (key `new-rivers-and-lakes`, Discoverer số mười). `id` để trống: phiên chính gắn `topic_id` của danh mục khi chạy `ids` (SK-068 mục H). Không ghi `oak_unit_ref` (chủ đề mới, Quyết định 4).
> Tên chủ đề có chữ "water cycle", "vòng tuần hoàn" (tên danh mục, không đổi). Luật chữ cấm "chỉ từ bài 6" (Quyết định 5) áp cho chữ trong bài 1–5; tester grep bỏ qua dòng `en:`, `vi:` của mục Tiêu đề file này.
> **Biên tập viên bài 5–7: đọc mục Ghi chú › "Chốt sớm" và "Tên gọi thống nhất" trước khi soạn.**

## Câu hỏi lớn
en: Where do rivers come from, and where do they go?
vi: Nước sông từ đâu tới, rồi đi về đâu?
> Rút từ câu gợi ý của SK-068 mục A ("Where does river water come from, and where does it go?", mười một từ) cho vừa mười từ, giữ hai vế. VI giữ nguyên. Vế "từ đâu tới": bài 1 (nơi cao: mạch nước, tuyết tan, mưa), bài 5 (nước ngầm trồi lên), bài 6 (mây, mưa). Vế "đi về đâu": bài 1 (ra biển, vào hồ), bài 3 (phù sa bồi châu thổ), bài 4 (hồ, vùng ngập nước giữ nước), bài 6 (bay hơi, đi vòng mãi).

## Misconceptions

### rivers_come_from_sea
id: 49d2a3ba-00d7-48ac-8789-605219b364b8
statement.en: River water comes from the sea.
statement.vi: Nước sông từ biển mà ra.
correction.en: River water comes from rain, snow and springs up high.
correction.vi: Nước sông đến từ mưa, tuyết tan và mạch nước ở nơi cao.
> [CẦN KIỂM] Trẻ thấy sông và biển nối nhau, dễ nghĩ nước đi từ biển vào sông (biên tập nhớ từ tài liệu dạy khoa học Trái Đất cho trẻ, chưa tra nghiên cứu cụ thể). Bằng chứng ở mức biết: nước chỉ tự chảy từ cao xuống thấp; nguồn sông ở nơi cao, xa biển.
> Key nói về **chiều chảy của sông**: nước biển không tự chảy ngược vào sông, lên núi; sông bắt đầu ở nơi cao và chảy ra biển. Key không phủ nhận vòng tuần hoàn của bài 6 (nước biển bay hơi, thành mây, mưa xuống núi rồi mới vào sông): theo vòng ấy, nước sông vẫn đến từ mưa, tuyết, mạch nước, đúng chữ `correction`. Bài 6 và bài 7 không viết câu nào kiểu "nước sông từ biển mà ra"; bài 7 câu w2 ("River water comes from rain, melting snow and springs.") nói lại đúng ý `correction` để không mở lại tranh cãi (đề xuất của biên tập viên bài 5–7).
note: Bài một (*Sông bắt đầu từ đâu?*): ý chính một, ba; câu q3 (sóng biển là lựa chọn sai); câu q6 gắn key (Na chưa đúng: "Rivers flow into the sea. So river water comes from the sea."), `explanation_correct` đúng chữ `correction`. Key nói về chiều chảy (biển không chảy ngược thành sông), không mâu thuẫn bài 6 (nước biển bay hơi thành mưa). Câu "Em nghĩ sao?" bài một hỏi đúng ý này; bài bảy câu w2 hỏi lại. Nháp AI 24/11/2026.

### water_too_soft_to_cut_rock
id: 0255ac13-b41c-4c13-b384-b27246ea805e
statement.en: Water is soft, so it cannot cut rock.
statement.vi: Nước mềm nên không khoét được đá.
correction.en: Flowing water carries sand that slowly wears rock away.
correction.vi: Nước chảy mang theo cát, bào mòn đá dần dần.
> [CẦN KIỂM] Trẻ so độ cứng của nước và đá, khó tin nước khoét được đá vì quá trình quá chậm để thấy (biên tập nhớ, chưa tra nghiên cứu cụ thể). Bằng chứng ở mức biết: cuội tròn nhẵn dưới lòng suối, hẻm núi có sông dưới đáy.
note: Bài hai (*Thác nước và hẻm núi*): ý chính hai, ba; ô `explore_recall` (cuội nhẵn); câu q5 (hẻm núi không thành trong một năm); câu q6 gắn key, **Na nói đúng** ("Water looks soft. But over a long time, it cuts rock.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Nháp AI 24/11/2026. SK-155 (09/12): hint q6 dùng so sánh "cát cọ đá như bàn chải nhám" (nằm ở ô Hẻm núi, K10), không còn nhắc "cuội nhẵn".

### rivers_only_take_land
id: e357ca58-a8a0-4c31-a701-803a2206a8d5
statement.en: Rivers only wash land away. They never build land.
statement.vi: Sông chỉ cuốn đất đi, không bao giờ bồi thêm đất.
correction.en: Rivers also build land. Their silt makes plains and deltas.
correction.vi: Sông còn bồi đất. Phù sa của sông làm nên đồng bằng và châu thổ.
> [CẦN KIỂM] Trẻ vừa học xói mòn (*Đá bị bào mòn*) và thác, hẻm núi (bài 2) dễ chỉ thấy sông "lấy đi" (biên tập suy từ thứ tự bài, chưa tra nghiên cứu). Khác `weathering_is_erosion` (*Đá và đất*): key này là xói mòn và bồi đắp, không phải phong hoá và xói mòn.
note: Bài ba (*Sông bồi đất*): ý chính một tới ba; câu q3 (hẻm núi là lựa chọn sai: sông khoét, không bồi); câu q6 gắn key (Na chưa đúng: "Rivers wash land away. So they do not build new land."), `explanation_correct` đúng chữ `correction`. Nháp AI 24/11/2026. SK-155 (09/12): ý chính ba tả "đất mới" rồi mới gọi "delta"; ví dụ "sông chia nhánh" nay ở ô Châu thổ.

### all_lakes_dug_by_people
id: 118b6f5f-b411-4146-a09b-0d5f98117ccb
statement.en: Every lake was dug by people.
statement.vi: Hồ nào cũng do người đào.
correction.en: Most lakes are natural. Glaciers, volcanoes and rivers made their hollows.
correction.vi: Phần lớn hồ là hồ tự nhiên. Sông băng, núi lửa và dòng sông tạo ra chỗ trũng.
> [CẦN KIỂM] Trẻ ở thành phố quen hồ đào, ao đào nên dễ nghĩ mọi hồ do người làm (biên tập nhớ, chưa tra nghiên cứu cụ thể). Không dùng key "vùng ngập nước là đất bỏ đi" vì gần `swamps_have_no_life` (Explorer). Chữ "phần lớn" để đúng cả khi bé học hồ nhân tạo ở #14.
note: Bài bốn (*Hồ, đầm và vùng ngập nước*): ý chính một; phần Chơi (ba giỏ theo cách hồ hình thành: sông băng, núi lửa, dòng sông; SK-079 29/11); câu q3, q5; câu q6 gắn key (Na chưa đúng: "Lakes are big holes full of water. So people dug this lake."), `explanation_correct` đúng chữ `correction`. Nháp AI 24/11/2026. SK-155 (09/12): ý chính hai tả "đất có nước nông" rồi mới gọi "wetland"; ý "nhả nước dần" nay là ví dụ hai ô Như miếng bọt biển.

### groundwater_is_underground_lake
id: c3902f90-43ca-4fe5-9f2b-bd48e9f32282
statement.en: Groundwater is a big lake in a cave under us.
statement.vi: Nước ngầm là một cái hồ lớn trong hang dưới chân ta.
correction.en: Most groundwater fills tiny gaps in sand and rock.
correction.vi: Phần lớn nước ngầm nằm trong những khe nhỏ giữa cát và đá.
> Key và ý theo SK-068 mục B bài 5. `correction` lấy đúng chữ `explanation_correct` câu q6 bài 5 (biên tập viên bài 5–7 đã soạn, 24/11). Biên tập bài 5–7 được sửa chữ `statement`, `correction` (giữ key, giữ ý; câu EN tối đa mười từ), ghi lý do ở dòng `>`.
> [CẦN KIỂM] Nguồn quan niệm: biên tập bài 5–7 nhớ nghiên cứu về hiểu biết nước ngầm của học sinh (Dickerson và Dawkins, khoảng 2004; Reinfried, khoảng 2006) ghi nhiều em nghĩ nước ngầm là hồ, sông dưới đất; chưa tra lại. Nguồn khoa học: USGS Water Science School, "Groundwater", "Aquifers and Groundwater".
note: Bài năm (*Nước ngầm*): ý chính hai, ô `explore_groundwater` (nước nằm giữa hạt cát; không vẽ hồ ngầm); câu q6 gắn key, **Na nói đúng** ("This water comes from wet sand, not a hidden lake."): bé còn giữ ý sai chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Bài bảy câu w3 hỏi lại (đáp án Sai, không gắn key). Nháp AI 24/11/2026. SK-155 (09/12): ô `explore_groundwater` đứng thứ ba (thứ tự ô bài 5: Cát và sét · Thấm xuống · Nước ngầm · Ốc đảo · Mạch nước); ví dụ hang đá vôi đã bỏ khỏi bài 5, nên `prompt` bài 7 câu w3 nay nói "a big lake under the ground", không còn "hang".

### rain_is_new_water
id: 1bbd04bc-c751-4714-9d90-5b5287ff176d
statement.en: Rain is new water made in the sky.
statement.vi: Mưa là nước mới, được làm ra trên trời.
correction.en: Rain is old water that evaporated and came back down.
correction.vi: Nước mưa là nước cũ, đã bay hơi rồi rơi trở lại.
> Key và ý theo SK-068 mục B bài 6. Không trùng `evaporated_water_is_gone` (*Nước bay hơi*). `correction` lấy đúng chữ `explanation_correct` câu q6 bài 6 (biên tập viên bài 5–7 đã soạn, 24/11).
> [CẦN KIỂM] Nguồn quan niệm: biên tập bài 5–7 nhớ nghiên cứu Bar (1989, "Children's views about the water cycle") ghi trẻ nhỏ nghĩ mây "làm ra" nước; chưa tra lại. Khác `evaporated_water_is_gone` (#9 bài 5): đây là chiều ngược lại. Lượng nước trên Trái Đất gần như không thêm, không bớt qua rất lâu (USGS Water Science School, "The Water Cycle"; NASA).
note: Bài sáu (*Vòng tuần hoàn của nước*, Oak lesson 14): ý chính ba, ô `explore_cycle` ví dụ hai (ô cuối; ví dụ ba "như chạy vòng quanh sân"); câu q6 gắn key (Na chưa đúng: "This rain is new water. The clouds made it from nothing."). `explanation_correct` đúng chữ `correction`. Nháp AI 24/11/2026. SK-155 (09/12): quan niệm Oak "vòng chỉ chạy khi trời nóng" (ý sáu, tiêu chí cứng) trở lại ở vòng 2 (09/12): ô Bay hơi ví dụ một, bài 7 câu w1 hỏi lại.

### dragonflies_start_in_air
id: 7285558b-4476-464c-a79a-f01f11110c1c
statement.en: A dragonfly spends its whole life in the air.
statement.vi: Chuồn chuồn sống cả đời trên không.
correction.en: Young dragonflies live underwater before they can fly.
correction.vi: Chuồn chuồn lúc nhỏ sống dưới nước, rồi mới bay được.
> Key và ý theo SK-068 mục B bài 7. Tránh gần `water_animals_are_fish`, `animals_live_anywhere`, `young_look_like_parents` (Explorer): key này nói nơi sống của con non. `correction` đúng chữ `explanation_correct` câu q6 bài 7.
> [CẦN KIỂM] Chưa có nguồn nghiên cứu ghi đích danh quan niệm. Nguồn khoa học: British Dragonfly Society, Smithsonian (ấu trùng chuồn chuồn sống dưới nước nhiều tháng tới vài năm tuỳ loài).
note: Bài bảy (*Sinh vật ở sông và hồ*): ý chính hai, ô `explore_young` (ảnh chuồn chuồn mới lột xác cạnh vỏ ấu trùng); câu q6 gắn key (Na chưa đúng: "Dragonflies fly in the sky. So they do not live in water."; vòng 2 bỏ "only ever", "never"). `explanation_correct` đúng chữ `correction`. Nháp AI 24/11/2026. SK-155 (09/12): ô `explore_young` đứng thứ ba; ý chính hai: "Later, they leave the water."; ví dụ hai "young dragonflies live in streams or ponds" (bỏ "săn mồi").

## Lộ trình

> SK-081 (content-editor 29/11, nháp AI; Duy 29/11 sáng: theo đề xuất PM, hai mẫu duyệt, Duy vẫn xem lại). Bảng ghi **dạng đích**. Thang bậc Discoverer theo 11.3 (bảng bậc SK-081): bậc 1 · 1 · 2 · 2 · 3 · 3 · 4.

### 01-song-bat-dau-tu-dau
thinking_tool: sequence
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> Chơi: hàng 4 thẻ nguồn → suối → sông → biển, có mũi tên. Hiện tại (29/11, SK-080 đợt 1): đã đổi, `row` 4 ô 4 thẻ, không nhãn mũi tên; câu 5 TF khớp. `thinking_tool` đã lên frontmatter bài.

### 02-thac-nuoc-va-hem-nui
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> Chơi (29/11): 2 giỏ cùng lúc Thác nước · Hẻm núi, 4 thẻ (bậc 1). 11.3 ghi "thác / hẻm núi / cả hai": chưa có ảnh nào thấy cả thác lẫn hẻm núi (brief ở SK-079), nên giỏ "cả hai" để sau; dạng, bậc không đổi. Câu 5 hiện là TF (chờ đổi SC).

### 03-song-boi-dat
thinking_tool: causal_chain
play: arrange_board/row
q5: true_false
q6: true_false
tier: 2
> Chơi: chuỗi nhân quả, mắt giữa trống: nước chảy chậm → ? → châu thổ. Hiện tại (29/11, SK-080 đợt 1): `row` 5 ô, 2 ô mốc hai đầu (suối xiết cuốn bùn · châu thổ lớn dần), 3 thẻ bé đặt (sông chậm · bùn lắng · phù sa bồi ở cửa sông) theo PM 29/11 trưa. Câu 5 còn TF (chờ đổi sang điền từ).

### 04-ho-dam-va-vung-ngap-nuoc
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 2
> Chơi (29/11): 3 giỏ cùng lúc theo cách hình thành: sông băng · núi lửa · **dòng sông** (hồ hình móng ngựa; Duy 29/11 sáng: theo ý chính một, không "người đắp"). 5 thẻ. Bậc 2: thẻ "Ngũ Đại Hồ" có sông đổ vào mà do sông băng khoét, thẻ "Hồ nhỏ nước đục" không giống núi lửa; bé phải nghĩ nguyên nhân. Câu 5 hiện là TF, câu 6 TF (chờ đổi).
> SK-169 (12/12): Chơi, `q5`, `q6`, `tier` giữ. Quiz `q4` đổi `order_sequence` → `single_choice` (R3, `topic_quiz_same_sequence` 03–04–05); không đổi `q5` vì ba ảnh lựa chọn hợp lý (băng · núi lửa · sông) đã hiện trong lượt.

### 05-nuoc-ngam
thinking_tool: layer
play: arrange_board/stack
q5: true_false
q6: true_false
tier: 3
> Chơi: 4 tầng có nhãn: mặt đất · đất · tầng nước ngầm · đá. Hiện tại (29/11, SK-080 đợt 1): `stack` 4 tầng có nhãn, 4 thẻ (nước mưa · rễ cây · cát ướt · đá gốc), nền `nuoc-ngam.svg`. Câu 5 còn TF (chờ đổi sang biểu đồ cột).

### 06-vong-tuan-hoan-cua-nuoc
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: arrange_board/axis
q6: true_false
tier: 3
> Chơi: vòng 4 bước, gắn tên mũi tên: bay hơi, ngưng tụ, mưa, chảy. Hiện tại (29/11, SK-080 đợt 1): `cycle` 4 ô, ô mốc biển, 3 thẻ (hơi nước · mây · sông), 4 nhãn mũi tên, nền `vong-tuan-hoan-nuoc.svg`; câu 5 đã là `arrange_board` `axis` (ít → nhiều nước). Câu 6 còn TF (chờ `claim_check`). Oak ý sáu (vòng chạy cả khi lạnh) rời câu 5, nay ở ô Bay hơi ví dụ một (SK-155 vòng 2, 09/12) và bài 7 câu w1; bảng "Sáu ý bắt buộc" đã sửa.
> SK-169 (12/12, pm nhận `arrange_layout_mismatch`): giữ `thinking_tool: feedback_loop` (hợp Chơi `cycle`, ý cốt của bài là vòng) và câu 5 `axis` (ít nước → nhiều nước). Lý do nhận: `THINKING_TOOL_SHAPES` chỉ cho `feedback_loop` hình `cycle`, nên không đổi `thinking_tool` để hợp `axis` được; câu 5 là phép so sánh trên một thang, kỹ năng khác Chơi, không trùng chuỗi nào của Chơi hay q4 (K10); đổi câu 5 sang `true_false` làm bài 6 trùng dãy format bài 5 (R3), sang `single_choice` mất câu `axis` duy nhất của chủ đề.

### 07-sinh-vat-o-song-va-ho
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 4
capstone: true
> Ráp hình lớn: ba giỏ cùng lúc Nước chảy · Nước lặng · Ở cả hai, sáu thẻ lấy từ bài 1–6 (thác, hẻm, hồ móng ngựa, hồ miệng núi lửa) cộng hai sinh vật bài này. Hiện tại (content-editor 06/12, SK-117 lô 5): đã đổi từ khay cũ sang giỏ; dạng `table` ghi trước đó đổi sang `sort_into_groups` vì một bảng hai chiều quá nặng cho bé Discoverer, ba giỏ giữ ý so sánh. Câu 5, 6 là `true_false` như bài thật (khoá có/không và `claim_check` ghi cũ chưa làm).
> SK-169 (12/12): `thinking_tool` đổi `comparison` → `cluster`. Lý do: Chơi là ba giỏ (Nước chảy · Nước lặng · Ở cả hai), tức so sánh bằng cách xếp nhóm; `comparison` hợp `table`/`picture_bar_chart`, app chưa có `table`, còn `cluster` hợp giỏ (`THINKING_TOOL_SHAPES`). Chơi, `q5`, `q6`, `tier`, `capstone` giữ; `version` các khối giữ.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-068, ngày 24/11/2026. File này là bản kế hoạch chung cho hai người soạn song song: content-editor thứ nhất soạn file này, bài 1 tới 4 và mục G (`TEMPLATE.md`); biên tập viên thứ hai soạn bài 5 tới 7. Dòng bài 5–7 của mọi bảng đã gom 24/11 (sau `ids`, `validate` 0 lỗi) từ ticket mục "Ghi chú content-editor (bài 5–7)" mục 2 và từ ba file bài.
> Dòng `id:` để trống. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 7 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Chốt sớm (24/11, cho biên tập viên bài 5–7)

Năm thứ dưới đây đã chốt; đổi thì báo phiên chính trước, vì bài 1–4, test đếm và `ids` dựa vào.

| Bài | File (slug) | `stage` | Key misconception (câu q6) | Na nói | Key thẻ thưởng (`set: rivers_lakes`) |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-song-bat-dau-tu-dau.md` (`song-bat-dau-tu-dau`) | `opener` | `rivers_come_from_sea` | chưa đúng | `mountain_stream_card` |
| 2 | `02-thac-nuoc-va-hem-nui.md` (`thac-nuoc-va-hem-nui`) | `core` | `water_too_soft_to_cut_rock` | **đúng** | `canyon_card` |
| 3 | `03-song-boi-dat.md` (`song-boi-dat`) | `core` | `rivers_only_take_land` | chưa đúng | `delta_card` |
| 4 | `04-ho-dam-va-vung-ngap-nuoc.md` (`ho-dam-va-vung-ngap-nuoc`) | `core` | `all_lakes_dug_by_people` | chưa đúng | `wetland_birds_card` |
| 5 | `05-nuoc-ngam.md` (`nuoc-ngam`) | `core` | `groundwater_is_underground_lake` | **đúng** | `oasis_card` |
| 6 | `06-vong-tuan-hoan-cua-nuoc.md` (`vong-tuan-hoan-cua-nuoc`) | `core` | `rain_is_new_water` | chưa đúng | `rain_over_sea_card` |
| 7 | `07-sinh-vat-o-song-va-ho.md` (`sinh-vat-o-song-va-ho`) | `review` | `dragonflies_start_in_air` | chưa đúng | `platypus_card` (**`rare`**) |

- Slug đúng SK-068 mục A; bài 3, 5, 7 rút gọn. Không đổi slug nào.
- Bảy key misconception không trùng key Discoverer, Explorer đã có, kể cả bài lưu kho (grep `^misconception:` trong `content/*/*/*.md`, 24/11). Gần nghĩa nhất: `river_water_still` (Explorer, sông chảy hay đứng yên), `weathering_is_erosion` (*Đá và đất*), `evaporated_water_is_gone` (#9): khác ý.
- Bảy key thẻ không trùng (grep `^### \w+_card$` trong `content/`, 24/11; đã có `frog_card`, `kingfisher_card`, `mekong_delta_card`, `lotus_card`, `ba_be_card`, `sarus_crane_card`, `frozen_waterfall_card`, `groundwater_card`, `phong_nha_card`: không dùng lại). Bộ mới `set: rivers_lakes` "River and lake cards" · "Thẻ sông và hồ" (Quyết định 12). Thẻ bài 1–6 `common`, thẻ bài 7 `rare`.
- **Na nói đúng:** bài 2 và bài 5 (hai câu q6), như #9; bé không đoán được "Na luôn sai" hay "Na đúng một lần rồi thôi".
- `multi_choice`: bài 1 ba đáp án đúng, bài 2 không có, bài 3 hai, bài 4 hai, bài 5 hai, bài 6 ba, bài 7 một (bảng bên dưới).
- Tên gọi: bảng "Tên gọi thống nhất" bên dưới; bài 5–7 dùng đúng bảng này. Chữ cấm: mục "Chữ cấm" bên dưới (đặc biệt: "water cycle", "vòng tuần hoàn" cấm ở bài 1–5, chỉ từ bài 6).

### Nguồn

- SK-068 (PM chốt 24/11, chế độ auto). Đọc ticket mục A tới E và "Quyết định đã ghi" trước khi soạn; file này chỉ chép phần cần để hai người soạn khớp nhau.
- Ghi chép Oak: `docs/oak/introduction-to-states-of-matter-and-changing-states.md` dòng lesson 14 (chỉ cho bài 6). Chỉ lấy ý; không chép câu chữ, hình, ví dụ, câu quiz của Oak.
- Bản rà Discoverer 20/11 (`docs/discoverer-review-2026-11-20.md`) mục 1 (G1–G5), mục 4, mục 8.
- Mức **biết** (thế nào, ở đâu), không mức hiểu: không trọng lực, không "lưu vực", không "tầng chứa nước", không "bồi tụ", không mô hình hạt.
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (SK-033, SK-044, SK-047; đoạn "Khung ảnh, ghép ý chính, nguồn ảnh", nay mười hai luật sau SK-068 mục G). Khuôn: `content/discoverer/nuoc-doi-dang/` (SK-067).

### Bảng map bài 6 → Oak lesson 14 (SK-068 mục A2)

#10 là chủ đề mới (`source.kind: new`), không có unit Oak làm sườn. Danh mục giữ `oak_lessons: []`, `statutory: false` cho mọi bài (validator cấm `oak_lessons` trong chủ đề `new`; Quyết định 4). Dấu vết lesson Oak duy nhất nằm ở bảng này:

| Lesson Oak | Bắt buộc | Bài app | Ghi chú |
| --- | --- | --- | --- |
| Y4 #2 lesson 14 *Evaporation and condensation in the water cycle* | có | #10 bài 6 *Vòng tuần hoàn của nước* | Chuyển từ #9 sang (lộ trình Duy chốt 20/11, 22/11; SK-067 mục A2 dòng 14). Mục tiêu "I can…" bài 6 lấy theo lesson 14 |

**Sáu ý bắt buộc bài 6 phải có** (ticket mục A2; cột "Chỗ trong bài 6" lấy từ ghi chú biên tập viên bài 5–7 và bảng cuối "Ghi chú cho dev" của `06-vong-tuan-hoan-cua-nuoc.md`):

| Ý | Nội dung (diễn lại) | Chỗ trong bài 6 |
| --- | --- | --- |
| 1 | Nước bay hơi từ biển, sông, hồ và cả mặt đất ướt | ý chính một; ô `explore_evaporate` |
| 2 | Hơi nước bốc lên cao, lạnh đi, ngưng tụ thành mây | ý chính hai; ô `explore_clouds`; câu w2 |
| 3 | Mưa, tuyết, mưa đá đều là nước từ mây rơi xuống (không dạy chữ "precipitation", Quyết định 6) | ý chính hai câu hai; ô `explore_clouds` ví dụ hai tới bốn; câu q1; phần Chơi (khay cũ, chờ `arrange_board` SK-080); từ `extra` hail, snow |
| 4 | Nước chảy về sông, thấm xuống đất, ra biển, rồi lại bay hơi; nước đi vòng mãi, không mất đi, không có nước "mới" | ý chính ba; ô `explore_cycle`; câu w1, q2, q4, q6 (`rain_is_new_water`) |
| 5 | Trên đường đi, nước ở cả ba thể: lỏng, hơi nước (không nhìn thấy được), băng và tuyết | ô `explore_three`; câu q3 |
| 6 | Vòng này diễn ra cả khi trời lạnh, không chỉ khi nắng nóng | ô `explore_evaporate` ví dụ một ("on a cold day, water still evaporates, just more slowly"; SK-155 vòng 2, 09/12); bài 7 câu w1 ("On a cold day, the water cycle stops." · Sai) |

- Mẹo của Oak dùng cho quiz bài 6: ở mỗi chặng hỏi nước từ đâu tới, đi đâu tiếp, đang ở thể nào.
- Lệch ticket ở bài 6 (biên tập bài 5–7 tự chốt, PM xem): câu q6 gắn `rain_is_new_water` theo ticket; quan niệm Oak "vòng chỉ chạy khi trời nóng" ở câu q5 (DOK 2, không gắn key) thay vì câu DOK 3 lời Na.
- Bài 1–4 không lệch Oak (không có lesson Oak nào).

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A3 · B3 · C2 · D2 · E2 = mười hai điểm, Mức 4.** Khớp ước lượng của PM (SK-068 Quyết định 3). Danh mục đang ghi `level: 2` tạm (SK-062): **phiên chính đổi thành `level: 4` ở bước H2**. Mức không giảm so với #9 (`level: 4`).

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 3 | Nước ngầm (bài 5) không nhìn thấy; vòng tuần hoàn (bài 6) là mô hình ghép nhiều chặng, có hơi nước không nhìn thấy; thác, hẻm núi, châu thổ hình thành theo thang thời gian rất lớn (bài 2, 3). Bài 1, 4, 7 thấp hơn (sông, hồ, con vật thấy được) nhưng chủ đề tính theo bài khó nhất. |
| B. Kiến thức nền | 3 | Cần *Đá và đất* (xói mòn, đá mềm cứng, đất phù sa, đất thấm nước: bài 2, 3, 5), *Nước đổi dạng* (băng tan, bay hơi, ngưng tụ: bài 1, 4, 6), *Thời tiết và thiên tai* (mưa từ mây: bài 1, 6), *Đại dương* (di cư, sông mang muối: bài 1, 4, 7). Mỗi chỗ nối chỉ một câu nhắc ở ô Học đầu (luật "không giả định bé đã học"). |
| C. Misconception | 2 | Quan niệm sai sửa được bằng quan sát và một bằng chứng (nước chảy xuống, cuội nhẵn, hồ núi lửa, vòng đời chuồn chuồn). |
| D. Tải từ vựng EN | 2 | Mỗi bài ba từ `core`, phần lớn ngắn, dễ đọc (source, stream, waterfall, canyon, cliff, delta, silt, pond, wetland). Vài từ dài hơn (groundwater, evaporate, condense, migrate, dragonfly) nhưng dễ phát âm; không dùng "precipitation", "tributary", "aquifer". |
| E. Kỹ năng khoa học | 2 | Quan sát theo thời gian (lọ nước bùn lắng, hẻm núi sâu dần, vùng ngập nước qua hai mùa), xếp thứ tự (đường đi của sông), phân loại (nơi cho nước, sông bồi hay khoét, hồ do đâu). Không có thí nghiệm kiểm soát biến. |

- Sai số: nếu người duyệt tính C3 (`rain_is_new_water` gần quan niệm "bay hơi" cứng đầu của rubric) thì mười ba điểm, vẫn Mức 4. Nếu tính A2 (phần lớn bài thấy được) thì mười một điểm, Mức 3; biên tập giữ A3 vì bài 5, 6 là lõi của chủ đề.
- `prerequisites: [nuoc-doi-dang, da-va-dat]` theo gợi ý SK-068 mục A.

### Kế hoạch bảy bài

Tên EN · VI khớp từng chữ danh mục. Ý chính là ý của SK-068 mục B, được sửa chữ, không đổi ý.

| Bài · file | Tên EN · VI | `stage` | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · `01-song-bat-dau-tu-dau.md` | Where do rivers begin? · Sông bắt đầu từ đâu? | `opener` | Sông bắt đầu ở nơi cao: mạch nước, tuyết tan, mưa · nhiều suối nhỏ gặp nhau thành sông lớn · nước sông luôn chảy từ cao xuống thấp, đổ ra biển hay vào hồ | `rivers_come_from_sea` · chưa đúng | source, stream, downhill · river mouth, spring | `mountain_stream_card` |
| 2 · `02-thac-nuoc-va-hem-nui.md` | Waterfalls and canyons · Thác nước và hẻm núi | `core` | Thác là chỗ sông đổ xuống từ vách đá · nước bào mòn đá mềm nhanh hơn đá cứng, thành bậc cho thác · rất, rất chậm, sông khoét thung lũng sâu, ta gọi là hẻm núi | `water_too_soft_to_cut_rock` · **đúng** | waterfall, canyon, cliff · wear away | `canyon_card` |
| 3 · `03-song-boi-dat.md` | Rivers build land: deltas · Sông bồi đất: đồng bằng và châu thổ | `core` | Sông chậm lại thì cát bùn lắng · mùa nước lên, sông tràn bờ phủ phù sa lên đồng bằng · ở cửa sông, phù sa bồi thành đất mới, ta gọi là châu thổ | `rivers_only_take_land` · chưa đúng | delta, silt, settle · plain | `delta_card` |
| 4 · `04-ho-dam-va-vung-ngap-nuoc.md` | Lakes, ponds and wetlands · Hồ, đầm và vùng ngập nước | `core` | Hồ là chỗ trũng đầy nước; sông băng, núi lửa, sông tạo chỗ trũng · đất có nước nông giữ nước mưa như bọt biển, ta gọi là vùng ngập nước · chim di cư dừng chân ở vùng ngập nước | `all_lakes_dug_by_people` · chưa đúng | wetland, pond, migrate · marsh | `wetland_birds_card` |
| 5 · `05-nuoc-ngam.md` | Water under the ground · Nước ngầm: nước chảy dưới lòng đất | `core` | Nước mưa thấm vào đất, len xuống qua khe rất nhỏ · dưới sâu, nước lấp đầy khe trong cát và đá, ta gọi là nước ngầm · nước từ dưới sâu chảy ra khỏi mặt đất, ta gọi chỗ ấy là mạch nước (ốc đảo là ô riêng) | `groundwater_is_underground_lake` · **đúng** | groundwater, soak, spring · oasis, well | `oasis_card` |
| 6 · `06-vong-tuan-hoan-cua-nuoc.md` | The water cycle · Vòng tuần hoàn của nước | `core` | Nắng làm nước ở biển, sông, hồ, mặt đất bay hơi · trên cao hơi nước lạnh đi, ngưng tụ thành mây; mưa, tuyết rơi xuống từ mây · nước chảy về biển rồi lại bay hơi, ta gọi là vòng tuần hoàn của nước | `rain_is_new_water` · chưa đúng | water cycle, evaporate, condense · hail, snow | `rain_over_sea_card` |
| 7 · `07-sinh-vat-o-song-va-ho.md` | Life in rivers and lakes · Sinh vật ở sông và hồ: cá, ếch, chuồn chuồn | `review` | Nước sông, hồ, ao không mặn, ta gọi là nước ngọt (cá, tôm, ốc, cây cỏ sống ở đó: ví dụ một ô) · ếch, chuồn chuồn lúc nhỏ sống dưới nước, lớn lên rời nước · suối chảy xiết và ao nước lặng có sinh vật khác nhau | `dragonflies_start_in_air` · chưa đúng | freshwater, dragonfly, current · tadpole, otter | `platypus_card` (`rare`) |

- Bài 1 có đề xuất câu "Em nghĩ sao?" (`think_first`, chưa có trong schema; ghi ở Ghi chú cho dev của bài 1): "Where does a river's water come from?" · "Nước sông từ đâu mà có?". **Bài 7 hỏi lại câu này ở Khởi động** (SK-068 mục B bài 7).
- Lệch gợi ý ticket ở từ vựng: bài 2 bỏ `gorge` (gần nghĩa `canyon`); bài 3 bỏ `branch` (từ core Explorer nghĩa cành cây; hết ảnh riêng); bài 4 bỏ `crater` (từ core *Mặt Trăng tròn, trăng khuyết*), thay bằng `marsh`. Mỗi bài bốn tới năm từ, đủ luật bốn tới tám.
- Từ `core` dùng lại (luật Discoverer cho phép, ghi lý do ở bài): `silt` (core *Đất gồm những gì*), `pond` (core Explorer *Nơi sống của con vật*), `migrate` (core *Cá voi và rùa biển đi xa*). `spring` là `extra` bài 1, bài 5 nâng lên `core`.
- Bài 6 dùng lại từ core `evaporate` (#9 bài 5), `condense` (#9 bài 6) theo ticket; từ `extra` là `hail`, `snow` (ticket gợi ý `rain`, `snow`; "rain" là từ Starters, "hail" nói rõ ý bắt buộc ba). Bài 5 giữ từ `extra` `well` (một câu giếng ở ô Ốc đảo, không vào quiz, G2).
- Bài 2 và bài 4 có ô "Cùng người lớn" (mục D); bài 1, 3, 5, 6, 7 không.
- **Bài 7 câu q4 `picture_bar_chart` (PM chốt 24/11):** ba lựa chọn **không có hình**; hình nằm ở ba cột (`#### bar`), như *Hệ Mặt Trời* bài 6 câu q5, *Đá và đất* bài 11 câu q4. Lý do: cột và lựa chọn cùng nhãn, cho hình cả hai thì một ảnh hiện hai lần trên một màn (luật ảnh 11). Đây là ngoại lệ duy nhất của luật "mọi lựa chọn có hình" trong chủ đề; `validate` không đòi hình ở lựa chọn của biểu đồ.

### Luật chung cho cả bảy bài (SK-068 mục B, tóm tắt)

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba; câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba tới bốn lựa chọn; `order_sequence` ba tới năm thẻ.
- Khởi động hai tới ba câu, không DOK 3, mỗi câu có `recall_from`; **không trỏ bài Explorer** bằng `recall_from.lesson` (ý Explorer chỉ nhắc ở ô Học đầu, hay dùng `recall_from.kind: prior_knowledge`). Cả bảy bài trỏ toàn bài Discoverer.
- Câu EN tối đa mười từ, kể cả gợi ý, giải thích, lời nhắn, nhãn, câu ví dụ từ vựng, "Em có biết?". Tránh từ có gạch nối trong câu sát mười từ ("high-water", "deep-sea"): máy có thể đếm thành hai.
- Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`; câu `true_false` có `feedback_true` hay `feedback_false`.
- Mọi câu, mọi lựa chọn, thẻ từ, thẻ xếp thứ tự, món kệ có `image.brief` + `alt.en` + `alt.vi`. Brief ghi rõ không người làm chủ thể, không tay, không chữ hay nhãn; ảnh đúng khoa học.
- Ý chính chung ít nhất hai từ EN với câu chính và nhãn của ô Học tương ứng (bảng "Ghép ý chính với ô Học" dưới đây). Cách an toàn: câu chính của ô dùng đúng nguyên câu ý chính.
- Hiện tượng tự nhiên trước, đồ vật sau: ý chính và hình chính là sông, suối, thác, hẻm núi, châu thổ, hồ, đầm, mạch nước, mây, mưa, sinh vật. Giếng, ruộng, thuyền, cầu, cái lọ chỉ ở ví dụ ô Học hay câu quiz.
- Số liệu: chữ cho trẻ ưu tiên so sánh ("dài nhất", "sâu nhất", "rất, rất lâu"); mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]` kèm nguồn mở (USGS, NOAA, NASA, NPS, UNESCO, Ramsar).
- G5: mỗi ý có ví dụ Việt Nam thì có ví dụ nơi khác đứng cạnh; sông, hồ, thác lấy ví dụ ở ít nhất bốn châu lục cả chủ đề (bài 1–4 đã có: châu Á, châu Âu, châu Phi, Bắc Mỹ, Nam Mỹ).

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ cả bảy bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| nguồn sông | source | nguồn; đầu nguồn | Từ `core` bài 1. "Nơi sông bắt đầu gọi là nguồn" |
| mạch nước | spring | mạch nước | Nước ngầm tự trồi lên. **Không** gọi "suối" (stream). `extra` bài 1, `core` bài 5. EN "spring" cũng là "mùa xuân": câu luôn có ngữ cảnh nước, đá |
| suối | stream | suối; con suối | Từ `core` bài 1 |
| sông | river | sông; dòng sông | Không dùng "phụ lưu", "lưu vực": nói "suối nhỏ, sông nhỏ đổ vào" |
| xuống dốc | downhill | từ cao xuống thấp; xuống dốc | Từ `core` bài 1. Không nói trọng lực |
| cửa sông | river mouth | cửa sông | `extra` bài 1 |
| châu thổ | delta | châu thổ | Từ `core` bài 3. Đồng bằng sông Mê Kông ở nước ta gọi "châu thổ sông Cửu Long" hay "đồng bằng sông Cửu Long" |
| đồng bằng | plain | đồng bằng | `extra` bài 3 (như Explorer *Đồng bằng và ruộng lúa*) |
| phù sa | silt | phù sa | Từ `core` bài 3 (như *Đất gồm những gì*, *Các loại đất ở Việt Nam*). Không "bồi tụ" |
| lắng | settle | lắng; lắng xuống | Từ `core` bài 3 |
| bãi cát bồi | sandbank | bãi cát bồi; bãi bồi | Bài 3 |
| mùa nước lên | rainy season (bài 3) | mùa nước lên; mùa mưa | Bài 1, 3 không dùng "flood", "lũ" (mục C) |
| thác nước | waterfall | thác nước; thác | Từ `core` bài 2 |
| hõm nước dưới chân thác | pool | hõm nước | Bài 2 |
| hẻm núi | canyon | hẻm núi | Từ `core` bài 2. Không dùng "gorge" làm từ vựng (gần nghĩa); "Narrow gorge" chỉ là nhãn món kệ |
| vách đá | cliff | vách đá | Từ `core` bài 2 |
| bào mòn | wear away | bào mòn; khoét (sông khoét đá) | `extra` bài 2. "Xói mòn" (erosion) chỉ ở ô đầu nhắc bài 2, 3. Hang đá vôi bài 5: "nước khoét đá", không "hoà tan" (Quyết định 13) |
| hồ | lake | hồ | Như Explorer |
| ao | pond | ao | Từ `core` bài 4 |
| đầm | (lotus marsh) | đầm; đầm sen | Chữ "đầm" trong tên bài 4: vùng nước nông có cây (đầm sen) |
| đầm lầy | marsh; swamp | đầm lầy | `extra` bài 4 (`marsh`); như Explorer *Rừng ngập mặn và đầm lầy* |
| vùng ngập nước | wetland | vùng ngập nước | Từ `core` bài 4 |
| chỗ trũng | hollow | chỗ trũng | Bài 4 |
| hồ miệng núi lửa | lake in an old volcano | hồ nằm trong miệng núi lửa cũ; hồ núi lửa | Bài 4. EN nói "fills an old volcano"; tên riêng "Crater Lake" giữ |
| hồ hình móng ngựa | horseshoe lake | hồ hình móng ngựa | Bài 4. Không dùng "oxbow" trong chữ bé nghe |
| di cư | migrate | di cư | Từ `core` bài 4 (dùng lại *Cá voi và rùa biển đi xa*) |
| nước ngầm | groundwater | nước ngầm | Bài 5. Không "tầng chứa nước", "mực nước ngầm" |
| thấm | soak | thấm | Như *Đá nào thấm nước*, *Nước thấm qua đất nào nhanh hơn* |
| ốc đảo | oasis | ốc đảo | `extra` bài 5 |
| giếng | well | giếng | `extra` bài 5; giếng đào, không "giếng khoan"; một câu ở ô Ốc đảo, không vào quiz (G2) |
| bay hơi · hơi nước · ngưng tụ | evaporate · water vapour · condense | bay hơi · hơi nước · ngưng tụ | Đúng như `nuoc-doi-dang/_topic.md` mục Tên gọi. "Hơi nước" kèm "không nhìn thấy được" lần đầu mỗi bài (bài 6 câu w2; bài 5, 7 không dùng chữ "hơi nước"). Chính tả "vapour". Không "steam" |
| vòng tuần hoàn của nước | water cycle | vòng tuần hoàn của nước | **Chỉ từ bài 6** (Quyết định 5); bài 7 dùng được. Gọi đủ ở tên bài, nhãn ô, từ vựng; nhắc lại thì được nói "vòng tuần hoàn", "vòng". Từ `core` bài 6 |
| ba thể của nước | three forms | thể lỏng, thể khí, thể rắn | Bài 6, như #9 |
| băng · tuyết · mưa đá | ice · snow · hail | băng · tuyết · mưa đá | Không gọi "đá" trơn cho ice (SK-067 luật 5) |
| sông băng | glacier | sông băng | Như #9 bài 7 |
| nước ngọt | freshwater; fresh water | nước ngọt | Từ `core` bài 7 (như *Vì sao nước biển mặn?*) |
| chuồn chuồn · chuồn chuồn non | dragonfly · young dragonfly (dragonfly nymph) | chuồn chuồn · chuồn chuồn non | Từ `core` `dragonfly` bài 7. Chữ "ấu trùng" chỉ ở brief, dòng `>` |
| dòng nước | current | dòng nước | Từ `core` bài 7. Không "dòng chảy" |
| nòng nọc · rái cá | tadpole · otter | nòng nọc · rái cá | `extra` bài 7 |
| người lớn | a grown-up | người lớn | Ô "Cùng người lớn" bài 2, 4: nhãn "With grown-ups" · "Cùng người lớn" như #7 tới #9 |
| Việt Nam trong ví dụ | Vietnam | nước ta | Câu ví dụ VI: "ở nước ta" |

**Tên riêng đã dùng trong chủ đề** (bài sau dùng lại đúng cách viết):

| EN | VI | Bài |
| --- | --- | --- |
| Amazon · Andes | sông A-ma-dôn · dãy An-đét | 1, 3 (sông A-ma-dôn); 7 (dãy An-đét) |
| Mekong | sông Mê Kông (châu thổ ở nước ta: sông Cửu Long) | 1, 3 |
| Nile · Egypt | sông Nin · Ai Cập | 1, 3 |
| Red River | sông Hồng | 1, 3 |
| Iguazu Falls · South America | thác I-goa-xu · Nam Mỹ | 2 |
| Victoria Falls · Africa | thác Vích-to-ri-a · châu Phi | 2 |
| Dray Nur | thác Đray Nur (Tây Nguyên) | 2 |
| Grand Canyon · Colorado River | Hẻm núi lớn · sông Cô-lô-ra-đô | 2, 3 |
| Tu San Canyon · Nho Que River | hẻm Tu Sản · sông Nho Quế (Hà Giang) | 2 (chỉ chữ ví dụ; ảnh là hẻm Verdon) |
| Crater Lake · USA | hồ Crây-tơ · Mỹ | 4 |
| Bien Ho · Pleiku | Biển Hồ · Plây-cu | 4 (chỉ ví dụ hai ô Hồ hình thành thế nào; không ở nhãn, quiz, ảnh) |
| Great Lakes · North America | Ngũ Đại Hồ · Bắc Mỹ | 4 |
| Lake Baikal · Russia | hồ Bai-can · Nga | 4 |
| Ba Be Lake | hồ Ba Bể | 4 (chỉ chữ ví dụ; ảnh là hồ A-lát-xca) |
| Everglades | vùng Ê-vơ-glây | 4 |
| Tram Chim | Tràm Chim (Đồng Tháp) | 4 |
| Alps | dãy An-pơ | 5, 6 |
| Sahara | sa mạc Xa-ha-ra | 5 |
| Himalayas · Patagonia | Hi-ma-lay-a · Pa-ta-gô-ni-a | 6 |
| Amazon | sông A-ma-dôn (cá heo sông) | 7 |
| Australia | Ô-xtrây-li-a (thú mỏ vịt) | 7 |

- Bài 5 có thêm tên ở dòng `>` và brief (Mê-hi-cô, Li-bi, An-giê-ri); không nêu tên Phong Nha, xê-nốt trong chữ bé nghe. Sông "Mê Kông" viết như bài 1–4 (*Đại dương* bài 2 viết "Mê Công"; nghe thử TTS).
- **Không dùng:** thác Bản Giốc (Quyết định 10); tên biển ở nơi sông đổ ra (chỉ nói "ra biển"); tên nước có nguồn sông Mê Kông.
- **Đọc bằng máy:** nghe thử mọi tên riêng ở bảng trên (VI và EN); VI "phù sa", "châu thổ", "hẻm núi", "hõm nước", "mạch nước", "vùng ngập nước", "lau sậy", "sếu đầu đỏ".
- Chuỗi VI không chữ số, không ký hiệu, không viết tắt, không dấu "—".

### Ranh giới với các nhóm khác (SK-068 mục C)

| Ý | Đã dạy ở đâu | #10 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Sông dài, nước chảy; hồ nước đứng yên | Explorer *Núi, sông và biển* bài 4 (`river_water_still`) | Bài 1 ô đầu nhắc; bài 1 nước từ cao xuống thấp, từ nguồn ra biển; bài 4 ô đầu nhắc hồ | |
| Đồng bằng gần sông lớn | Explorer *Núi, sông và biển* bài 3 | Bài 3 ô đầu nhắc; sông bồi đồng bằng, châu thổ | Trồng lúa: #11 bài 4 |
| Xói mòn, bãi đất mới ở cửa sông | *Đá bị bào mòn* (ý chính ba, câu q4) | Bài 2: nước khoét đá thành thác, hẻm núi; bài 3: lắng, châu thổ, mùa nước lên | "Xói mòn", "phong hoá" chỉ nhắc |
| Đất phù sa | *Các loại đất ở Việt Nam* | Bài 3: phù sa từ đâu, bồi ra sao | |
| Đá cứng, đá mềm; đá thấm nước | *Đá nào cứng hơn*, *Đá nào thấm nước* | Bài 2 (bậc thác, câu q3); bài 5 (nước đi trong đá) | |
| Đất lắng thành lớp trong lọ nước | *Đất gồm những gì* | Bài 3 câu q4 (lọ nước bùn để yên) | |
| Nước thấm qua đất, thí nghiệm công bằng | *Nước thấm qua đất nào nhanh hơn* | Bài 5 ô đầu nhắc; không làm lại thí nghiệm | |
| Hang | Explorer *Hang động*; *Đá bị bào mòn* thẻ Phong Nha | Bài 5 một câu: nước ngầm khoét đá vôi thành hang | Nhũ đá: Scientist #3 |
| Mưa, mây là giọt nước | *Nắng, mưa, gió, mây* | Bài 1 câu w3; bài 6 ghép vào vòng | |
| Lũ, hạn; mưa xa làm sông dâng | *Lũ lụt và hạn hán*, *Sạt lở đất và lũ quét* | Bài 1, 3 không dạy lũ | |
| Bay hơi, ngưng tụ, sương, mây, băng tuyết | #9 bài 3, 5, 6, 7 | Bài 6 ghép thành vòng, gọi tên | |
| Băng tan thành suối | #9 bài 7 (một câu) | Bài 1 câu w1, ý chính một | |
| Sông mang muối ra biển | *Vì sao nước biển mặn?* | Bài 1 một câu (ví dụ ô Xuôi về biển) | Hoà tan: không dạy |
| Đầm lầy, rừng ngập mặn | Explorer *Rừng ngập mặn và đầm lầy* (`swamps_have_no_life`) | Bài 4: vùng ngập nước giữ nước, chim di cư | Cây thích nghi: #11 bài 9 |
| Di cư | *Cá voi và rùa biển đi xa* (`migrate`) | Bài 4 (từ core), bài 7 | |
| Núi lửa | *Núi lửa* | Bài 4: hồ trong miệng núi lửa cũ; bài 2, 3 lựa chọn sai, món kệ | |
| Sông băng | #9 bài 7 | Bài 4: sông băng khoét chỗ trũng thành hồ | |
| Cá thở mang, ếch thở qua da; vòng đời ếch, chuồn chuồn | *Hô hấp* bài 4; Explorer *Cá và lưỡng cư*, *Con vật đổi hình dạng* | Bài 7: ô đầu nhắc (Gills and skin); nơi sống ở nước ngọt, nước xiết và nước lặng; một câu "lúc nhỏ sống dưới nước" | Vòng đời đủ giai đoạn: Explorer; lưới thức ăn, loài nguy cấp: #14 |
| Ô nhiễm, đập, thuỷ điện, hút cát, khai thác nước ngầm, đê, kênh | Không | **Không** | #14 bài 4–6 |

### Chữ cấm trong chữ bé nghe

EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú, mục Tiêu đề của file này (SK-068 mục B luật 4):
- để #14 (Quyết định 9): "pollution", "ô nhiễm", "rubbish", "trash", "rác", "dam", "đập", "hydropower", "thuỷ điện", "reservoir", "hồ chứa", "sand mining", "hút cát", "khai thác", "subsidence", "sụt lún", "endangered", "nguy cấp", "climate change", "biến đổi khí hậu", "nước biển dâng", "xâm nhập mặn";
- mức hiểu, để Scientist: "aquifer", "tầng chứa nước", "tầng ngậm nước", "water table", "mực nước ngầm", "transpiration", "thoát hơi nước", "deposition", "bồi tụ", "particle", "phân tử", "pressure", "áp suất", "dissolve", "hoà tan";
- "precipitation" (Quyết định 6);
- "water cycle", "vòng tuần hoàn" ở **bài 1–5** (Quyết định 5);
- "steam";
- ngoài ô "Cùng người lớn": "drown", "đuối nước", "chết đuối";
- pháp lý (SK-058): "map", "bản đồ", "Biển Đông", "Hoàng Sa", "Trường Sa"; thác Bản Giốc.
- Thêm cho bài 1, 3: "flood", "lũ" (mục C: không dạy lũ ở hai bài này). Bài 1–4 viết EN "rainy season" thay "high-water season".

### An toàn (SK-068 mục D, G3)

- **Bài 2 (bắt buộc):** ô "Cùng người lớn" (`explore_grown_up`, nhóm cuối của khối `explore`, màu `nau_dat`). Câu chính đúng câu gợi ý của ticket: "Stay back from waterfall edges. Wet rocks are slippery." · "Đứng xa mép thác nhé. Đá ướt trơn lắm." Ba ví dụ: đá rêu bên nước rất trơn; hõm nước dưới chân thác rất sâu; đi trên lối đi cùng người lớn.
- **Bài 4 (bắt buộc):** ô "Cùng người lớn" (như trên). Câu chính: "Go near lakes only with a grown-up." · "Chỉ ra gần hồ cùng người lớn nhé." Ba ví dụ: mép hồ có bùn mềm, lún chân; nước có thể sâu bất ngờ; ngắm chim từ lối đi, không ra sát mép nước.
- Bài 1, 3, 5, 6, 7 không có ô an toàn.
- Không câu Khởi động, Quiz nào hỏi về an toàn, bơi, lội, đuối nước.
- Hình ô "Cùng người lớn": giấy cắt style E, người lớn (áo gỉ đồng) và bạn nhỏ (áo đỏ son) vẽ từ phía sau, đứng trên lối đi xa mép nước; không vẽ trẻ lội, bơi, đứng mép thác, mép hồ.

### Quy ước hình (SK-068 mục E)

1. **Ảnh thật trước.** Giấy phép CC0, PD, PDM, CC BY có ghi công; loại BY-SA, NC, ND, NoC-US, ảnh AI tạo sinh, Pinterest, rawpixel. Mở trang gốc từng ảnh. USGS, NPS, NOAA, NASA, U.S. Fish and Wildlife Service: đọc dòng credit.
2. **Hình vẽ mới là giấy cắt style E** (lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn). Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-068)". **Không mũi tên, không chữ, không số.** Đường đi của nước thể hiện bằng chuỗi khung cùng cảnh, dải giấy mảnh khép kín (không đầu mũi tên). Hơi nước không nhìn thấy: không vẽ làn khói.
3. **Một câu, một kệ: một kiểu hình.** Ảnh đen trắng, gần đơn sắc, hình cắt nền studio là kiểu khác ảnh màu ngoài trời. Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại. Ở bài 1–4: câu q4 mỗi bài toàn giấy cắt; câu q3 bài 2 toàn ảnh mẫu đá cắt rời trên nền trắng ngà có bóng mềm (ba-dan thành hình ghép tách nền 25/11); câu w2 bài 3 là giấy cắt (câu một hình); mọi câu, mọi kệ khác toàn ảnh chụp ngoài trời. Không dùng lại hình vẽ nét cũ của #1–#6 trong câu, kệ toàn ảnh chụp (câu w2 bài 2 dùng `explore_forces` nét cũ: câu một hình, không trộn; PM chốt 24/11 giữ).
4. **Luật ảnh 1–12** của `content/TEMPLATE.md` (đoạn "Khung ảnh, ghép ý chính, nguồn ảnh"; luật 9–12 thêm ở SK-068 mục G): cạnh dài từ sáu trăm điểm ảnh; một ảnh tối đa ba chỗ trong một bài; một ảnh không vừa là lựa chọn câu này vừa là thẻ câu khác; hai đáp án đúng không trông giống nhau; cặp ảnh so sánh cùng cảnh hay chuỗi khung giấy cắt; không bàn tay, không người làm chủ thể; không vật có nhãn, chữ; ảnh đúng khoa học; ảnh mượn xem lại như ảnh mới; một ảnh không hiện hai lần trong một lượt quiz; `alt` khớp ảnh thật.
5. **Không dùng:** bản đồ, quả địa cầu, ảnh vệ tinh hay ảnh từ vũ trụ thấy Đông Nam Á (kể cả châu thổ Mê Kông, sông Hồng; Quyết định 11); đập, nhà máy thuỷ điện, kênh bê tông, đê, tàu hút cát, giếng khoan, ống bơm, rác, nước bẩn, cá chết; thuyền du lịch, thuyền chở khách, nhà ven sông, cầu làm chủ thể; người câu cá, tắm, bơi, chèo thuyền, đứng mép thác; lũ ngập nhà, người; con vật bị bắt, trong bể nuôi, trong lưới, trên tay người; hình có chữ, số, nhãn, logo, watermark.

**Danh sách hình giấy cắt** (designer ghi lại ở "Ghi chú designer" của ticket; dòng bài 5–7 gom từ ghi chú biên tập viên bài 5–7):

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 1 | `q4` | Hình câu hỏi câu q4 (4:3): đỉnh núi phủ tuyết dưới trời xanh, vài dải mây; chưa thấy suối, sông, biển | — |
| 1 | `q4_source`, `q4_streams`, `q4_plain`, `q4_mouth` | Bốn thẻ dọc khoảng 0,72:1, **cùng một phong cảnh** (cùng trời, núi tuyết, sườn rừng, đồng bằng, biển), chỉ khác nước đã đi tới đâu: suối mảnh dưới bãi tuyết; hai suối gặp nhau; sông uốn qua đồng bằng; sông ra biển, nước loang ra. Nước một màu gỉ đồng ở mọi thẻ (vẽ lại 25/11, tester vòng 2). Không bản đồ, mũi tên, người, thuyền, nhà | — |
| 2 | `explore_steps` | Ô Học, 1024 vuông, lát cắt nhìn ngang một thác: lớp đá cứng sẫm trên nhô ra như mái hiên, lớp đá mềm nhạt dưới bị khoét lõm, nước đổ xuống hõm nước chàm, vài hòn đá vỡ dưới hõm. Biên tập thêm (ticket chưa ghi) | Từ `wear_away` (bản 4:3) |
| 2 | `explore_grown_up` | Ô "Cùng người lớn": vách đá có rừng trên mép, thác đổ xuống hõm nước ở xa; người lớn nắm tay bạn nhỏ trên lối đất xa mép nước, vẽ từ phía sau | — |
| 2 | `q4` | Hình câu hỏi câu q4 (4:3): cận cảnh vách đá nhiều lớp màu, không thấy sông | — |
| 2 | `q4_shallow`, `q4_deeper`, `q4_deep` | Ba thẻ dọc khoảng 0,72:1, cùng cảnh: sông chảy trên vùng đất cao phẳng; sông khoét thành thung lũng, lộ hai, ba lớp đá; hẻm rất sâu, nhiều lớp đá, sông mảnh dưới đáy | — |
| 3 | `w2` | Hình câu Khởi động w2 (4:3, thêm 25/11, tester vòng 2): ruộng đất đỏ vừa cày dưới một ngọn núi lửa cũ thấp, tròn, phủ cỏ (ảnh đất đỏ mượn dưới sáu trăm điểm ảnh) | — |
| 3 | `q4` | Hình câu hỏi câu q4 (4:3): khúc sông nước nâu giữa hai bờ cỏ, không lọ | — |
| 3 | `q4_cloudy`, `q4_settling`, `q4_clear` | Ba thẻ dọc khoảng 0,72:1, cùng một lọ thuỷ tinh không nhãn, không nắp, trên tảng đá bên bờ sông: cả lọ nâu đục; nửa trên nhạt, nửa dưới đậm; trong hẳn, lớp cát rồi lớp bùn dưới đáy. Không tay, không vạch đo | `q4_clear`: từ `settle` (bản 4:3) |
| 4 | `explore_grown_up` | Ô "Cùng người lớn": hồ có vịt ở xa, bờ lau sậy, bãi cỏ, người lớn và bạn nhỏ trên lối đi khô xa mép nước, vẽ từ phía sau | — |
| 4 | `q4` | Hình câu hỏi câu q4 (4:3, khung ngang nhìn xa): cả vùng ngập nước có lau sậy, một con cò, dòng suối chảy ra ở mép; mực nước vừa | — |
| 4 | `q4_full`, `q4_lower`, `q4_pools` | (SK-169: nay là ba lựa chọn ngang 5:2 của câu `single_choice`, cắt riêng bản từ hình dọc cũ.) Ba thẻ dọc khoảng 0,72:1, cùng cảnh, **cùng màu nền trời** (25/11, tester vòng 2): mây mưa, nước đầy quá chân lau sậy, suối ra to; trời quang, nước thấp, lộ bùn, suối vẫn chảy; nắng gắt, còn vài vũng, suối mảnh vẫn chảy. Biên tập thêm (ticket chưa ghi; bài này đủ ảnh thật cho ba cách hồ hình thành nên không vẽ sơ đồ đó) | — |
| 5 | `explore_soak` | Ô Học, lát cắt sườn đồi = mẫu `mau.nuoc-ngam.jpg` (đã duyệt): mưa trên đỉnh đồi, nước đang thấm qua đất mặt, lớp cát ngấm nước, đá gốc có khe, mạch nước trồi ở chân đồi; giữ rõ mưa và nước đang thấm, phần dưới nhạt | Từ `soak` (bản 4:3); bài 6 câu w1 |
| 5 | `explore_groundwater` | Ô Học, cùng lát cắt, thêm vòng phóng to (đĩa giấy nổi) hạt cát tròn sát nhau, nước gỉ đồng lấp khe; **không hồ ngầm** | Từ `groundwater` (bản 4:3) |
| 5 | `vocab.spring` (4:3) | Thêm 25/11 (tester vòng 2, thay ảnh Cave Spring không thấy nước): phóng to chân đồi của lát cắt, lớp cát ngấm nước gặp sườn dốc, nước chảy ra thành suối | Bài 1 từ `spring` |
| 5 | `vocab.well` (4:3) | **PM chốt 24/11 đổi từ ảnh sang giấy cắt:** nhìn từ trên miệng giếng đá tròn xuống mặt nước tối có mảng trời phản chiếu, cỏ quanh; không người, gầu, ống | — |
| 5 | `q4` | Hình câu hỏi câu q4 (4:3): cùng lát cắt, bản trung tính, không mưa, không chấm sáng | — |
| 5 | `q4_rain`, `q4_soak`, `q4_deep`, `q4_spring` | Bốn thẻ dọc khoảng 0,72:1, cùng lát cắt, một nhóm chấm nước sáng gỉ đồng đổi chỗ: trên đỉnh đồi, trong đất mặt, sâu trong lớp cát, ra mạch nước | — |
| 6 | `explore_cycle` | Ô Học, cảnh toàn có dải giấy khép kín không đầu = mẫu `mau.vong-tuan-hoan.jpg` (đã sửa dải 24/11) | Từ `water_cycle` (bản 4:3) |
| 6 | `explore_evaporate` | Ô Học, khung một (Mặt Trời, biển lấp lánh, không làn khói), vẽ lại mẫu `mau.vong-tuan-hoan-1-bay-hoi.jpg` ở khổ 1024 vuông | Từ `evaporate` (bản 4:3) |
| 6 | `q4` | Hình câu hỏi câu q4 (4:3): cảnh toàn không dải giấy, mọi chặng nhạt như nhau | — |
| 6 | `q4_sea`, `q4_cloud`, `q4_fall`, `q4_river` | Bốn thẻ = bốn mẫu `mau.vong-tuan-hoan-1…4-*.jpg` (768×1024), **cùng màu nền trời** (vẽ lại 25/11, tester vòng 2: thẻ đầu không còn nền kem); `prompt` cố định chỗ bắt đầu "Start at the sea" (Quyết định 7) | — |
| 7 | — | Không có hình giấy cắt; mọi câu, mọi kệ toàn ảnh chụp | — |

- Designer đợt 2 (24/11) đã vẽ đủ bốn mươi mốt hình giấy cắt theo bảng trên (`content/images/own/song-ho-va-vong-tuan-hoan-nuoc/<slug>.<khoá>.jpg`; bài 6 bốn thẻ q4 và cảnh toàn thêm hồ nhỏ, vũng nước). Designer sửa theo tester vòng 2 (25/11): vẽ thêm bài 3 `w2`, bài 5 `vocab.spring`; vẽ lại chuỗi q4 bài 1, 3, 4, 5, 6 và từ `settle`.
- Câu q4 bài 5, câu q4 bài 6 toàn giấy cắt; mọi câu, mọi kệ khác của bài 5–7 toàn ảnh chụp. Bài 7 câu q4 `picture_bar_chart`: hình ở ba cột, lựa chọn không có hình (PM chốt 24/11, mục Kế hoạch bảy bài).

- File giấy cắt: `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/<slug bài>.<khoá hình>.jpg`; script `design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/` (bộ mảnh dùng lại `design/illustrations/nuoc-doi-dang/`, `dai-duong/`, `he-mat-troi/`).

### Hình dùng chung (gốc ở bài 1–4, để bài 5–7 dùng lại)

Dùng lại thì brief viết "Dùng lại hình `<key>` ở bài `song-ho-va-vong-tuan-hoan-nuoc/<slug bài>`." và chép `alt` dưới đây. Không dùng lại ảnh ô Học của bài 1–4 làm ô Học bài 5–7 (luật ảnh 11).

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `explore_recall` · bài 1 | Sông uốn khúc qua đồng cỏ, rừng (Costa Rica, ảnh máy bay) | A river winding through green fields and forest · Dòng sông uốn khúc qua đồng cỏ và rừng xanh |
| `explore_source` · bài 1 | Đầu nguồn suối McCarthy, A-lát-xca (ảnh máy bay) | Snowy, icy peaks above a valley where a creek begins · Đỉnh núi tuyết, băng trên thung lũng sỏi, nơi một con suối bắt đầu |
| `explore_join` · bài 1 | Sông Alatna gặp sông Koyukuk, A-lát-xca | Two rivers meeting and winding across a green valley · Hai con sông gặp nhau, uốn khúc qua thung lũng xanh |
| `explore_downhill` · bài 1 | Cửa sông Rakaia, Niu Di-lân (ảnh máy bay) | A wide, braided river spreading into the blue sea · Dòng sông rộng nhiều nhánh loang ra biển xanh |
| `tray_spring` · bài 1 | Niagara Springs, Idaho: nước ngầm tuôn ra giữa sườn dốc phủ rêu (thay Cave Spring 25/11). Bài 5 `q1_spring` cùng ảnh (mục riêng 5:2, `alt` riêng không lộ đáp án) | Spring water gushing out of a mossy hillside · Nước mạch tuôn ra từ sườn đồi phủ rêu |
| `tray_lake_end` · bài 1 | Sông Hurricane đổ vào hồ Superior | A small river running over rocks into a big lake · Con sông nhỏ chảy qua đá đổ vào một hồ lớn |
| `q3_rain` · bài 1 | Dông trên hồ Yellowstone, màn mưa rõ (thay "Rain shower in the distance" 25/11). Bài 6 hình câu q6 cùng ảnh (mục riêng 4:3) | Heavy rain falling from dark clouds over a lake · Mưa nặng hạt rơi từ mây đen xuống mặt hồ |
| `q3_waves` · bài 1 | Sóng vỗ bãi đá, Crete | Waves breaking on a stony beach · Sóng vỗ vào bãi biển có đá |
| `explore_recall` · bài 2 | Nước trong chảy qua đá tròn nhẵn | Clear water flowing over smooth, round stones · Nước trong chảy qua những hòn đá tròn nhẵn |
| `explore_waterfall` · bài 2 | Thác I-goa-xu phía Ác-hen-ti-na, Martin St-Amant (thay ảnh có cầu, người 25/11); `q1_falls` mục riêng 5:2 giữ `alt` "Many waterfalls pouring over cliffs in a forest" | Many waterfalls pour over cliffs into a forest river · Nhiều dòng thác đổ qua vách đá xuống sông giữa rừng |
| `explore_canyon` · bài 2 | Hẻm núi lớn từ Plateau Point | A deep canyon with a green river far below · Hẻm núi sâu, dòng sông xanh tít dưới đáy |
| `tray_gorge` · bài 2 | Hẻm Verdon, Pháp (thay Tu Sản; không gọi tên Tu Sản) | A narrow, deep gorge with a river far below · Hẻm núi hẹp, sâu, dòng sông tít dưới đáy |
| `cliff` · bài 2 | Vách đá bên sông Loup, Pháp | A tall rock cliff above a river and gravel bank · Vách đá cao bên sông có bãi sỏi |
| `explore_recall` · bài 3 | Sông I-goa-xu nước nâu, ảnh máy bay | A wide, muddy brown river between green forests · Dòng sông rộng nước nâu đục giữa rừng xanh |
| `explore_settle` · bài 3 | Khúc sông cong có bãi bồi, A-lát-xca | A river bend with a pale sandbank on the inside · Khúc sông cong có bãi cát bồi nhạt màu ở bờ trong |
| `explore_high_water` · bài 3 | Rừng ngập theo mùa, Bra-xin | Muddy water spreading into a green forest · Nước bùn nâu tràn vào rừng xanh |
| `explore_delta` · bài 3 | Châu thổ Wax Lake, Mỹ (ảnh máy bay, khung dọc) | A brown river splitting into many branches at the sea · Sông nâu chia nhiều nhánh khi ra tới biển |
| `explore_recall` · bài 4 | Hồ Lower Twin, A-lát-xca (thay `Lake in Glacial Valley` 25/11; không gọi tên Ba Bể) | A long lake in a valley between mountains · Hồ dài nằm trong thung lũng giữa núi |
| `explore_hollow` · bài 4 | Hồ Crây-tơ (`alt` rút còn chín từ 25/11) | A deep blue lake inside a round, rocky rim · Hồ xanh thẫm nằm trong vành đá tròn |
| `explore_sponge` · bài 4 | Đồng cỏ ngập Ê-vơ-glây | Tall grass in shallow water with a thin channel · Cỏ cao mọc trong nước nông, có lạch nước nhỏ |
| `explore_birds` · bài 4 | Đàn sếu đồi cát, Sherburne (thay đàn cò 25/11); `q1_wetland` mục riêng 5:2, `alt` "Many cranes standing in shallow wetland water" | A big flock of cranes resting in a shallow wetland · Đàn sếu lớn nghỉ chân trong vùng ngập nước nông |
| `q1_peaks` · bài 4 | Núi Denali, NPS, cắt 5:2 bỏ mây (thay ảnh hoa tím nhoè 25/11). Bài 6 `q1_peaks` cùng ảnh | Snowy, icy mountain peaks above a green forest · Đỉnh núi phủ tuyết, băng trên rừng cây xanh |
| `tray_glacier_lake` · bài 4 | Hồ dưới sông băng Skilak, A-lát-xca | A grey-green lake with ice chunks below a glacier · Hồ xanh xám có tảng băng nhỏ dưới chân sông băng |
| `tray_oxbow` · bài 4 | Hồ cong cạnh sông uốn khúc, Tây Xi-bia (ảnh máy bay; PM chốt giữ) | A curved, heart-shaped lake beside a winding river · Hồ cong hình trái tim cạnh dòng sông uốn khúc |
| `tray_bien_ho` · bài 4 | Maar West Ukinrek, A-lát-xca (thay Biển Hồ; nhãn "hồ nhỏ nước đục"); hình ghép đã xoá hai bóng người 25/11 | A small muddy lake in a bare, rocky bowl · Hồ nước đục nhỏ trong một lòng chảo đất đá trơ trụi |
| `q2` · bài 4 | Ao Crosagny, Pháp (thay `Water lily pads ponds` 25/11). Bài 7 `q3_pond` cùng ảnh (mục riêng 5:2) và nửa dưới hình ghép `explore_fast_still` | A pond covered in water lily leaves, with reeds · Ao phủ đầy lá súng, có lau sậy quanh bờ |
| `marsh` · bài 4 | Đầm cỏ nến mùa thu, chụp qua hàng cây | Brown reeds and cattails in a marsh, seen between trees · Đầm lau sậy, cỏ nến màu nâu nhìn qua hàng cây |
| `vocab.spring` · bài 5 (giấy cắt) | Chân đồi của lát cắt nước ngầm, nước chảy ra thành suối (thêm 25/11). Bài 1 từ `spring` dùng lại | A cut-away hill with water flowing from its foot · Sườn đồi cắt ngang, nước chảy ra ở chân đồi |

- Chỗ dùng chung trong chủ đề (sau tester vòng 2, 25/11): bài 4 `explore_sponge` → bài 5 câu w1, hình câu q3; ảnh Niagara Springs bài 1 `tray_spring` → bài 5 `q1_spring` (mục riêng); ảnh mưa Yellowstone bài 1 `q3_rain` → bài 6 hình câu q6 (mục riêng); ảnh Denali bài 4 `q1_peaks` → bài 6 `q1_peaks`; ảnh ao Crosagny bài 4 `q2` → bài 7 `q3_pond` và hình ghép `explore_fast_still`; giấy cắt bài 5 `vocab.spring` → bài 1 từ `spring`; bài 5 `explore_soak` → bài 6 câu w1; bài 5 `explore_oasis` → bài 7 câu w3. Cave Spring không còn dùng ở đâu; bài 5 `tray_seep`, `q2_groundwater` là ảnh Lost Maples riêng; bài 5 `explore_spring`, `tray_spring_pool` là hồ mạch Blautopf (Đức), không dùng chung với bài 1.
- `alt` cả bảng đã sửa 25/11 theo cột "câu tả ảnh thật" của designer đợt 2 và designer sửa theo tester vòng 2 (luật ảnh 12); `alt` lựa chọn không lộ đáp án (ví dụ bài 4 `tray_bien_ho`, `q3_crater` không nói "núi lửa", bài 5 `q1_spring` không nói "spring", "underground").

### Ghép ý chính với ô Học (`KeyPointPictures.match`)

Đã tính tay theo bốn bước của `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift` (chữ thường; bỏ từ hai chữ cái trở xuống và từ dừng; cắt đuôi `ies`/`es`/`s`/`ed`/`ing`; cắt `e` cuối khi còn hơn ba chữ). Điểm tính trên nhãn cộng câu chính của ô. Cột "own" là điểm của ý chính với ô đứng cùng thứ tự (ô thứ i), ô của ý phải hơn điểm này. Bài 1–4: câu chính của mỗi ô dùng đúng nguyên câu ý chính.

| Bài | Ý 1 → ô (điểm; own) | Ý 2 → ô (điểm; own) | Ý 3 → ô (điểm; own) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 1 | Where rivers begin (river, begin, high, spring, melt, snow, rain = 7; own 1: river với ô Rivers flow) | Streams join (small, stream, join, together, mak, big, river = 7; own 1: river) | Downhill to the sea (river, water, always, flow, downhill, end, sea, lak = 8; own 1: river; ô Rivers flow 3) | Rivers flow |
| 2 | Waterfalls (waterfall, river, drop, cliff = 4; own 1: river với ô Water moves rock) | Soft and hard rock (water, wear, away, soft, rock, faster, hard, mak, step, waterfall = 10; own 1: waterfall) | Canyons (slowly, river, cut, deep, valley, call, canyon = 7; own 0; SK-155 đổi câu) | Water moves rock, With grown-ups |
| 3 | Settling (river, slow, sand, mud, settl = 5; own 1: river với ô Carried away) | Rainy season (nhãn đổi từ High water, vòng 2 09/12: rainy, season, river, spill, bank, leav, new, silt, plain = 9; own 1: river) | Deltas (river, mouth, silt, build, new, land, call, delta = 8; own 3: river, silt, new; SK-155 đổi câu) | Carried away |
| 4 | How lakes form (lak, fill, low, hollow, land, glacier, volcano, river, mak = 9; own 2: lak, land với ô Lakes and swamps) | Like a sponge (land, shallow, water, soak, rain, spong, call, wetland = 8; own 1: land; SK-155 đổi câu) | Resting birds (migrat, bird, stop, wetland, rest, feed = 6; own 1: wetland) | Lakes and swamps, With grown-ups |
| 5 | Soaking in (ô 2; 7; ô Sand and clay 2) | Groundwater (ô 3; 9; ô Soaking in 2, ô Springs 4) | Springs (ô 5; 9; ô Groundwater 4, ô Oasis 2) | Sand and clay, Oasis |
| 6 | Evaporating (ô 2; 9; ô Vapour and drops 2) | Clouds and rain (ô 3; 8; ô Vapour and drops 3) | The water cycle (ô 5; 12; ô Evaporating 3) | Vapour and drops, Three forms |
| 7 | Fresh water (ô 2; 7; ô Along the banks 2, ô Gills and skin 0) | Young in water (ô 3; 9; ô Fresh water 1) | Fast or still (ô 5; 8; ô Fresh water 1) | Gills and skin, Along the banks |

- Dòng bài 5–7 (SK-155 vòng 2, 09/12): ô ghép là ô 2, 3, 5 (ios-dev đổi `QuizWaveOneTests`, `KeyPointPicturesTests`); điểm tính tay, trong ngoặc là ô gần nhất; mỗi ý chính trùng nguyên câu chính ô của nó. Bài 7 ý 1 đổi chữ ("River, lake and pond water is not salty. We call it fresh water."); chạy `validate --key-points` xác nhận.
- Dòng gần "yếu" nhất ở bài 1–4: bài 1 ý 3 chung ba từ với ô Rivers flow (river, water, flow), ô đúng tám từ; bài 2 ý 2 chung ba từ với ô Water moves rock (water, rock, away) và hai từ với ô With grown-ups (waterfall, rock), ô đúng mười từ; bài 3 ý 3 chung hai từ với ô High water. Ô đúng của mỗi ý bốn điểm trở lên. Nhờ ios-dev hay tester chạy `kp.py` xác nhận.

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" là năm tới mười bài trước; "rất xa" là hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #9 có sáu mươi bài đang chơi (5, 5, 4, 4, 5, 14, 8, 8, 7), nên bài 1 của chủ đề này là bài thứ sáu mươi mốt; bài 5, 6, 7 là bài thứ sáu mươi lăm, sáu mươi sáu, sáu mươi bảy. Vị trí hay dùng: *Nắng, mưa, gió, mây* thứ 19, *Giông, sấm và sét* 20, *Mùa mưa bão* 21, *Lũ lụt và hạn hán* 22, *Sạt lở đất và lũ quét* 23; *Đá và đất* bài 1 tới 14 thứ 24 tới 37 (*Đá nào cứng hơn* 26, *Đá nào thấm nước* 28, *Đá bị bào mòn* 29, *Đất gồm những gì* 31, *Các loại đất ở Việt Nam* 32, *Nước thấm qua đất* 34, *Dưới lớp đất là gì* 35); *Hệ Mặt Trời* 38 tới 45; *Đại dương* 46 tới 53 (*Vì sao nước biển mặn?* 47, *Cá voi và rùa biển* 51); *Nước đổi dạng* 54 tới 60 (*Băng tan* 56, *Nước bay hơi* 58, *Sương, mây* 59, *Băng ở hai cực* 60).

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao` (hôm trước), TF "Melting glacier ice can run into streams." · Đúng | `nuoc-doi-dang/bang-tan-nuoc-dong-bang` (năm bài, khoảng một tuần), TF "Ice stays hard, even when it gets warm." · Sai | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (bốn mươi hai bài, rất xa), TF "Rain is water that falls from clouds." · Đúng |
| 2 | bài 1 (hôm trước), TF "Many small streams join to make a big river." · Đúng | `da-va-dat/da-bi-bao-mon-theo-thoi-gian` (ba mươi ba bài, rất xa), TF "Rocks stay exactly the same forever." · Sai | `da-va-dat/da-nao-cung-hon` (ba mươi sáu bài, rất xa), TF "Chalk is a soft rock." · Đúng |
| 3 | bài 2 (hôm trước), TF "Water wears away soft rock faster than hard rock." · Đúng | `da-va-dat/cac-loai-dat-o-viet-nam` (ba mươi mốt bài, rất xa), TF "Red soil is made by rivers." · Sai | bài 1 (hai bài), TF "River water always flows downhill." · Đúng |
| 4 | bài 3 (hôm trước), TF "When a river slows, its sand and mud settle." · Đúng | `dai-duong/ca-voi-va-rua-bien-di-xa` (mười ba bài), TF "Sea turtles spend their whole lives on the beach." · Sai | `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao` (bốn bài), TF "A glacier is thick ice that slides slowly downhill." · Đúng |
| 5 | bài 4 (hôm trước), TF "After rain, a wetland lets all its water rush away." · Sai | `nuoc-doi-dang/khong-khi-o-quanh-ta` (mười bài, khoảng một tuần), TF "Dry soil has tiny gaps full of air." · Đúng | `da-va-dat/da-nao-tham-nuoc` (ba mươi bảy bài, rất xa), TF "Water can never soak into any kind of rock." · Sai |
| 6 | bài 5 (hôm trước), TF "Rain that soaks into the ground is gone for good." · Sai | `nuoc-doi-dang/suong-may-va-giot-nuoc` (bảy bài, khoảng một tuần), TF "Clouds are tiny drops made from invisible water vapour." · Đúng | `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (bốn mươi bốn bài, rất xa), TF "Rain in the mountains runs down rivers to other places." · Đúng |
| 7 | bài 6 (hôm trước), TF "On a cold day, the water cycle stops." · Sai (hỏi ý sáu Oak, ô Evaporating ví dụ một) | bài 1 (sáu bài, khoảng một tuần), TF "River water comes from rain, melting snow and springs." · Đúng (**hỏi lại câu "Em nghĩ sao?" bài 1**) | bài 5 (hai bài), TF "Most groundwater is a big lake inside a cave." · Sai |

- Cả chủ đề đủ ba mốc: "hôm trước" (mọi bài câu w1), "khoảng một tuần" (bài 1 w2, bài 5 w2, bài 6 w2, bài 7 w2), "rất xa" (bài 1 w3, bài 2 w2, w3, bài 3 w2, bài 5 w3, bài 6 w3).
- Mọi câu trỏ bài Discoverer (`recall_from.kind: lesson`), không câu nào trỏ Explorer. Bài 7 (bài ôn) chỉ ôn trong chủ đề, như #9 bài 7.
- Bài được ôn dạy đúng ý câu ôn: *Băng ở hai cực* ô `explore_glacier` (câu chính và ví dụ ba); *Băng tan* ô `explore_melt`; *Nắng, mưa, gió, mây* ô `explore_rainy` (đúng nguyên câu); *Đá bị bào mòn* ô `explore_forces`; *Đá nào cứng hơn* ô `explore_soft` (ví dụ chalk); *Các loại đất ở Việt Nam* ý chính hai; *Cá voi và rùa biển* ý chính ba (đúng nguyên câu); bài 1, 2, 3 của chủ đề này.
- Bài 6 lệch gợi ý ticket: "rất xa" trỏ *Lũ lụt và hạn hán* (bốn mươi bốn bài), không trỏ *Nắng, mưa, gió, mây* (bốn mươi bảy bài, ngoài mốc). Ý "mây là giọt nước" ôn qua câu w2 (*Sương, mây*).

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w1 "Melting glacier ice can run into streams." | Đúng |
| 1 | w2 "Ice stays hard, even when it gets warm." | Sai |
| 1 | w3 "Rain is water that falls from clouds." | Đúng |
| 1 | q5 "Two streams meet. Now the river has more water." | Đúng |
| 1 | q6 `rivers_come_from_sea` "Rivers flow into the sea. So river water comes from the sea." | Sai |
| 2 | w1 "Many small streams join to make a big river." | Đúng |
| 2 | w2 "Rocks stay exactly the same forever." | Sai |
| 2 | w3 "Chalk is a soft rock." | Đúng |
| 2 | q5 "A river can cut a deep canyon in one year." | Sai |
| 2 | q6 `water_too_soft_to_cut_rock` "Water looks soft. But over a long time, it cuts rock." | **Đúng** |
| 3 | w1 "Water wears away soft rock faster than hard rock." | Đúng |
| 3 | w2 "Red soil is made by rivers." | Sai |
| 3 | w3 "River water always flows downhill." | Đúng |
| 3 | q5 "Fast mountain streams drop most of their mud." | Sai |
| 3 | q6 `rivers_only_take_land` "Rivers wash land away. So they do not build new land." | Sai |
| 4 | w1 "When a river slows, its sand and mud settle." | Đúng |
| 4 | w2 "Sea turtles spend their whole lives on the beach." | Sai |
| 4 | w3 "A glacier is thick ice that slides slowly downhill." | Đúng |
| 4 | q5 "Ice dug the hollow for this lake." | Đúng |
| 4 | q6 `all_lakes_dug_by_people` "Lakes are big holes full of water. So people dug this lake." | Sai |
| 5 | w1 "After rain, a wetland lets all its water rush away." | Sai |
| 5 | w2 "Dry soil has tiny gaps full of air." | Đúng |
| 5 | w3 "Water can never soak into any kind of rock." | Sai |
| 5 | q5 "After weeks without rain, a spring can still flow." | Đúng |
| 5 | q6 `groundwater_is_underground_lake` "This water comes from wet sand, not a hidden lake." | **Đúng** |
| 6 | w1 (chọn một) "Rain soaks into the ground. What does it become?" | Đáp án: groundwater (nước ngầm) |
| 6 | w2 "Clouds are tiny drops made from invisible water vapour." | Đúng |
| 6 | w3 "Rain in the mountains runs down rivers to other places." | Đúng |
| 6 | q5 (xếp thứ tự) "Order these from less water to more water." | Đáp án: giọt nước, vũng, ao, hồ (ít tới nhiều) |
| 6 | q6 `rain_is_new_water` "This rain is new water. The clouds made it from nothing." | Sai |
| 7 | w1 "On a cold day, the water cycle stops." (SK-155 vòng 2) | Sai |
| 7 | w2 "River water comes from rain, melting snow and springs." | Đúng |
| 7 | w3 "Most groundwater is a big lake under the ground." | Sai |
| 7 | q5 "Fish that cling to rocks often live in fast streams." | Đúng |
| 7 | q6 `dragonflies_start_in_air` "Dragonflies fly in the sky. So they do not live in water." | Sai |

- Bài 1 tới 4: hai mươi câu, mười một Đúng, chín Sai. Bài 5 tới 7: mười lăm câu, bảy Đúng, tám Sai. Cả chủ đề: ba mươi lăm câu, mười tám Đúng, mười bảy Sai (đếm `answer:` trong file bài, 24/11). Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047).

### `multi_choice`: số đáp án đúng (SK-047, `multi_choice_correct_spread`)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Which ones send water into rivers?" (tuyết tan, mưa đang rơi, mạch nước trên sườn đồi; sai: sóng biển, đồi cát) | ba |
| 2 | (không có `multi_choice`) | — |
| 3 | q3 "Which ones did a river build?" (châu thổ, bãi đất ven sông; sai: hẻm núi, sông băng) | hai |
| 4 | q3 "Which lakes fill a hollow made by a volcano?" (hồ Crây-tơ, hồ nhỏ nước đục trong miệng núi lửa; sai: hồ móng ngựa, hồ Bai-can) | hai |
| 5 | q3 "Which ones let rain soak in quickly?" (đất cát, sỏi cuội; sai: đất sét, đá liền khối) | hai |
| 6 | q3 "Which ones are water as solid ice?" (mưa đá, tuyết, sông băng; sai: mưa, con suối) | ba |
| 7 | q3 "Which places have fresh water?" (ao; sai: vũng triều, biển khơi) | một |

- Số đếm từ `correct: true` trong file bài (24/11): sáu câu, không câu `multi_choice` nào ở Khởi động. Ba câu hai đáp án (bài 3, 4, 5), hai câu ba đáp án (bài 1, 6), một câu một đáp án (bài 7). Câu hai đáp án đúng bằng một nửa (ba trên sáu): đạt nếu `multi_choice_correct_spread` tính "không quá một nửa" (`validate` 24/11 báo 0 lỗi). Nếu máy đổi sang "dưới một nửa" thì đổi bài 5 câu q3 sang một hay ba đáp án.
- Câu ba đáp án: hai câu, dưới mức tối đa ba của ticket. Có đủ câu một, hai, ba đáp án (SK-047).
- Tester vòng 2 góp ý 2 (25/11) đề xuất đổi bài 7 câu q3 sang `single_choice` hoặc thêm một đáp án đúng. **Giữ nguyên** (content-editor 25/11): đổi sang `single_choice` thì còn năm câu, ba câu hai đáp án vượt giới hạn hai (`max(1, floor(0.5 × 5))`); thêm một đáp án đúng thì bốn câu hai đáp án trên sáu, vượt giới hạn ba; cả hai cách làm `validate` báo lỗi `multi_choice_correct_spread`. Muốn đổi thì phải đổi kèm một câu hai đáp án khác (bài 3, 4 hay 5) sang một hay ba đáp án: việc của PM quyết.

### Thẻ thưởng (bộ mới `set: rivers_lakes`)

Key `rivers_lakes`, tên "River and lake cards" · "Thẻ sông và hồ" (SK-068 Quyết định 12). ios-dev thêm khoá `collectible.set.rivers_lakes`.

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 1 | `mountain_stream_card` Mountain stream · Suối trên núi | common | Where rivers start · Nơi dòng sông bắt đầu | Some of the biggest rivers begin as tiny streams. · Nhiều dòng sông rất lớn bắt đầu chỉ là những con suối nhỏ xíu. | ảnh mới, suối trên núi chảy giữa đá rêu, không người, cầu (khác `explore_source`) |
| 2 | `canyon_card` Canyon · Hẻm núi | common | Carved by a river · Dòng sông khoét nên | A canyon's oldest rock layers are at the bottom. · Trong hẻm núi, những lớp đá lâu đời nhất nằm ở dưới đáy. | ảnh mới, hẻm núi xếp lớp đá, không du khách, lan can (khác `explore_canyon`, `tray_gorge`) |
| 3 | `delta_card` River delta · Châu thổ | common | Land built by a river · Đất do sông bồi nên | Some deltas grow bigger every year, as silt piles up. · Có châu thổ năm nào cũng lớn thêm, nhờ phù sa bồi dần. | ảnh mới, châu thổ trẻ từ máy bay (ứng viên Wax Lake, Louisiana); không châu thổ Mê Kông, không ảnh vệ tinh (khác `explore_delta`) |
| 4 | `wetland_birds_card` Wetland birds · Chim ở vùng ngập nước | common | A rest stop for travellers · Trạm nghỉ của chim di cư | Some wetland birds fly across a whole ocean without stopping. · Có loài chim bay qua cả một đại dương mà không dừng nghỉ. | ảnh mới, đàn chim bay trên vùng ngập nước; không sếu đầu đỏ, tháp ngắm chim (khác `explore_birds`) |
| 5 | `oasis_card` Oasis · Ốc đảo | common | Water in the desert · Nước giữa sa mạc | Some oasis water fell as rain long, long ago. · Nước ở vài ốc đảo là nước mưa rơi từ rất, rất lâu trước. | ảnh mới, ốc đảo tự nhiên, không nhà, xe, lều (khác `explore_oasis`) |
| 6 | `rain_over_sea_card` Rain over the sea · Mưa trên biển | common | Back where it began · Trở về nơi bắt đầu | Most rain on Earth falls back into the sea. · Phần lớn mưa trên Trái Đất rơi trở lại biển. | ảnh mới, màn mưa từ mây xuống biển, thấy rõ mưa (ứng viên `Rain over the sea - Sochi.jpg`) |
| 7 | `platypus_card` Platypus · Thú mỏ vịt | **rare** | Egg-laying swimmer · Thú đẻ trứng biết bơi | A platypus finds food with its bill, eyes shut. · Thú mỏ vịt nhắm mắt, tìm mồi bằng chiếc mỏ. | ảnh mới, thú mỏ vịt ngoài tự nhiên; không người cầm, không bể nuôi (ứng viên `Ornithorhynchus anatinus 254191145.jpg`) |

- `[CẦN KIỂM]` từng thẻ ghi ở dòng `>` dưới thẻ trong bài.

### Còn mở

1. ~~*(biên tập viên bài 5–7)* Điền mọi ô "bài 5–7 điền".~~ **Xong 24/11:** gom từ ticket mục "Ghi chú content-editor (bài 5–7)" mục 2 và ba file bài.
2. ~~*(phiên chính)* Đổi `level` danh mục thành 4.~~ **Xong 24/11** (phiên chính, bước H2).
2b. *(PM)* Bài 6 câu q6 gắn `rain_is_new_water`; quan niệm Oak "vòng chỉ chạy khi trời nóng" ở câu q5 (DOK 2), không ở câu DOK 3 lời Na. PM muốn đổi thì đổi key câu q6 sang "trời lạnh" (key mới) và đưa `rain_is_new_water` về câu q5.
3. *(phiên chính, designer)* Bài 2 và bài 4 có hình giấy cắt biên tập thêm ngoài danh sách ticket mục E (lát cắt thác `explore_steps`; chuỗi ba khung vùng ngập nước câu q4 bài 4). Không cần mẫu riêng; nếu designer thấy không đọc được thì ghi vào ticket.
4. ~~*(dev, ios-dev)* Kệ Chơi bài 4 có ba nhóm `required`, ba chỗ: lần đầu ở Discoverer. Kiểm dòng điều kiện "Cần đủ Hồ núi lửa, Hồ sông băng, Hồ do sông · Nước đang chảy" không tràn trên iPhone 16.~~ Đóng 29/11: khay đã bỏ (SK-078); bài 4 nay là giỏ ba giỏ cùng lúc (SK-079), bài 2 giỏ hai giỏ.
5. *(PM)* Số từ EN trên màn Học khoảng ba mươi lăm (bài 1, 3) tới năm mươi (bài 2, 4, có ô "Cùng người lớn"), quá ba mươi như #7 tới #9. Ghi ở Ghi chú cho dev từng bài.
6. *(dev, PM)* Câu "Em nghĩ sao?" (`think_first`) của bài 1 vẫn là đề xuất schema v1.1; bài 7 hỏi lại bằng một câu Khởi động thường.
7. *(chuyên môn, Duy)* `[CẦN KIỂM]` của cả chủ đề; nghe clip VI tên riêng ở bảng "Tên riêng đã dùng".
