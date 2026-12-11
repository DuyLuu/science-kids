---
id: 8711c67a-7697-40b0-87cb-68f9cc9002f2
slug: trai-dat-dang-nong-len
age_group: scientist
order: 9
strand: living_environment
level: 5
difficulty:
  abstraction: 3
  prior_knowledge: 3
  misconception: 3
  vocabulary: 3
  science_skill: 3
prerequisites: [khi-hau-tren-trai-dat, lich-su-trai-dat-va-su-song]
is_free: false
oak_unit_ref: climate-change-and-sustainability-non-statutory
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Our warming planet
vi: Trái Đất đang nóng lên
> Tên theo `syllabus.md` mục 5, Scientist #9, thứ tự học 9, chủ đề tổng kết của cả app.

## Câu hỏi lớn
en: Why is Earth getting warmer, and what does it mean for life?
vi: Vì sao Trái Đất đang nóng lên, và điều đó ảnh hưởng gì tới sự sống?
> Giữ nguyên câu của SK-100. Bài 1 trả lời "khí thêm vào từ đâu" (nhiên liệu hoá thạch là sinh vật xưa bị chôn vùi, đốt thì thải khí các-bô-níc); bài 2 "vì sao thêm khí thì ấm lên" (khí nhà kính giữ nhiệt, đọc đồ thị đường); bài 3, 4 "điều đó ảnh hưởng gì" (băng tan, nước biển dâng; sinh vật dời chỗ, đổi thời điểm, san hô bị tẩy trắng); bài 5 tới 7 nắng, gió, dòng nước mang năng lượng không cạn; bài 8 (capstone) rừng và biển giữ khí các-bon, nối cả chủ đề. Câu hỏi mở bài 8 trả lời lại câu này.

## Misconceptions

> Key nháp AI, `id` trống cho dev chạy `ids` (SK-110). Bốn key bài 1–4 (người A, 05/12); người B thêm key bài 5–8 ở cuối mục này. Mỗi bài có đúng một câu q6 lời Na bắt ý sai.
> Ý sai "Trái Đất nóng lên vì lỗ thủng tầng ô-dôn" (ứng viên SK-100) không thành key và không còn lựa chọn nào bác nó (SK-156, phiên chính 10/12: ngoài đoạn đọc, K10), để khỏi dạy thêm khái niệm ô-dôn (ngoài phạm vi). Không nội dung dậy thì; `sensitive: false`.

### fossil_fuels_from_dinosaurs
id: 7008be80-09c8-48e0-817f-4a9b7ff34d72
statement.en: Oil is made from dead dinosaurs.
statement.vi: Dầu được làm ra từ xác khủng long.
correction.en: Most oil formed from tiny sea life called plankton. Coal formed from ancient swamp plants.
correction.vi: Phần lớn dầu hình thành từ sinh vật phù du tí hon dưới biển. Than hình thành từ cây đầm lầy cổ.
> [CẦN KIỂM] Dầu, khí chủ yếu từ sinh vật phù du và tảo biển bị chôn dưới bùn, bị nén và nung qua hàng triệu năm; than từ thực vật đầm lầy, nhiều nhất thời kỳ Than đá, trước khủng long. Nguồn (chưa mở): NASA, "Fossil fuels" (climate.nasa.gov); Met Office, "Climate change causes" (SK-156: bỏ EIA, ngoài bốn nguồn của luật số liệu). Ý sai sinh ra từ phim hoạt hình, đồ chơi, và vì trẻ chỉ biết khủng long là sinh vật cổ.
note: Bài 1 (đoạn hai, ba bác; câu q3 xếp chuỗi dầu hình thành; câu q6 lời Na). Thêm 05/12 cho SK-110 (người A), nháp AI.

### greenhouse_gases_all_bad
id: 00ee75f4-74a3-4e9a-ba34-1199293cc403
statement.en: Greenhouse gases are always bad for Earth.
statement.vi: Khí nhà kính lúc nào cũng có hại cho Trái Đất.
correction.en: Without greenhouse gases, Earth would be too cold for most life. Too much is the problem.
correction.vi: Không có khí nhà kính, Trái Đất sẽ quá lạnh với hầu hết sự sống. Có quá nhiều mới là vấn đề.
> [CẦN KIỂM] Không có hiệu ứng nhà kính tự nhiên, nhiệt độ trung bình bề mặt khoảng âm mười tám độ C thay vì khoảng mười lăm độ C. Nguồn (chưa mở): NASA, "What is the greenhouse effect?"; IPCC AR6 WG1, FAQ 7.1. Ý sai sinh ra vì trẻ chỉ nghe "khí nhà kính" trong tin xấu.
note: Bài 2 (đoạn ba bác; câu q6 lời Na). Thêm 05/12 cho SK-110 (người A), nháp AI.

### all_melting_ice_raises_sea
id: 1899ae76-96b9-4155-b098-d5c55b82edce
statement.en: Any ice that melts makes the sea level rise.
statement.vi: Băng ở đâu tan cũng làm mực nước biển dâng.
correction.en: Melting land ice raises the sea. Sea ice already floats, so melting it hardly changes the sea level.
correction.vi: Băng trên đất liền tan làm nước biển dâng. Băng biển vốn đã nổi, nên tan ra hầu như không làm đổi mực nước biển.
> [CẦN KIỂM] Nguyên lý Ác-si-mét; băng biển tan làm mực nước nhích rất ít do khác độ mặn. Nguồn (chưa mở): NASA Climate Kids, "Sea level rise"; NOAA, "Is sea level rising?" (SK-156: bỏ NSIDC, ngoài bốn nguồn của luật số liệu). Ý sai sinh ra vì tin tức hay đặt ảnh băng biển tan cạnh câu "nước biển dâng".
note: Bài 3 (đoạn ba bác; thí nghiệm "Melting floating ice"; Chơi `axis`; câu q6 lời Na). Thêm 05/12 cho SK-110 (người A), nháp AI.

### bleached_coral_dead
id: 9806a416-8e4b-41b6-b469-a2c10bc3f260
statement.en: A coral that has turned white is already dead.
statement.vi: San hô đã chuyển màu trắng là đã chết rồi.
correction.en: A bleached coral has lost its algae but is still alive. If the sea cools in time, it can recover.
correction.vi: San hô bị tẩy trắng đã mất tảo nhưng vẫn còn sống. Nếu biển mát lại kịp, nó có thể hồi phục.
> [CẦN KIỂM] San hô bị tẩy trắng đói, dễ bệnh; nóng kéo dài thì chết; nước mát lại kịp thì tảo quay về. Nguồn (chưa mở): NOAA Ocean Service, "What is coral bleaching?"; NOAA Coral Reef Watch. Ý sai sinh ra vì màu trắng giống xương, giống san hô chết trên bãi biển.
note: Bài 4 (đoạn hai, năm bác; Chơi `cycle`; câu q6 lời Na). Thêm 05/12 cho SK-110 (người A), nháp AI.

### plants_get_food_from_soil
id: 96bed8e9-0b4a-41be-86e1-a2bac2181ee0
statement.en: A tree gets its food from the soil, through its roots.
statement.vi: Cây lấy thức ăn từ đất, qua bộ rễ.
correction.en: Roots take in water and a few minerals. A plant makes its own food in its leaves, using sunlight.
correction.vi: Rễ hút nước và một ít chất khoáng. Cây tự làm thức ăn trong lá, nhờ ánh nắng.
> [CẦN KIỂM] Phần lớn khối lượng khô của cây đến từ khí các-bô-níc trong không khí (qua quang hợp), không từ đất; rễ hút nước và chất khoáng. Nguồn (chưa mở): Royal Society of Biology, "Photosynthesis"; Encyclopaedia Britannica, "Photosynthesis"; thí nghiệm cây liễu của van Helmont (lịch sử khoa học). Ý sai rất phổ biến ở trẻ (và người lớn) vì thấy cây cần đất, cần "bón phân".
note: Bài 5 (đoạn hai bác; câu q6 lời Na); bài 8 đoạn một nhắc lại (cây lấy các-bon từ không khí). Thêm 05/12 cho SK-110 (người B), nháp AI.

### trees_make_wind
id: fc14afbf-5a6a-4595-8ac6-3335f409a2fa
statement.en: Trees make the wind by waving their branches.
statement.vi: Cây tạo ra gió bằng cách vẫy cành.
correction.en: The wind moves the branches, not the other way round. Wind comes from the Sun warming the land unevenly.
correction.vi: Gió làm cành cây lay động, chứ không phải ngược lại. Gió sinh ra vì Mặt Trời sưởi mặt đất không đều.
> [CẦN KIỂM] Ý sai được ghi nhận ở trẻ nhỏ (nhầm nguyên nhân với dấu hiệu: cây lay thì có gió). Nguồn (chưa mở): Piaget, *The Child's Conception of Physical Causality* (1930); Met Office Education, "What is wind?". Gió do chênh lệch áp suất từ nắng sưởi không đều.
note: Bài 6 (đoạn ba bác; Chơi `cycle`; câu q6 lời Na). Thêm 05/12 cho SK-110 (người B), nháp AI.

### waves_made_by_moon
id: d32d65ef-ebe7-4ef1-96e6-68003da6e076
statement.en: Ocean waves are made by the Moon pulling on the sea.
statement.vi: Sóng biển là do Mặt Trăng kéo nước biển mà thành.
correction.en: Most ocean waves are made by the wind. The Moon's pull makes the tides.
correction.vi: Phần lớn sóng biển do gió tạo ra. Lực hút của Mặt Trăng tạo ra thuỷ triều.
> [CẦN KIỂM] Phần lớn sóng mặt biển do gió; thuỷ triều do lực hấp dẫn của Mặt Trăng (và một phần Mặt Trời); sóng thần do động đất (không dạy). Nguồn (chưa mở): NOAA Ocean Service, "What causes ocean waves?"; NOAA Ocean Service, "What causes tides?". Ý sai sinh ra vì trẻ vừa học Mặt Trăng kéo nước biển (*Hệ Mặt Trời và trọng lực* bài 5) và thấy sóng, triều cùng ở bờ biển.
note: Bài 7 (đoạn ba, bốn tách sóng và triều; câu Dừng lại nghĩ có lựa chọn "The Moon"; câu q4 lựa chọn sai triều lên; câu q6 lời Na). Thêm 05/12 cho SK-110 (người B), nháp AI.

### only_trees_store_carbon
id: 7c9cb547-67df-4bb9-b3a0-d3bd9f77d1c0
statement.en: Only trees store carbon. The sea and the soil cannot.
statement.vi: Chỉ có cây mới giữ được các-bon. Biển và đất thì không.
correction.en: Oceans, soil, peat bogs and seagrass meadows store carbon too. The ocean holds far more than all the trees.
correction.vi: Biển, đất, đầm lầy than bùn và đồng cỏ biển cũng giữ các-bon. Biển giữ nhiều các-bon hơn mọi cái cây cộng lại.
> [CẦN KIỂM] Đại dương giữ lượng các-bon lớn hơn khí quyển và thực vật trên cạn nhiều lần; đất giữ nhiều các-bon hơn thực vật và khí quyển cộng lại. Nguồn (chưa mở): NASA Earth Observatory, "The carbon cycle"; FAO, "Soil organic carbon: the hidden potential" (2017). Ý sai sinh ra vì "trồng cây giữ các-bon" là câu trẻ nghe nhiều nhất; biển, đất khó thấy.
note: Bài 8 (đoạn hai, ba bác; câu q4 không lựa chọn nào là cây; câu q6 lời Na). Thêm 05/12 cho SK-110 (người B), nháp AI.

## Lộ trình

> Nháp content-editor 05/12 (SK-110; người A soạn `_topic.md` và bài 1–4, người B bài 5–8). Khối 01–04 khớp bài thật (người A); khối 05–08 khớp bài thật (người B sửa 05/12 sau khi soạn xong). Luật giữ: hai bài liền nhau không cùng dạng Chơi, dãy format sáu câu không lặp y hệt bài liền trước, bậc không giảm, bài 8 bậc 4 `capstone: true`.
> Mạch ý: khí thêm vào từ đâu (bài 1) → vì sao thêm khí thì ấm lên, đọc đồ thị đường (bài 2) → băng và biển thay đổi (bài 3) → sinh vật thay đổi (bài 4) → nắng, gió, dòng nước mang năng lượng không cạn, góc tự nhiên, máy móc chỉ là một ví dụ mỗi bài (bài 5 tới 7, quyết định pm 05/12) → tổng kết: rừng, biển, đất giữ khí các-bon, vòng các-bon nối cả chủ đề (bài 8, capstone).
> Stage: bài 1 opener; bài 2 tới 7 core; bài 8 review, capstone.
> **Điều tích cực mỗi bài** (luật riêng SK-110): bài 1 than là ánh nắng cổ được cất giữ, nắng thì không cạn; bài 2 không có khí nhà kính thì Trái Đất lạnh như tủ đá, rừng và biển hút bớt khoảng một nửa khí thêm vào; bài 3 rừng ngập mặn, bãi lầy mặn, rạn san hô che chắn bờ, bùn bồi lên thì bờ cao dần (bỏ vệ tinh, hết chỗ ký tự); bài 4 sinh vật có chỗ để đi thì xoay xở được, san hô hồi phục khi nước mát lại; bài 5 tới 8 do B (năng lượng không cạn, rừng và biển giữ các-bon).
> **Kỹ năng Scientist:** đọc đồ thị đường lần đầu (bài 2 đoạn năm, câu q2, q3; đồ thị là hình giấy cắt, không số trục); chọn bằng chứng (bài 1 câu q5 dấu lá dương xỉ trong than); xếp thang so sánh (bài 1, bài 3 Chơi); dự đoán, kiểm bằng thí nghiệm (bài 3); chuỗi nhân quả, vòng (bài 2, bài 4 Chơi; bài 4 câu q5).
> **Dạng Chơi** (hai bài liền nhau không trùng; cả chủ đề ít nhất ba dạng): axis · row · axis · cycle · row · cycle · axis · cycle. Ba dạng. Không có `stack`: chủ đề không có cảnh nhiều lớp tự nhiên để xếp (lớp than, đá đã dạy ở *Lịch sử Trái Đất* bài 3).
> **Bậc** (cột Scientist bảng bậc SK-081): bài 1, 2 bậc 1 (`axis`/`row` có ô mốc); bài 3 tới 7 bậc 2 (bài 3 `axis` không mốc; bài 4 `cycle` có mốc; bài 5 `row` không mốc; bài 6 `cycle` có mốc; bài 7 `axis` không mốc); bài 8 bậc 4, `capstone: true`. Bậc không giảm.
> **Thí nghiệm** (hai trên tám bài): bài 3 "Melting floating ice" · "Băng nổi tan" (`cup` nhựa trong, `ice`, `water`, `sticky_tape`); bài 7 "Water from higher up" (B: `cup`, `water`, `rice`, `tray`; SK-167 bỏ `ruler`). Không lặp *Lịch sử Trái Đất* bài 5 ("Melting land ice"). Không lửa, nến, nước nóng, hoá chất, dao, điện; không ăn, không ngậm đá; cốc nhựa, không thuỷ tinh. Không thí nghiệm "hiệu ứng nhà kính trong lọ" (cần đèn, nắng gắt và nhiệt kế; dễ ra kết quả sai).
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): `order_sequence` ở bài 1 câu q3, bài 7 câu q2, bài 8 câu q3 (kế hoạch B); `fill_blank_bank` ở mọi bài. Đủ.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở cả tám bài. Dãy format sáu câu: bài 1 tf·fbb·os·mc·sc·tf; bài 2 sc·fbb·tf·mc·sc·tf; bài 3 tf·sc·fbb·mc·sc·tf; bài 4 sc·tf·fbb·mc·sc·tf; bài 5 tf·sc·fbb·mc·sc·tf; bài 6 sc·tf·fbb·mc·sc·tf; bài 7 tf·os·fbb·mc·sc·tf; bài 8 sc·fbb·os·mc·sc·tf. Không bài nào trùng dãy bài liền trước.
> `multi_choice`: bài 1 **hai** đáp án đúng, bài 2 **một**, bài 3 **ba**, bài 4 **hai**, bài 5 **hai**, bài 6 **một**, bài 7 **ba**, bài 8 **ba** (B đổi từ hai theo đề nghị A, 05/12). Cả chủ đề: hai câu một đáp án, ba câu hai đáp án, ba câu ba đáp án; không số nào quá một nửa (SK-047).

### 01-nhien-lieu-hoa-thach
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12; I viết lại chữ 10/12, SK-156): Chơi `axis` năm ô "ít → nhiều sức nóng và sức ép" (cây đầm lầy tươi làm ô mốc → than bùn nâu xốp → than non nâu mềm → than đá đen → than đá cứng bóng), bé đặt bốn thẻ, hai nhãn đầu trục, không số đo. Than từ cây đầm lầy cổ; dầu, khí từ sinh vật phù du bị chôn dưới bùn; đốt thì toả nhiệt, khói và khí các-bô-níc; câu cuối nói nhiên liệu hoá thạch bị đốt nhanh hơn lúc hình thành (không còn thuật ngữ `non-renewable`; bài 5 của J dạy `renewable`). Khởi động w1 ôn *Lịch sử Trái Đất* bài 3 (lớp dưới cổ hơn), w2 ôn Discoverer *Cây sống thế nào?* (lá dùng nắng làm thức ăn). Từ core fossil fuel, peat, carbon dioxide (+ `swamp`, `plankton` tier extra). K14 tay = 4 (fossil fuels, coal, carbon dioxide, peat). Misconception `fossil_fuels_from_dinosaurs`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Thẻ thưởng `scale_tree` (common). Khớp bài thật.

### 02-khi-nha-kinh
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12): Chơi `row` năm ô "nắng tới → không khí ấm" (nắng chiếu xuống làm ô mốc → mặt đất ấm lên → mặt đất toả nhiệt → khí giữ lại một phần nhiệt → không khí vẫn ấm), bé đặt bốn thẻ. Khí nhà kính giữ nhiệt như tấm chăn; không có chúng thì lạnh như tủ đá (SK-156: bỏ số âm mười tám, mười lăm độ khỏi chữ bé); thêm khí các-bô-níc thì ấm dần; **đồ thị đường lần đầu** (đường đi lên dù có năm tụt xuống; không số trục). Khởi động w1 ôn *Khí hậu trên Trái Đất* bài 2 (mặt sẫm hắt lại ít nắng nhất; hỏi "hắt lại", không "hấp thụ"), w2 ôn bài 1. Từ core greenhouse gas, trap, global warming, line graph. Misconception `greenhouse_gases_all_bad`; `multi_choice` một đáp án đúng. Không thí nghiệm. Thẻ thưởng `ice_core` (`rare`). Khớp bài thật.

### 03-bang-tan-nuoc-bien-dang
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người A soạn 05/12): Chơi `axis` bốn ô **không ô mốc** "hầu như không thêm nước → thêm nhiều nước nhất" (băng nổi trên biển → sông băng trên núi → băng phủ Grin-len → băng phủ Nam Cực), hai nhãn đầu trục, không số đo, không bản đồ. Băng trên đất tan thì nước biển dâng; băng biển tan hầu như không; nước ấm chiếm chỗ hơn; bờ và đảo chỉ cao hơn mặt biển một chút chịu trước (châu thổ Mê Kông cạnh các đảo Thái Bình Dương; không tên nước); thiên nhiên che chắn bờ, bùn bồi lên thì bờ cao dần. Khởi động w1 ôn Discoverer *Nước đổi dạng* bài 7 (băng nổi), w2 ôn *Lịch sử Trái Đất* bài 5 (thời băng hà nước biển hạ). Từ core sea ice, low-lying, salt marsh (SK-156: bỏ `meltwater`). K14 tay = 4 (sea ice, glaciers, low-lying, salt marsh). Misconception `all_melting_ice_raises_sea`; `multi_choice` ba đáp án đúng. **Thí nghiệm** "Melting floating ice". Thẻ thưởng `sundarbans` (common). Khớp bài thật.

### 04-sinh-vat-khi-trai-dat-nong-len
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người A soạn 05/12): Chơi `cycle` sáu ô, ô một đặt sẵn (san hô đầy màu sắc), bé đặt năm thẻ (biển nóng quá lâu → san hô đẩy tảo ra → san hô trắng bệch → nước biển mát lại → tảo quay trở lại → về ô một), có hình nền, không nhãn mũi tên. Đổi từ `row` sang `cycle` theo đề nghị của B (bài 5 là `row`). San hô chuyển trắng khi biển nóng quá lâu (tẩy trắng); vùng sống dời về phía cực và lên cao; mùa xuân sớm làm lệch nhịp giữa các loài (câu q5 sâu non và chim non). Khởi động w1 ôn Discoverer *Đại dương* bài 4 (san hô là con vật nhỏ), w2 ôn *Khí hậu trên Trái Đất* bài 7 (leo núi như đi về phía cực). Từ core bleach, range (SK-156: bỏ `heatwave`, `timing`). K14 tay = 2. Misconception `bleached_coral_dead`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Thẻ thưởng `snowshoe_hare` (common). Khớp bài thật.

### 05-nang-luong-tu-anh-nang
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `row` năm ô **không ô mốc**, chuỗi năng lượng nắng tới chú thỏ (Mặt Trời chiếu sáng → cỏ hấp thụ ánh nắng → cỏ làm ra đường → thỏ ăn cỏ → thỏ nhảy đi). Nắng mang năng lượng; cây hứng nắng cất trong đường; năng lượng đi theo chuỗi thức ăn; bò sát, bướm phơi nắng; nắng không cạn, tấm pin mặt trời là một ví dụ. Khởi động w1 ôn bài 1 (năng lượng trong than vốn là nắng), w2 ôn *Khí hậu trên Trái Đất* bài 2. Từ core bask, renewable, solar, solar panel (SK-156: bỏ `run out`). Misconception `plants_get_food_from_soil`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Thẻ thưởng `giant_sequoia` (common). Khớp bài thật.

### 06-nang-luong-tu-gio
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `cycle` năm ô, ô một đặt sẵn (nắng sưởi ấm mặt đất), bé đặt bốn thẻ (khí ấm bốc lên → lên cao khí nguội đi → khí mát chìm xuống → gió thổi sát mặt đất), có hình nền. Gió là không khí chuyển động, mang năng lượng; chim, hạt cây đi nhờ gió; gió sinh ra từ nắng sưởi không đều; gió mậu dịch; tua-bin gió là một ví dụ. Khởi động w1 ôn *Khí hậu trên Trái Đất* bài 4 (gió mùa), w2 ôn bài 5. Từ core soar, uneven, trade wind, wind turbine (SK-156: bỏ `gust`). Misconception `trees_make_wind`; `multi_choice` một đáp án đúng. Không thí nghiệm. Thẻ thưởng `wandering_albatross` (common). Khớp bài thật.

### 07-nang-luong-tu-dong-nuoc
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `axis` bốn ô **không ô mốc** "ít năng lượng → nhiều năng lượng" (nước ao đứng yên → hạt cát lăn → sỏi lăn lộn → đá to bị đẩy đi), hai nhãn đầu trục. Nước càng nhanh càng mang nhiều năng lượng; Mặt Trời nâng nước lên cao, trọng lực kéo xuống; sóng do gió (nên cũng từ nắng), thuỷ triều do Mặt Trăng; vòng nước không dừng, đập nước là một ví dụ. Khởi động w1 ôn Discoverer *Sông, hồ và vòng tuần hoàn nước* bài 6, w2 ôn *Hệ Mặt Trời và trọng lực* bài 5 (đáp án Sai), w3 ôn bài 6. Từ core rapids, swell, tidal, dam. Misconception `waves_made_by_moon`; `multi_choice` ba đáp án đúng. **Thí nghiệm** "Water from higher up". Thẻ thưởng `atlantic_salmon` (common). Khớp bài thật.

### 08-rung-va-bien-giu-carbon
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (người B soạn 05/12): **ráp hình lớn** `cycle` sáu ô, ô một đặt sẵn (khí các-bô-níc trong không khí, bài 2), bé đặt năm thẻ (lá hút khí vào, bài 5 → cất trong thân gỗ → cây bị vùi trong bùn → dần thành than đá, bài 1 → đốt thì khí thoát ra → về ô một), có hình nền. Rừng giữ các-bon trong gỗ, lá, rễ; biển hút khí, phù du đưa các-bon xuống đáy; đất, đầm lầy than bùn, đồng cỏ biển giữ các-bon lâu; vòng các-bon; một ô cuối (hai câu cuối đoạn năm) "việc bé làm được", không là ý chính (G3). Khởi động w1 ôn bài 2, w2 ôn Discoverer *Đại dương* bài 8, w3 ôn Discoverer *Bảo vệ thiên nhiên* bài 6 (`giu-thien-nhien`, đủ phạm vi ticket). Từ core carbon sink, seagrass, release, restore. Misconception `only_trees_store_carbon`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Câu hỏi mở trả lời lại Câu hỏi lớn. Thẻ thưởng `peat_moss` (`rare`, thẻ rare thứ hai sau `ice_core`). Khớp bài thật.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-110 (soạn bài, 05/12/2026): người A soạn `_topic.md` và bài 1–4, người B bài 5–8.

### Danh sách bài (8)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-nhien-lieu-hoa-thach` | Fossil fuels: coal, oil and gas | Nhiên liệu hoá thạch: than, dầu, khí | Oak `fossil-fuels-non-statutory` | Nhận ý khói khi đốt của lesson `reducing-air-pollution-non-statutory`. Người A soạn 05/12 |
| 2 | `02-khi-nha-kinh` | Greenhouse gases trap heat | Khí nhà kính giữ nhiệt | Oak `what-carbon-is-non-statutory` | Đồ thị đường lần đầu. Người A soạn 05/12 |
| 3 | `03-bang-tan-nuoc-bien-dang` | Melting ice, rising seas | Băng tan, nước biển dâng | Mới | Đổi tên ở SK-100 (bỏ "đồng bằng sông Cửu Long", G2). Thí nghiệm băng nổi tan. Người A soạn 05/12 |
| 4 | `04-sinh-vat-khi-trai-dat-nong-len` | Living things in a warming world | Sinh vật khi Trái Đất nóng lên | Mới | Thay "Ô nhiễm không khí" (SK-100). Người A soạn 05/12 |
| 5 | `05-nang-luong-tu-anh-nang` | Energy from sunlight | Năng lượng từ ánh nắng | Oak `the-sun-as-an-energy-source-non-statutory` | Góc tự nhiên (pm 05/12). Người B |
| 6 | `06-nang-luong-tu-gio` | Energy from the wind | Năng lượng từ gió | Oak `the-wind-as-an-energy-source-non-statutory` | Góc tự nhiên. Người B |
| 7 | `07-nang-luong-tu-dong-nuoc` | Energy from moving water | Năng lượng từ dòng nước | Oak `water-as-an-energy-source-non-statutory`; `sustainable-sources-of-electricity-non-statutory` (unit *Changing circuits*) | Góc tự nhiên. Thí nghiệm. Người B |
| 8 | `08-rung-va-bien-giu-carbon` | Forests and oceans store carbon | Rừng và biển giữ khí các-bon | Oak `carbon-capture-non-statutory` (phần tự nhiên), `reducing-our-carbon-footprint-non-statutory` (một ô) | Thay "Em làm gì cho Trái Đất?" (SK-100, G3). Capstone. Người B |

> Tên EN/VI tám bài khớp từng chữ `syllabus.json` (đã kiểm 05/12). Người A giữ nguyên danh mục, thứ tự, tên; không có đề xuất đổi.

### Ranh giới (G4: mỗi ý dạy một lần)

- **Discoverer *Nước đổi dạng* bài 7:** `glacier`, `iceberg`, `float`, `pole` là từ core; băng ở hai cực. Bài 3 dùng không in đậm; đào sâu: băng nào tan thì nước biển dâng.
- **Discoverer *Đại dương*:** `coral`, `reef`, `algae` (bài 4), `plankton` (bài 8). **Discoverer *Bảo vệ thiên nhiên*:** `habitat`, lưới thức ăn, loài gặp nguy hiểm, giữ thiên nhiên. **Discoverer khác:** `energy`, `gas`, `smoke`, `melt`, `heat`, `flood`, `delta`, `migrate`, `mangrove`, `bloom`, `wetland`, `oxygen`, `sunlight`. Dùng không in đậm.
- **Scientist *Khí hậu trên Trái Đất*:** `climate`, `average`, `climate graph`, `absorb`, `biome`, `altitude`; leo núi như đi về phía cực (bài 7). **Scientist *Lịch sử Trái Đất và sự sống*:** `ice age`, `ice sheet`, `sea level`, `bury`, `ancient`; thí nghiệm "Melting land ice" (bài 5). **Scientist *Các vì sao và vũ trụ*, *Đa dạng sự sống*:** `atmosphere`, `expand`, `evidence`. Dùng không in đậm; không lặp thí nghiệm băng trên đất.
- **Scientist *Di truyền và thích nghi* (học trước):** thích nghi qua nhiều thế hệ. Bài 4 không dạy lại; chỉ nói sinh vật dời chỗ, đổi thời điểm trong một đời người.
- **Trong chủ đề:** `fossil fuel`, `peat`, `carbon dioxide` bài 1 (+ `swamp`, `plankton` tier extra; SK-156 bỏ `non-renewable`); `greenhouse gas`, `trap`, `global warming`, `line graph` bài 2; `sea ice`, `low-lying`, `salt marsh` bài 3 (SK-156 bỏ `meltwater`); `bleach`, `range` bài 4 (SK-156 bỏ `heatwave`, `timing`); `bask`, `renewable`, `solar`, `solar panel` bài 5; `soar`, `uneven`, `trade wind`, `wind turbine` bài 6; `rapids`, `swell`, `tidal`, `dam` bài 7; `carbon sink`, `seagrass`, `release`, `restore` bài 8. Bài sau dùng không in đậm.

### Tên gọi thống nhất (SK-156; mọi bài dùng một tên)

| Khái niệm | EN | VI (một tên) | Không dùng | Chữ ASR dễ nghe sai |
| --- | --- | --- | --- | --- |
| Khí CO2 | carbon dioxide | khí các-bô-níc | "khí CO hai", "các-bon đi-ô-xít" | "các-bô-níc" nghe thành "carbon"; giữ "các-bon" chỉ cho nguyên tố (bài 8: giữ các-bon) |
| Nguyên tố carbon (bài 8) | carbon | các-bon | | "các-bon" / "các-bô-níc" lẫn nhau |
| Than, dầu, khí | fossil fuels | nhiên liệu hoá thạch | "nhiên liệu cổ", "năng lượng bẩn" | "hoá thạch" nghe thành "hoa thạch" |
| Khí giữ nhiệt | greenhouse gases | khí nhà kính | "khí thải nhà kính" | "nhà kính" ổn |
| Băng trên biển | sea ice | băng biển | "băng trôi" (iceberg khác) | |
| Băng trên đất | land ice, ice sheets, glaciers | băng trên đất liền, lớp băng phủ, sông băng | | "sông băng" nghe thành "sống băng" |
| San hô mất tảo | bleach, bleaching | bị tẩy trắng, tẩy trắng | "chết trắng", "bạc màu" | |
| Nắng, gió, nước | renewable (bài 5 của J) | năng lượng không cạn (ở bài 5 gọi "tái tạo" khi dạy `renewable`) | không lẫn "tái tạo" với "sạch" | "ghềnh" nghe thành "gành"; "sóng" nghe thành "sống" |

> Một khái niệm một tên trong cả tám bài; VI đổi đồng nghĩa nếu máy đọc vẫn nghe sai sau khi sinh lại. Bài 1 đã bỏ `non-renewable` (nói "đốt nhanh hơn lúc hình thành") nên `renewable` chỉ được dạy ở bài 5.

### Chữ cấm trong chữ bé nghe (chép từ SK-156 "Luật nội dung nhạy cảm", mục 7)

> Áp cho chữ bé đọc, nghe (đoạn, câu hỏi, lựa chọn, giải thích, câu hỏi mở, `fact` thẻ); trừ dòng `>`, `image.brief`, `note`, mục Ghi chú. Chỗ còn lại đọc từng chỗ; chỉ giữ ở câu phủ định hoặc lời Na sai, có lý do, pm nhận.
- **EN:** catastrophe, disaster, crisis, emergency, doom, too late, die out, extinct, drown, blame, fault, guilty, your family, government, politician, Paris, Bangladesh, Netherlands, China, America, United States, India.
- **VI:** thảm hoạ, thảm họa, khủng hoảng, tận thế, quá muộn, tuyệt chủng, chết đuối, đổ lỗi, lỗi của, gia đình em, bố mẹ em, chính phủ, chính trị, đảng, hiệp định, Băng-la-đét, Hà Lan, Trung Quốc, Mỹ, Ấn Độ.
- Cũng không: "you", "nhà em" làm nguồn khí; dự báo tương lai ("sẽ chìm", "sẽ biến mất"); số quá một mỗi đoạn.

### An toàn

- **Giọng không doạ (ticket SK-110 Luật riêng):** nói sự thật khoa học bằng mốc lớn; không "thảm hoạ", "sẽ chìm", "sẽ biến mất", "tuyệt chủng" cho ngày nay; không cảnh nhà ngập, người lội nước, con vật chết, gầy yếu, mắc kẹt. Mỗi bài có ít nhất một điều tích cực (mục Lộ trình).
- **Không đổ lỗi, không chính trị (SK-156):** không tên công ty, nhãn hiệu, chính trị gia, **không tên nước** trong chữ bé đọc, nghe. Nơi thấp nói theo địa lý: châu thổ sông lớn, đảo san hô thấp, bờ biển thấp; tên vùng tự nhiên được giữ (Grin-len, Nam Cực, châu thổ Mê Kông, đảo Thái Bình Dương); châu thổ Mê Kông luôn đứng cạnh nơi khác (G5). Chủ ngữ là con người nói chung hoặc chính quá trình; không "you", "nhà em".
- **Không dự báo, không doạ:** thì hiện tại hoặc quá khứ; mỗi đoạn nói điều xấu có câu đỡ; Quiz, Câu hỏi mở không hỏi bé lo gì, sợ gì.
- **Không bài lối sống (G3):** không "em phải tắt đèn, đi xe đạp" là ý chính; chỉ một ô cuối bài 8.
- **Số liệu (SK-156):** chữ bé đọc, nghe hầu như không còn số (tối đa một số mỗi đoạn, có mốc so sánh: "tủ đá", "khoảng một nửa"). Các số gốc (hơn một độ; khoảng hai mươi xăng-ti-mét từ năm một nghìn chín trăm; khí các-bô-níc tăng khoảng một phần ba so với năm một nghìn tám trăm) chỉ nằm ở dòng `> [CẦN KIỂM]` của bài, nguồn một trong IPCC AR6, NASA, NOAA, Met Office; VI viết số bằng chữ. Không dự báo bằng số.
- **Thí nghiệm:** cốc nhựa trong (không thuỷ tinh); không lửa, nến, nước nóng, hoá chất, dao, điện; không ăn, không ngậm đá; lau ngay nước đổ.

### Quy ước hình

- **Giấy cắt style E (SK-110)** cho mọi cảnh không chụp được hay dễ lẫn nhãn hiệu: mặt cắt khí quyển, đầm lầy cổ, chuỗi than, đồ thị đường, mặt cắt băng và biển, vòng san hô. Không mũi tên, không chữ, không số, không vạch đo.
- **Đồ thị đường** (bài 2, mẫu `warmLine`): một đường gấp khúc màu cam đi lên trên nền kem, có vài chỗ tụt; trục là hai dải giấy trơn, **không số, không nhãn**. Ticket SK-110 yêu cầu.
- **Mẫu dùng chung** (designer dựng một lần): `heatBlanket`, `twoValleys`, `airJars`, `warmLine` (bài 2); `coastLevel` (bài 3, cùng tên mẫu SK-108 nhưng bờ khác, designer dùng lại khung nếu hợp), `iceTwoPlaces`, `floatCup`, `lowCoast`, `iceKinds`, `coastShield` (bài 3); `warmWorld`, `mountainBands`, `springBranch`, `coralStory`, `coralRing`, `butterflySpread`, `nestTree` (bài 4). Bài 1 xem Ghi chú cho hoạ sĩ của bài.
- **Không bản đồ, không quả địa cầu có châu lục thật** ở cả tám bài (luật cứng của repo: bản đồ Việt Nam phải từ nguồn nhà nước, có Hoàng Sa, Trường Sa; chủ đề này tránh hẳn). Grin-len, Nam Cực, châu thổ Mê Kông chỉ có trong chữ (SK-156: không còn tên nước nào).
- **Ảnh thật:** Commons CC0, CC BY (không CC BY-SA), NASA, NOAA, USGS, NPS, USFWS phạm vi công cộng. Không ảnh AI, không rawpixel. Không logo, chữ, nhãn hiệu trên tua-bin, tấm pin, nhà máy, tàu, ống khói (ticket SK-110). Không người, không tay.
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt), kể cả hình câu hỏi bị ẩn. Mỗi ảnh tối đa ba chỗ trong bài; trong một lượt mỗi ảnh hiện một lần.

### Thẻ thưởng

- Bộ thẻ mới `green_planet`, tên bộ "Green planet cards" · "Thẻ hành tinh xanh"; ios-dev thêm khoá `collectible.set.green_planet`. Tám thẻ, mỗi bài một thẻ; `rare` đúng hai cho cả chủ đề.
- Bài 1 `scale_tree` (common, cây lân mộc làm nên than), bài 2 `ice_core` (`rare`, lõi băng giữ bọt khí cổ), bài 3 `sundarbans` (common, rừng ngập mặn lớn nhất), bài 4 `snowshoe_hare` (common, thỏ đổi màu theo mùa), bài 5 `giant_sequoia` (common), bài 6 `wandering_albatross` (common), bài 7 `atlantic_salmon` (common, cá hồi nhảy vượt thác), bài 8 `peat_moss` (`rare`, rêu than bùn; đầm lầy than bùn giữ nhiều các-bon hơn mọi khu rừng). Hai thẻ `rare`: `ice_core` và `peat_moss`. `fact` thẻ không trùng câu đoạn đọc.
- Tên bộ chọn "hành tinh xanh" (không "Trái Đất nóng lên") để thẻ sưu tầm mang giọng tích cực.

### Lệch Oak

- Unit Oak *Energy and climate change* (slug `climate-change-and-sustainability-non-statutory`), tám lesson, đều không bắt buộc. Dùng đủ tám: lesson 1, 3, 6, 7, 8 thành bài riêng; lesson 2 vào bài 1; lesson 4, 5 vào bài 8 (phần giữ các-bon tự nhiên, bỏ phần máy móc).
- Thêm lesson 13 của unit *Changing circuits* ở bài 7.
- Thứ tự: Oak dạy lesson 2 (ô nhiễm không khí), 4, 5 trước lesson 6 tới 8; ở đây các ý đó gộp vào bài 1 và bài 8.
- Bài 3, 4 là bài mới. Bài 3 thêm thí nghiệm băng nổi tan, bài 7 thí nghiệm dòng nước (không có trong lesson Oak).
- Phương án B của SK-100 (gộp ba bài năng lượng) **không áp**: pm chốt 05/12 giữ phương án A theo đúng thứ tự Oak.

### Chấm Mức (tạm)

A3 · B3 · C3 · D3 · E3 = mười lăm điểm, Mức 5. A3: khí vô hình giữ nhiệt, vòng các-bon. B3: cần *Khí hậu trên Trái Đất*, *Lịch sử Trái Đất*, *Nước đổi dạng*, *Đại dương*, *Bảo vệ thiên nhiên*. C3: tám ý sai, nhiều ý đến từ tin tức. D3: fossil fuel, greenhouse gas, global warming, sea ice, renewable, carbon (SK-156: `meltwater`, `non-renewable`, `heatwave`, `timing` đã bỏ; tải từ giảm nhưng giữ D3). E3: đọc đồ thị đường, chọn bằng chứng, dự đoán và kiểm bằng thí nghiệm.
