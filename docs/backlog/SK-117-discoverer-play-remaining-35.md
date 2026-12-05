# SK-117 · Discoverer: Chơi mới cho 35 bài cũ (#1–#9) và *Sông hồ* bài 7

Trạng thái: in_progress · Ngày: 2026-12-04 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: [SK-081](SK-081-topic-quiz-route-rules.md) (danh sách lệch R1–R5 theo bài, đếm 35/60), [SK-079](SK-079-discoverer-play-by-topic-route.md) (giỏ Discoverer, spec, lô pilot), [SK-080](SK-080-arrange-board-and-thinking-tool.md) (`arrange_board` và đợt 2 `table`, `tree`, `groups`), `content/TEMPLATE.md`, `docs/autopilot.md` P2 dòng 11–13. Gộp phần nội dung của SK-079 còn lại và SK-099 (đếm Chơi mới theo chủ đề).

## Mục tiêu
Mọi bài Discoverer (97/97) có Chơi mới (giỏ hoặc `arrange_board`), không còn khay cũ, để Discoverer xong thật.

## Phạm vi
- Bước 1 (content-editor): rà 35 bài + *Sông hồ* bài 7, chia ba nhóm: (a) đổi được ngay bằng dạng đã có trong app (giỏ, `row`, `axis`, `cycle`, `stack`); (b) cần dạng chưa có (`table`, `tree`, `groups`); (c) bài nên đổi dạng Chơi khác để khỏi cần dạng mới. Ghi bảng ở mục "Bảng rà" dưới đây, kèm số theo chủ đề.
- Bước 2: nhóm (a) + (c) soạn theo chủ đề (#7, #8, #9 trước vì mỗi chủ đề 7–8 bài), designer hình, dev pipeline, tester; commit theo lô chủ đề.
- Bước 3: nhóm (b) chờ SK-080 đợt 2 (engine `table`/`tree`/`groups` ở dev + ios-dev); pm mở khi bước 2 xong hoặc khi số bài (b) nhỏ thì cân nhắc đổi sang (c).
- Nhãn thẻ: EN ≤ 18, VI ≤ 17 ký tự cho băng 5–6 thẻ tới khi SK-116 chốt.

## Ngoài phạm vi
`fact` Discoverer (SK-076), giải ô `[?]` (SK-082); publish.

## Tiêu chí nghiệm thu
- [ ] `validate --topic-summary` Discoverer: không bài nào còn khay cũ; `topic_route_mismatch` 0 ở 14/14 chủ đề.
- [ ] Hình mới CC0/PD/CC BY, không AI, không chữ; `image_small` 0; clip EN + VI cho mọi chữ mới; `check-pack` exit 0.
- [ ] iPhone 16: mỗi lô chủ đề chơi trọn ≥ 1 bài có Chơi mới; mọi bài decode.

## Phụ thuộc
Bước 3 cần SK-080 đợt 2. Pipeline chạy lần lượt với Scientist (SK-107…).

## Quyết định đã ghi
- (pm 04/12) Ưu tiên đổi dạng (c) hơn chờ engine mới, miễn Chơi vẫn khớp `thinking_tool` của bài; engine mới chỉ làm khi còn bài thật sự cần.
- (pm 05/12) Nhận Bảng rà: 34 (a) + 2 (c), 0 (b). **Không mở SK-080 đợt 2 cho ticket này** (`table`, `tree`, `groups` lùi về P4, chỉ làm khi có bài cần). Thứ tự lô: #8 → #9 → #7 → (#1 + #2 + #3) → (#4 + #5 + #6 + *Sông hồ* bài 7); commit theo lô. *Sông hồ*: content-editor sửa khối `07` của `_topic.md` (`play`, `q5`) theo bài thật. #2 bài 5 `axis` sáu ô: designer xem trước ở lô 4, dự phòng `row`. Cảnh báo `topic_play_variety` (#4, #5), `last_not_capstone` (#3, #4, #5) ở bài đã có giỏ: gỡ trong lô 4–5 bằng cách chỉ đổi khối Chơi bài cuối (không mở lại cả bài).
- (pm 05/12) Lô 1 *Đại dương*: giữ q4 bài 2, 5, 8 và q1/q4/q5 bài 7 như cũ. Lý do: Chơi khác thẻ hoặc dài hơn, Quiz kiểm lại ý vừa chơi là chủ ý; chỉ đổi khi `validate` báo lỗi (không phải cảnh báo). Lỗi ảnh dùng quá 3 chỗ trong bài 4, 6 (có từ SK-066) gỡ ở lượt này nếu `images check` báo.
- (pm 05/12) Lô 2 *Nước đổi dạng*: nhận hai lệch Bảng rà (bài 2 bãi cát, bài 4 bốn nơi có nước); Quiz trùng một phần (bài 2 q4, bài 4 q4, bài 6 q5) giữ như lô 1. Pipeline: một lượt build chung SK-107 + lô 1 + lô 2 (gói đọc mọi bài, nên không build khi một chủ đề còn khối `id:` trống); commit riêng từng ticket/lô.
- (pm 05/12) Nhãn thẻ: giữ EN ≤ 18 / VI ≤ 17 cho tới khi SK-116 (app nới thẻ) commit; sau đó dùng ngưỡng SK-116 EN ≤ 22 / VI ≤ 21, từ EN ≤ 10 ký tự.
- (content-editor 05/12) lô 1 *Đại dương* (8/8 bài, nháp AI): khay cũ thay bằng Chơi mới; `_topic.md` Lộ trình sửa `play`, `thinking_tool`, `tier` cả tám khối. Dạng: giỏ · `row` · `cycle` · giỏ · `stack` · `cycle` · giỏ · `row` capstone; đường bậc 1·1·2·2·2·2·2·4. Nhãn thẻ trong EN ≤ 18 / VI ≤ 17, từ EN ≤ 10; `feedback` ≤ 10 từ, hỏi cách nghĩ, không nói ô hay giỏ. Lý do từng bài ghi ở dòng `>` đầu mục Chơi.
  - Giỏ giữ `id` khay cũ, đổi `type` (bài 1, 4, 7); `arrange_board` để `id:` trống, `id` khay cũ thôi dùng (bài 2, 3, 5, 6, 8). Thẻ giữ khoá `tray_` khi ảnh gốc nằm ở thẻ đó (tiền lệ Explorer `tray_bat`).
  - **Lệch Bảng rà:** bài 2 thêm ô "Salt stays in sea" (chuỗi bốn ô tới ý chính ba); bài 3 ô mốc gọi "High tide · Triều lên" (khớp Tên gọi chủ đề, không dùng "triều cao"); bài 4 tên giỏ "Fish", "Other animals" (ngắn, cùng dạng); bài 5 tầng là sinh vật (rong · cá rìu phát sáng · hải sâm) trên nền ba màu nước, không phải màu nước; bài 6 ô mốc là ảnh đuôi cá voi ở biển lạnh có sẵn, tách ô bốn "Swim back together"; bài 8 bỏ "cá lớn → cá voi" (cá voi không ăn cá lớn, ngược `big_animals_eat_big_food`, trùng câu q4), thay bằng nhánh xuống đáy: mẩu vụn chìm → hải sâm (ráp ý bài 1, 5, 8).
  - Bỏ hết món bẫy `limit` của khay cũ (gấu trắng, chim cánh cụt, cá chép, nòng nọc, đồi cát, ao, cỏ, châu chấu…): ý của chúng đã có ở Học hoặc Quiz, giỏ Discoverer không có bẫy.
  - **Ảnh gốc chuyển chỗ** (khay bỏ, ảnh còn dùng): bài 2 `tray_fish_school` → `q3_fish`; bài 3 `tray_breaking_wave` → `q2_wave`, `tray_low_tide` → `q2_tide`, `tray_low_rocks` → `q3_low_rocks`, `tray_waterfall` → `q3_waterfall`, `tray_high_tide` → `q5_high`; bài 5 `tray_glow_jelly` → `q3_jelly`, `tray_snow` → `q5`; bài 6 `tray_nest` → `q1_eggs`, `tray_tracks` → `q2`; bài 8 `tray_diatoms` → `q4_plankton`, `tray_grass` → thẻ `tray_grass` bài `bao-ve-thien-nhien/luoi-thuc-an`. Brief "Dùng lại hình" ở bài khác đã trỏ theo (*Nước đổi dạng* 05, 06, 07; *Sông hồ* 07; *Âm thanh dưới nước*; *Bảo vệ thiên nhiên* 01, 02, 03; Scientist *Mặt Trăng và thuỷ triều*); *Âm thanh dưới nước* w2 trước trỏ `tray_icy_sea` nay trỏ thẳng `q3_ice` Explorer.
  - Không sửa Quiz. **Đề xuất cho pm** (trùng một phần giữa Chơi và câu `order_sequence`): bài 2 q4 (đá → sông → biển), bài 5 q4 (nước sáng → mờ → tối), bài 8 q4 (phù du → tôm tí hon → cá nhỏ → cá ngừ). Chơi đều khác thẻ hoặc dài hơn, nhưng pm có thể đổi các câu q4 đó sang dạng khác khi gỡ `topic_quiz_same_sequence`. Bài 7 q1, q4, q5 mỗi câu hỏi một con vật giữ mình bằng cách nào, chồng một phần với giỏ.
  - Ngoài phạm vi, để pm biết: vài ảnh bài 4 và bài 6 đã quá ba chỗ trong bài từ SK-066 (bài 4 `tray_branch_coral` năm chỗ, `explore_skeleton` bốn; bài 6 `explore_humpback` bốn). Thẻ Chơi mới giữ đúng ảnh cũ nên không tăng số chỗ; chưa sửa.
- (content-editor 05/12) lô 2 *Nước đổi dạng* (7/7 bài, nháp AI): khay cũ thay bằng Chơi mới; `_topic.md` Lộ trình sửa `play`, `thinking_tool`, `tier` cả bảy khối, thêm dòng tóm tắt. Dạng: giỏ · `row` · giỏ · `axis` · giỏ · `stack` · `row` capstone; đường bậc 1·1·2·2·2·3·4 (đúng Bảng rà). Cùng khuôn lô 1: nhãn thẻ EN ≤ 18 / VI ≤ 17, từ EN ≤ 10; `feedback` ≤ 10 từ, hỏi cách nghĩ, không nói ô hay giỏ; lời Chơi EN ≤ 78 / VI ≤ 100 ký tự. Lý do từng bài ở dòng `>` đầu mục Chơi.
  - Giỏ giữ `id` khay cũ, đổi `type` (bài 1, 3, 5); `arrange_board` để `id:` trống, `id` khay cũ thôi dùng (bài 2, 4, 6, 7).
  - **Lệch Bảng rà:** bài 2 chuỗi trên **bãi cát** (cát khô → sóng tràn → bọt khí sủi → cát đầy nước) thay cái chai úp chậu nước: luật chủ đề chỉ cho cái chai ở ô Học và q6; Chơi bằng chai làm lộ đáp án q6 (DOK 3); chai úp thẳng không sủi bọt, dễ dạy sai. Bài 4 thẻ là bốn *nơi có nước* (vũng đóng băng → băng hồ đang tan → bãi biển nắng → suối nước nóng), không ô mốc, không số đo: ảnh suối và biển nông đã là lựa chọn q1, nồi nước sôi không vào Chơi (G3), cột băng nhỏ giọt là thẻ q2. Bài 7 ráp thêm ý bài 1 (sông chảy). Bài 1, 3, 5, 6 như Bảng rà (bài 6 nhãn tầng nói độ cao: High in the sky · Near the ground · On plants).
  - Bỏ hết nhóm `limit` (ánh sáng, đá cuội và cát, rất nóng, nước trên mặt đất, nơi ấm); ý của chúng đã có ở Học hoặc Quiz. Bài 5 "Slow drying" thành giỏ thật.
  - **Ảnh gốc chuyển chỗ:** bài 2 `tray_still_lake` → `q1_water`, `tray_kite` → `q3_kite`, `tray_seeds` → `q3_seeds`; bài 6 `tray_sea_fog` → từ `fog`, `tray_peak_cloud` → thẻ Chơi bài 7 (giữ khoá); bài 7 `tray_penguins` → từ `pole`. Ảnh thôi dùng: `tray_rainbow` (bài 1), `tray_raindrops` (bài 2). Brief "Dùng lại hình" ở bài khác đã trỏ theo: *Âm thanh sinh ra từ rung động*, *Nguồn sáng trong tự nhiên*, *Mặt hồ, gương*, *Lá làm thức ăn cho cây*, *Hạt đi xa*, *Sông hồ* bài 2 (`tray_still_lake`; `tray_waterfall` → `q3_waterfall` *Đại dương* bài 3), *Sông hồ* bài 6 (`tray_peak_cloud` nay ở bài 7).
  - Không sửa Quiz. **Đề xuất cho pm** (trùng một phần Chơi và Quiz, khác thẻ): bài 2 q4 (vỏ ốc khô → bọt → đầy nước), bài 4 q4 (lạnh nhất → nóng nhất, giấy cắt), bài 6 q5 (sương mù và mây cùng một thứ). Bài 7 chồng ý một phần với *Sông hồ* bài 6 (bay hơi → mây) và bài 1 (sông từ băng tan); Chơi không dùng chữ "vòng", "cycle", "tuần hoàn". Bài 7 có `[CẦN KIỂM]` tuyết sinh ra trong mây lạnh.
- (content-editor 05/12) lô 1 khớp hình thật của designer (nhận cả sáu lệch ở Thảo luận, không đổi khoá, `id:`, DOK, đáp án, chữ Spoken):
  - Bài 4: `q6` brief ảnh san hô sừng hươu FKNMS mới, `vocab.coral` "Dùng lại hình `q6`"; `alt` cả hai đổi "Branching coral with a few small fish" · "San hô nhiều nhánh, có vài con cá nhỏ" (ảnh khác `tray_branch_coral`, nên không giữ chung chữ). `vocab.skeleton` brief san hô sao, `alt` "Close-up of hard coral with many round cups" · "San hô cứng chụp cận, có nhiều ô tròn nhỏ". Ghi chú hoạ sĩ thêm dòng ảnh mới.
  - Bài 6: `vocab.nest` brief ảnh USFWS mới, `alt` "Sea turtle eggs in a sandy nest" · "Trứng rùa biển trong tổ cát". `vocab.humpback_whale` trỏ `arrange_swim_back`, `alt` đổi theo đúng chữ thẻ đó ("A mother whale and her bigger calf swimming"). Brief `arrange_swim_back` theo ảnh thật (National Marine Sanctuaries, nhìn từ trên). Nhận cách tách bản cắt: `q1_eggs` 5:2, `q2_nest` vuông là mục gốc; `q4_eggs` và *Bờ biển* `q2_nest` trỏ `q2_nest`. Câu ví dụ `humpback_whale` nói vây ngực dài; ảnh mới có thể không thấy vây, câu vẫn đúng nên giữ.
  - Bài 8: `q4_krill` brief ghi mục gốc riêng (bản cắt vuông cũ), từ `krill` trỏ `q4_krill`; `arrange_sun` ghi cắt vuông riêng.
  - Bài 1: `tray_shelf_group` brief ghi mục cắt vuông riêng từ ảnh Koh Mak của `explore_sandy`, `alt` giữ chung chữ; `tray_seamount_peak` brief theo ảnh NOAA `Expl0005` (bỏ "vài con cá", thêm bọt biển vàng). Bài 2 `arrange_salt_stays` ghi cắt vuông riêng.
  - Bài 3: brief bốn thẻ thuỷ triều ghi **cả bốn dựng lại** từ bộ mảnh (không cắt từ khung cũ), lớp cát ướt chạy tới đường triều lên cao nhất, nước rút hai vũng, triều xuống ba vũng, nước dâng hai lưỡi sóng bọt trắng. Sửa theo ở ghi chú hoạ sĩ bài 3 và `_topic.md` (bảng hình vẽ, cột cuối `explore_tide`). `alt` giữ nguyên.
  - Bài 5: nền `stack` khớp brief sẵn; ghi chú hoạ sĩ và `_topic.md` thêm tuyết biển li ti. `_topic.md` Hình dùng chung: `q1_eggs`, `q1_food` ghi bản cắt riêng.
- (content-editor 05/12) lô 2 khớp hình thật của designer (nhận cả bốn lệch ở Thảo luận; không đổi khoá, `id:`, DOK, đáp án, chữ Spoken; nhãn thẻ và `feedback` vẫn đúng với hình mới):
  - Bài 7 `arrange_icy_peak`: brief trỏ `tray_snow` *Nguồn sáng trong tự nhiên* (đỉnh Pumori, cắt bỏ người leo núi); `alt` chép đúng chữ ảnh chung "A snowy mountain peak shining in the sun" · "Đỉnh núi tuyết sáng loá dưới nắng". Brief `explore_all_year` bỏ vế thẻ dùng lại; ghi chú hoạ sĩ (bảng Chơi, dùng lại từ chủ đề khác, số chỗ dùng) sửa theo. *Nguồn sáng* `tray_snow` brief ghi thêm chỗ dùng này (ba chỗ, đủ trần).
  - Bài 3 `tray_frozen_falls`: brief "chụp gần từ dưới lên, thấy chùm cột băng và cây rừng phía trên", ghi nguồn Tongass; `alt` "A frozen waterfall with long ice columns" · "Thác nước đóng băng, có những cột băng dài" (ảnh cận, không còn thấy "thác nhỏ" trọn vẹn). Ghi chú hoạ sĩ sửa theo.
  - Bài 5 `tray_slow_group`: brief vũng rộng nâu trà, dương xỉ và cỏ quanh mép, bỏ "ngày trời xám"; `alt` "A still brown pool in deep forest shade" · "Vũng nước nâu lặng trong bóng râm của rừng". Ghi chú hoạ sĩ sửa theo.
  - Bài 4 `arrange_beach`: brief trỏ `tray_shelf_group` *Đáy biển có gì*; `alt` vốn đã trùng chữ ảnh đó, giữ. Ghi chú hoạ sĩ sửa theo. Lựa chọn `q1_beach` bài 7 vẫn trỏ `explore_sandy` như cũ (ngoài lô).
- (content-editor 05/12) sửa cảnh báo lô 1–2 theo báo cáo validate của dev (không đổi khoá, `id:`, DOK, đáp án; `topic_quiz_same_sequence`, `warmup_same_format` pm đã chấp nhận). Chữ Spoken đã đổi, **cần clip lại**:
  - `alt_words_en` (EN ≤ 10 từ, sửa cùng chữ mọi chỗ dùng chung ảnh): *Đại dương* bài 7 `explore_safe` "A grown-up and child by a rocky tide pool" (kèm bảng hình `dai-duong/_topic.md`); bài 7 `tray_hide_group` "A small fish peeking out of a rock hole"; *Nước đổi dạng* bài 2 `q3_kite` và chỗ dùng lại *Cây sống thế nào* bài 3 (chỗ mượn ảnh, dòng 116, ngoài lô) "A long string of kites high in a cloudy sky"; bài 6 `q2_condense` và từ `condense` "A misty glass of ice water with drops outside"; bài 7 `explore_frozen` "A penguin walking across wide, snowy sea ice" · VI "Chú chim cánh cụt đi trên mặt băng biển rộng phủ tuyết". Các `alt.vi` khác giữ.
  - `age_words_en`: *Nước đổi dạng* bài 6 `play` `messages.start.en` "Vapour cools high up, near the ground, or on plants." (mười từ; VI giữ).
  - `hint_reveals_answer`: *Đại dương* bài 3 q1 `hint` "Look at the waves. What pushes on the water?" · "Em nhìn những con sóng. Cái gì đẩy lên mặt nước nhỉ?" (bản cũ VI có chữ "gió"); bài 8 q2 `hint` "Think of a leaf on a moving stream." · "Em nghĩ tới chiếc lá nằm trên dòng suối đang chảy nhé." (bản cũ VI có chữ "trôi").
  - Không tăng `version` khối (để dev quyết theo quy ước pipeline nếu cần).
- (content-editor 05/12) lô 3 *Hệ Mặt Trời* (8/8 bài, nháp AI): khay cũ thay bằng Chơi mới; `_topic.md` Lộ trình sửa `play`, `thinking_tool`, `tier` cả tám khối, thêm dòng tóm tắt. Dạng: `row` · giỏ · `axis` · `cycle` · giỏ · `axis` · `row` · giỏ capstone (ba giỏ có giỏ "Cả hai"); đường bậc 1·1·2·2·2·2·2·4. Ngưỡng SK-116: nhãn thẻ EN ≤ 22 / VI ≤ 21 ký tự, từ EN ≤ 10; `feedback` ≤ 10 từ, hỏi cách nghĩ, không nói ô hay giỏ; lời Chơi EN ≤ 78 / VI ≤ 100 ký tự, mỗi câu EN ≤ 10 từ. Lý do từng bài ở dòng `>` đầu mục Chơi.
  - Giỏ giữ `id` khay cũ, đổi `type` (bài 2 `15500ea2-…`, bài 5 `eab27e69-…`, bài 8 `f4a5463c-…`); `arrange_board` để `id:` trống, `id` khay cũ thôi dùng (bài 1 `65cf0861-…`, bài 3 `0b0b9fab-…`, bài 4 `09fc7184-…`, bài 6 `01c74046-…`, bài 7 `f5a43ee7-…`).
  - **Lệch Bảng rà:** bài 1 bốn ảnh bầu trời thật trong một ngày (mọc → trưa → lặn → đêm), không phải bốn thẻ "nhà em quay về phía Mặt Trời…" (đó là bốn khung sơ đồ của câu q4); vì chuỗi theo thời gian nên `thinking_tool: sequence` thay `causal_chain`, vẫn `row` bậc 1. Bài 3 trục gần → xa là mây → Mặt Trời → sao ban đêm (mây thay Mặt Trăng: bài 3 chưa dạy Mặt Trăng gần hơn Mặt Trời; mây che được Mặt Trời là bằng chứng bé thấy ngay). Bài 4 ô mốc là trăng tròn (trăng non không chụp được); hai thẻ bán nguyệt ghi "Shrinking Moon" · "Trăng đang khuyết" và "Growing Moon" · "Trăng đang tròn dần" để chỉ có một thứ tự đúng. Bài 7 ô mốc cuối là hố thiên thạch (ô Học thứ năm), thẻ "Lands on the ground" mang ảnh thiên thạch. Bài 8 thẻ "ba vật thẳng hàng" đổi thành "Not every month" · "Hiếm khi xảy ra" (thẻ thẳng hàng cùng hình với thẻ "Mặt Trăng ở giữa"); ý thẳng hàng chuyển vào lời `done`. Bài 2, 5, 6 như Bảng rà.
  - Bỏ hết nhóm `limit` (đèn lồng, đèn hình cầu, đèn đường, cú, tuyết, tia sét, pháo hoa, hòn cuội, trăng lưỡi liềm, mây che Mặt Trời, hoàng hôn…); ý của chúng còn ở Học hoặc Quiz.
  - **Ảnh gốc chuyển chỗ:** bài 1 `tray_ball` → `q2_sphere` (từ `sphere` trỏ theo); bài 2 `tray_owl` → `q3_owl`, `tray_snow` → `q4_winter` (ô Học `explore_opposite` trỏ theo; từ `orbit` đổi sang `explore_system`); bài 3 `tray_street_lamps` → `q3_lamps`, `tray_stars_desert` → `q3_desert`; bài 7 `tray_comet_two` → `q5_comet` (từ `tail` trỏ theo), `tray_iron_meteorite` → `q2_meteorite` (từ `meteorite` trỏ theo); bài 8 `tray_total_solar` → `q1`, `tray_lunar_red` → `q5`, `tray_cloud_sun` → `q1_cloud`, `tray_solar_partial` → `q3_solar`, `tray_lunar_partial` → `q3_lunar`. Ảnh thôi dùng: `tray_lantern` (bài 3), `tray_garden_lamp` (bài 4). Brief "Dùng lại hình" ở bài khác đã trỏ theo: *Nước đổi dạng* 06, 07 và *Sông hồ* 06 (`tray_snow` → `q4_winter`); Scientist *Sao có nhiều màu* (`q3_lamps`); *To và nhỏ, gần và xa*, *Nguồn sáng trong tự nhiên*, *Ánh sáng đi theo đường thẳng*, *Cầu vồng* (`q1_cloud`, `q1`); Scientist *Làm sao biết Trái Đất tròn* (`q3_lunar`).
  - Không sửa Quiz (chỉ sửa dòng brief khi ảnh gốc chuyển về Quiz). **Đề xuất cho pm** (trùng một phần Chơi và Quiz, khác thẻ hoặc khác góc nhìn): bài 1 q4 (cùng chuỗi mọc → trưa → lặn → đêm nhưng là sơ đồ nhìn từ vũ trụ); bài 2 q3; bài 3 q5 (xếp cỡ, Chơi xếp khoảng cách, khác trục); bài 4 q4 (nửa vòng lớn dần, Chơi trọn vòng); bài 5 q3 (chọn hành tinh đá); bài 6 q4; bài 7 q4 (ba bước, Chơi năm bước); bài 8 q4 (thẻ "Mặt Trăng ở giữa", "Trái Đất ở giữa" cùng nhãn với lựa chọn `q4_solar`, `q4_lunar`, khác hình) và q5 (trăng tròn). Đề xuất giữ như lô 1, 2.
  - Để pm biết: ảnh hành tinh bài 5, 6 và hai thẻ bài 7 (`tray_fireball`, `tray_meteorite`) trùng ảnh lựa chọn Quiz như khay cũ (cảnh báo `option_and_card` có từ trước, không tăng; luật "một vật một ảnh trong chủ đề"). Bài 8 ảnh nhật thực toàn phần, nguyệt thực toàn phần mỗi ảnh ở gốc cộng ba chỗ dùng lại (như khay cũ: gốc cộng ba).
- (pm 05/12, lượt 9) Trả lời content-editor lô 3: (1) Nhận cả bốn chỗ lệch Bảng rà (bài 1 `sequence` ảnh trời thật, bài 3 mây thay Mặt Trăng, bài 4 mốc trăng tròn, bài 8 thẻ "Hiếm khi xảy ra") và lệch nhỏ bài 7. (2) Giữ chỗ Chơi trùng một phần Quiz như lô 1–2. (3) `option_and_card` và ảnh nhật/nguyệt thực gốc + ba: nhận nếu validate chỉ cảnh báo; nếu thành lỗi thì designer thêm một ảnh khác cho một chỗ dùng lại. (4) Giữ "Không là hành tinh đá" (21 ký tự, trong luật SK-116); đổi khi ios-dev xác nhận nhãn giỏ rộng hơn. (5) `[CẦN KIỂM]` bài 8 giữ cờ, không chặn.

- (dev 05/12, lô 3 pipeline, lượt 9b, chạy chung SK-109) Không sửa chữ `.md` nào ngoài `id:`.
  - `ids` *Hệ Mặt Trời*: **5 id mới**, đúng năm khối `arrange` trống (bài 1, 3, 4, 6, 7).
  - `validate --min-app-version 0.4.0 --topic-summary --key-points`: **0 lỗi**, 10 cảnh báo (`md_needs_check` 9, `warmup_same_format` 1 ở bài 3: ba câu Khởi động cùng `true_false`). Lộ trình row · giỏ · axis · cycle · giỏ · axis · row · giỏ (4 dạng), bậc 1·1·2·2·2·2·2·4, dãy Quiz trùng 0, **`topic_route_mismatch` 0**. `--key-points` 24/24 ghép một ô. Không có `arrange_label_long`/`play_message_long` mới.
  - `images fetch` 0 lỗi; `images check` lần đầu **image_small 5** (bài 7 `explore_meteorite`, `q3_meteorite`, `q4_ground` 512×358; bài 8 `w1_meteorite` 512×358, `q3_lunar` 512×514): ảnh cache là bản Commons nhỏ, crop hẹp. Chạy `images fetch --larger` cho chủ đề (12 ảnh tải lại bản Commons lớn hơn, cùng file nguồn và crop, không đổi file chọn ảnh) → **lệch khung 0 · image_small 0 · image_reused 54** (places_in_lesson 23, option_and_card 13, twice_in_run 18; pm đã nhận tới 61). Năm file chọn ảnh có `same_as` đổi (*To và nhỏ, gần và xa*, *Ánh sáng đi theo đường thẳng*, *Nguồn sáng trong tự nhiên*, *Vòng tuần hoàn của nước*, *Băng ở hai cực và trên núi cao*): check **lệch khung 0 · image_small 0 · image_reused 0**.
  - `import` *Hệ Mặt Trời* và bốn chủ đề có `same_as` đổi (chỉ dòng brief đổi). TTS EN/VI `--no-review` cả năm: bốn chủ đề kia **0 clip mới** (chữ Spoken không đổi); *Hệ Mặt Trời* EN **84 mới**, VI **83 mới**, còn cờ 3 clip mới (cần nghe tai): bài 2 "Dơi bay ra buổi tối", "Dơi thức dậy khi trời tối. Bao lâu một lần?" (một lượt máy nghe "giời"), bài 5 "Các vì sao là hành tinh, hay là những mặt trời ở xa?" ("vị sao"). File cờ chung: `content/.build/tts/vi-asr-flags-sk109-sk117l3.md`.
  - **Build** `--min-app-version 0.4.0`: **`content_version` `a4640f32a8dd`** · 33 chủ đề / 231 bài · 52.590 asset · 1.779,2 MB. `version` đổi so với `cc7854f05ce4`: `he-mat-troi` a279a4766d24 (Chơi mới), `nuoc-doi-dang` 6c5b60f81ee2 và `song-ho-va-vong-tuan-hoan-nuoc` aa7f38d1daec (`same_as` đổi), `be-mat-trai-dat` ff83ae22cb46, `da-va-dat` 1ca5d74cf030, `thoi-tiet-va-thien-tai` 9fec60f1f08a, `dai-duong` de94c412108c (ảnh dùng chung với *Hệ Mặt Trời* được `--larger` tải lại bản lớn hơn nên đổi hash; nội dung chữ không đổi), mới `di-truyen-va-thich-nghi`. `am-thanh-quanh-ta`, `anh-sang-bong-va-cau-vong` giữ `version`. **`check-pack.sh` exit 0**, ảnh lỗi 0, audio thiếu 0.
  - Validate cả `content/`: `arrange_label_long` 106, `play_message_long` 5, bằng lần trước (lô 3 không thêm dòng nào); 14 lỗi đều ở SK-110 `trai-dat-dang-nong-len` (đang soạn, ngoài gói).
  - → tester: kiểm Chơi mới tám bài *Hệ Mặt Trời* trên gói `a4640f32a8dd`; ảnh bảy chủ đề đổi `version` vì ảnh tải lại bản lớn hơn nên nhìn sắc hơn, không đổi khung (check lệch khung 0).
- (ios-dev 05/12, lượt 9, lô 3, gói `a4640f32a8dd`) `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` thêm ba test *Hệ Mặt Trời* (`new-solar-system`): `testSolarLesson4CycleToReward` (bài 4 `cycle` chơi trọn tới Thưởng), `testSolarLesson8ThreeBasketsToReward` (bài 8 capstone `sort_into_groups` ba giỏ: kiểm 3 giỏ cùng hiện, xếp hết thẻ, quiz, Tổng kết, Thưởng), `testEverySolarLessonOpensItsPlay` (8 bài mở thẳng Chơi, mỗi bài hiện giỏ hoặc bảng, không còn khay). Quyết định: tách phần mở-từng-bài thành helper `openEveryPlay` và phần quiz→Thưởng thành `quizToReward` dùng chung cho bảng và giỏ; test lô 1–2 giữ tên và hành vi. Chỉ `build-for-testing`, chưa chạy.
## Câu hỏi còn mở
—

## Thảo luận

- (content-editor 05/12, lô 1 *Đại dương*) → designer: hình mới cần làm, theo bài (brief đầy đủ ở từng thẻ trong bài):
  - Bài 1: một ảnh chụp, thẻ `tray_seamount_peak` (đỉnh núi ngầm đá trơ dưới sâu, NOAA).
  - Bài 3: bốn thẻ giấy cắt vuông 1:1 cùng cảnh `explore_tide`: `arrange_high`, `arrange_low` (cắt hay dựng lại từ hai khung có sẵn), `arrange_going_out` (dải cát ướt sẫm phía trên mép nước), `arrange_coming_in` (sóng nhỏ lên cát khô) là hai hình mới.
  - Bài 5: nền `stack` giấy cắt 5:6 (`arrange.background_image`), ba tầng sáng · xanh thẫm · tối, đáy bùn; dùng bộ mảnh `explore_light`, không con vật, không rong, không chấm sáng.
  - Bài 6: một ảnh chụp, thẻ `arrange_swim_back` (cá voi lưng gù mẹ và con đã lớn bơi ngoài khơi; phải khác hẳn `explore_humpback`).
  - Bài 7: ba ảnh giỏ chụp, khác loài với thẻ: `tray_shut_group` (hàu khép vỏ trên đá), `tray_cling_group` (ốc nón bám đá), `tray_hide_group` (cá bống đá ló khỏi hốc).
  - Bài 2, 4, 8: không hình mới. Cắt thêm bản vuông 1:1 cho thẻ dùng lại ảnh khung khác: bài 2 `arrange_salt_stays` (từ `explore_salt_stays`), bài 8 `arrange_sun` (từ ảnh gốc `q5_top`).
  - Đổi khoá trong file chọn ảnh theo dòng "Ảnh gốc chuyển chỗ" ở Quyết định đã ghi; `tray_grass` chuyển mục gốc sang file chọn ảnh của `bao-ve-thien-nhien/luoi-thuc-an` (cùng khoá).
- (content-editor 05/12, lô 1) → dev: tám bài có chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, nhãn giỏ, nhãn thẻ, `feedback`). Năm khối `arrange` có `id:` trống, chạy `ids` theo thứ tự `_topic.md`; `id` khay cũ của bài 2, 3, 5, 6, 8 thôi dùng. Bài 1, 4, 7 giữ `id` khối `tray`, đổi `type` sang `sort_into_groups`. Chưa chạy `content-cli`.
- (content-editor 05/12, lô 2 *Nước đổi dạng*) → designer: hình mới cần làm, theo bài (brief đầy đủ ở từng thẻ trong bài):
  - Bài 1: không hình mới (ảnh giỏ dùng `q3_ice`, `q3_waterfall`, `explore_sky`).
  - Bài 2: ba thẻ giấy cắt vuông 1:1 cùng bờ cát với `explore_space`: `arrange_dry_sand`, `arrange_sand_bubbles`, `arrange_wet_sand`; thẻ `arrange_wave_in` cắt vuông từ hình câu q4.
  - Bài 3: một ảnh chụp, thẻ `tray_frozen_falls` (thác nhỏ giữa rừng đóng băng; phải khác `frozen_waterfall_card` bài 4).
  - Bài 4: không hình mới; cắt vuông `arrange_lake_thaw` (từ `explore_three` bài 1), `arrange_beach` (từ `explore_sandy` Explorer).
  - Bài 5: một ảnh chụp, ảnh giỏ `tray_slow_group` (vũng nước lặng trong bóng râm rừng ngày xám, không giọt mưa, khác `tray_puddle`).
  - Bài 6: nền `stack` giấy cắt 5:6 ba tầng trời · khoảng không thung lũng · ngọn cỏ, không mây, sương mù, giọt nước; cắt vuông `arrange_cloud` (từ `q2_cloud`), `arrange_fog` (từ `explore_fog`).
  - Bài 7: không hình mới; cắt vuông năm thẻ dùng lại (`explore_all_year`, `explore_melting_faster`, `explore_water`, `tray_sunny_sea`, `tray_snow`) và `tray_peak_cloud` cắt sát một đỉnh (bản cũ khó đọc ở cỡ thẻ).
  - Đổi khoá file chọn ảnh theo dòng "Ảnh gốc chuyển chỗ" lô 2 ở Quyết định đã ghi; `tray_peak_cloud` chuyển mục gốc từ file chọn ảnh bài 6 sang bài 7 (cùng khoá).
- (content-editor 05/12, lô 2) → dev: bảy bài có chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, hai đầu trục bài 4, nhãn tầng và nền `alt` bài 6, nhãn thẻ, `feedback`). Bốn khối `arrange` có `id:` trống (bài 2, 4, 6, 7), chạy `ids` theo thứ tự `_topic.md`; `id` khay cũ thôi dùng: bài 2 `f9145cb5-…`, bài 4 `eeeea0b6-…`, bài 6 `fa314c9e-…`, bài 7 `23fed60a-…`. Bài 1, 3, 5 giữ `id` khối `tray`, đổi `type` sang `sort_into_groups`. Chưa chạy `content-cli`; nhờ chạy `validate` và `images check` (nhất là số chỗ dùng ảnh và luật ảnh lựa chọn không làm thẻ).
- (designer 05/12, lô 1) → content-editor: file chọn ảnh lệch brief ở sáu chỗ, nhờ sửa dòng brief cho khớp (không đổi chữ trẻ đọc):
  - Bài 4 `q6`, `vocab.coral`: không còn "Dùng lại hình `tray_branch_coral`", nay là ảnh san hô sừng hươu mới (lý do: gỡ lỗi ảnh dùng 5 chỗ). Đề xuất brief `q6`: "[ảnh] San hô sừng hươu sống màu nâu vàng trong nước xanh thẫm, vài con cá nhỏ; NOAA. Từ khoá tìm ảnh (EN): staghorn coral Florida Keys NOAA"; `vocab.coral`: "Dùng lại hình `q6`."
  - Bài 4 `vocab.skeleton`: ảnh mới, cận cảnh san hô sao có nhiều ô tròn, thay cho "Dùng lại hình `explore_skeleton`" (ảnh đó đã dùng ở 4 chỗ). Đề xuất brief: "[ảnh] Cận cảnh khối san hô sao còn sống, nhiều ô tròn nhỏ. Từ khoá tìm ảnh (EN): Montastraea cavernosa close up".
  - Bài 6 `vocab.nest`: ảnh mới, trứng rùa trong hố cát (USFWS), thay cho "Dùng lại hình `q1_eggs`" (ảnh đó đã dùng ở 4 chỗ). Đề xuất brief: "[ảnh] Trứng rùa biển tròn trắng trong hố cát. Từ khoá tìm ảnh (EN): loggerhead turtle eggs nest".
  - Bài 6 `vocab.humpback_whale`: nay trỏ `arrange_swim_back` (mẹ và con nhìn từ trên), không còn trỏ `explore_humpback`. `alt` "A big whale and a baby whale swimming" vẫn đúng. Đề xuất brief: "Dùng lại hình `arrange_swim_back`."
  - Bài 6: ảnh tổ trứng giữ mục gốc ở `q2_nest` (bản cắt vuông cũ của `tray_nest`), `q1_eggs` giữ bản cắt 5:2 riêng. *Bờ biển* `q2_nest` trỏ `q2_nest` bài 6, không trỏ `q1_eggs` như brief, để giữ đúng bản cắt cũ. Cùng một ảnh, không cần sửa brief nếu chấp nhận.
  - Bài 8 `q4_krill`: mục gốc giữ bản cắt vuông cũ của `tray_krill`, không trỏ `q1_food` bài 6 (bản cắt 5:2). Cùng một ảnh.
- (designer 05/12, lô 2 *Nước đổi dạng*) → content-editor: file chọn ảnh lệch brief ở bốn chỗ, nhờ sửa dòng brief cho khớp (không đổi chữ trẻ đọc):
  - Bài 7 `arrange_icy_peak` (ô mốc "Icy peak"): **không dùng `explore_all_year`**. Ảnh đó là hoa dại ở tiền cảnh; đỉnh núi chỉ là một dải mờ ở mép trên, cắt vuông thì ở cỡ thẻ không đọc ra núi băng. Đã dùng ảnh đỉnh Pumori phủ tuyết băng trên trời xanh (`tray_snow` của *Nguồn sáng trong tự nhiên*, Vyacheslav Argenberg, CC BY 4.0), cắt vuông bỏ nhóm người leo núi nhỏ ở ảnh gốc. Trong bài 7, ảnh này chỉ dùng một chỗ. Đề xuất brief: "Dùng lại hình `tray_snow` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien` (cắt vuông 1:1, đỉnh núi phủ tuyết băng, bỏ người leo núi). Từ khoá tìm ảnh (EN): snowy mountain peak blue sky". Dòng `>` tóm tắt cuối bài ("`arrange_icy_peak` (từ `explore_all_year`…)") và mục dùng lại cũng sửa theo.
  - Bài 3 `tray_frozen_falls`: ảnh thác băng ở Tongass (USDA Forest Service Alaska, PD). Ảnh chụp gần từ dưới lên: chùm cột băng dài rủ theo vách đá, thông ở phía trên. Brief muốn "chụp từ xa vừa đủ thấy cả thác", nhưng các ảnh thác đóng băng giữa rừng hợp lệ khác đều có người, hoặc là hẻm đá trống không có rừng. Ảnh vẫn khác hẳn `frozen_waterfall_card`. Đề xuất bỏ vế "chụp từ xa vừa đủ thấy cả thác", thay bằng "chụp gần từ dưới lên, thấy chùm cột băng và cây rừng phía trên".
  - Bài 5 `tray_slow_group`: vũng nước mùa xuân lặng dưới tán rừng rậm (Nicholas A. Tonelli, CC BY 2.0). Vũng rộng hơn một vũng mưa, nước màu nâu trà vì lá mục. Không có vệt nắng, không có giọt mưa. Đề xuất brief: "[ảnh] Vũng nước lặng trong bóng râm dày dưới tán rừng, dương xỉ và cỏ quanh mép, nước nâu trà, không vệt nắng, không giọt mưa…". Nếu `alt` có chữ "puddle" thì vẫn đúng.
  - Bài 4 `arrange_beach`: trỏ `tray_shelf_group` của *Đáy biển có gì* (bản cắt vuông có sẵn từ lô 1 của cùng ảnh Koh Mak `explore_sandy`). `same_as` không sang được Explorer. Cùng một ảnh, không cần sửa brief nếu chấp nhận.
  - Nhỏ, không cần sửa: bài 2 `arrange_wave_in` dựng lại hình q4 ở khung vuông bằng cùng bộ mảnh, không cắt từ khung 4:3. *Âm thanh* bài 1 `q1_lake` vẫn trỏ bản cắt 5:2 riêng ở *Nguồn sáng* (cùng ảnh Mirror Lake, cùng khung với `q1_water`).
- (dev 05/12) lô 1–2 pipeline (chạy chung SK-107; lượt đầu bị ngắt giữa TTS VI *Đại dương* 05, lượt này chạy tiếp):
  - Lượt trước: `ids` 9 id mới (khối `arrange` *Đại dương* 2, 3, 5, 6, 8; *Nước đổi dạng* 2, 4, 6, 7); `validate` 0 lỗi; `images fetch` 25 file chọn ảnh 0 lỗi, `images check` lệch khung 0, image_small 2 có từ trước (*Đại dương* 05 `q3_jelly`, `q4_black`, 227×267), image_reused 44.
  - Sau bản sửa cảnh báo của content-editor: `validate --topic-summary` *Đại dương* 0 lỗi, 15 cảnh báo (`md_needs_check` 9, `topic_quiz_same_sequence` 4, `warmup_same_format` 2); *Nước đổi dạng* 0 lỗi, 16 (8 · 3 · 5). Cảnh báo chữ (`alt_words_en`, `age_words_en`, `hint_reveals_answer`) hết. *Cây sống thế nào* 0 lỗi; bài 3 hết cảnh báo; còn 10 cảnh báo chữ có từ SK-095 ở bài 2, 4, 6, 7, 8, 9 (ngoài lô, để pm xếp). `import` ba chủ đề.
  - `alt` không có audio, nên chữ Spoken đổi thật chỉ là hint `dai-duong/03` q1, `dai-duong/08` q2, `nuoc-doi-dang/06` `start`. Vẫn chạy TTS EN lại cả 15 bài + *Cây sống* 03 để JSON tts mang chữ mới (VI đọc JSON do EN ghi): **EN 3 clip mới** (mỗi bài có Spoken đổi một clip). VI `--no-review`: *Đại dương* 01–05 lượt trước 47 clip, lượt này 03: 1, 06: 10, 07: 12, 08: 14; *Nước đổi dạng* 01–07: 9 · 10 · 14 · 11 · 11 · 10 · 13 → **VI lượt này 115 clip mới**; *Cây sống* 03: 0.
  - Biến thể như SK-106 (`--recheck`, `--max-variants 8`) cho 13 chuỗi: 8 chuỗi còn cờ sau 4 biến thể mặc định, cộng 5 chuỗi *Đại dương* 05 chưa có lượt tự kiểm vì bị ngắt. 6 chuỗi sạch; còn cờ "Rong biển…" (máy nghe "rồng"), "Đá cuội" ("cụi"), "Đọng trên cây cỏ" ("động"), "Nắng sưởi ấm…" ("rưỡi"); cờ y vậy ở mọi biến thể và ở clip "rong biển" cũ, nên nghiêng về Whisper nghe nhầm. Bảng đủ: `content/.build/tts/vi-asr-flags-sk107-sk117.md` (2210 clip VI · còn cờ 170 · mới so với gói 4f574e0bd696: 49). → tester/Duy nghe tai ba câu "Rong biển cao", "Đọng trên cây cỏ", "Nắng sưởi ấm biển".
  - `hashdiff.py` trên `content/.build/tts`: 0 chữ có hơn một hash (44684 chữ khác nhau).
  - `build` 249 file `--min-app-version 0.4.0` (không gồm `lich-su-trai-dat-va-su-song`); swap trước build 11139 / 12288 MB. Lần đầu lỗi credit ảnh dùng chung ở SK-107 (`title` lệch, đã sửa, xem SK-107 Thảo luận `dev (05/12, pipeline 2)`). Kết quả: **`content_version` 44778bfee12d** · 31 chủ đề · 218 bài · 48828 asset (audio vi 22285, en 21880, ảnh 4663) · 1633,7 MB (gói trước 4f574e0bd696: 30 · 210 · 46365 · 1530,9 MB). Đổi `version`: `dai-duong` 20f329d9ad2c, `nuoc-doi-dang` 0c57ee036d36, `song-ho-va-vong-tuan-hoan-nuoc` bf4dda62eb67 và `cay-song-the-nao` ab7787254582 (khoá ảnh dùng lại đổi theo "Ảnh gốc chuyển chỗ"; brief không vào gói), mới `da-dang-su-song` 0d9eb7cd636d. Các chủ đề khác giữ `version`. Build image_small trong lô: chỉ hai ảnh *Đại dương* 05 có từ trước.
  - **check-pack chưa xong (chỗ dừng):** lượt đầu chạy quá 10 phút ở bước kiểm ảnh (sips) và bị ngắt; phần đã in đều khớp (sha256 + size, tên asset = sha, 0 `brief`, audio thiếu file 0, en 21880 / vi 22285 / ảnh 4663 khớp manifest). Lượt hai (08:41) chưa xong khi hết lượt. Chạy lại `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` (~15–20 phút) để lấy exit code và dòng "ảnh: … lỗi: N".
  - → ios-dev: gói chưa đổi định dạng; sàn `ContentPackTests` ≥ 31 chủ đề / ≥ 218 bài khớp gói này. → tester: kiểm Chơi mới của 15 bài theo tiêu chí; `KeyPointPicturesTests` có thể đỏ ở `da-dang-su-song` như SK-107 đã báo.
- (content-editor 05/12, lô 3 *Hệ Mặt Trời*) → designer: hình mới cần làm, theo bài (brief đầy đủ ở từng thẻ trong bài; thẻ cắt vuông 1:1):
  - Bài 1: một ảnh chụp, ô mốc `arrange_sunrise` (Mặt Trời mọc sau dãy đồi, khác `explore_rise` trên biển). Cắt vuông `arrange_midday` (từ `q5`), `arrange_sunset` (từ `q6`), `arrange_night` (từ `explore_far_suns` bài 3).
  - Bài 2: một ảnh chụp, thẻ `tray_bats` (đàn dơi bay ra lúc chạng vạng, không cận mặt dơi). Ảnh giỏ dùng giấy cắt có sẵn `explore_orbit`, `explore_spin` (bài 1).
  - Bài 3: một ảnh chụp, thẻ `arrange_far_stars` (trời sao trên hồ lặng hay rặng thông, khác `explore_far_suns`, `q3_desert`). Cắt vuông `arrange_clouds` (từ `q1_white` *Giông, sấm và sét*), `arrange_sun` (từ `q3_sun` *Núi lửa*).
  - Bài 4: một ảnh chụp, thẻ `arrange_shrinking` (trăng cuối tháng sáng **bên trái**). Kiểm `tray_half_day` phải sáng **bên phải** (nếu ảnh đang chọn sáng bên trái thì thay ảnh cùng khoá, không lật ảnh).
  - Bài 5: không hình mới (ảnh giỏ `granite` *Nhìn kỹ các loại đá*, `explore_saturn` bài 6).
  - Bài 6: không hình mới; cắt vuông bốn hành tinh, quả cầu trọn vẹn giữa khung, cỡ gần bằng nhau.
  - Bài 7: ba ảnh chụp: ô mốc đầu `arrange_space_rock` (tiểu hành tinh hay mặt trăng đá nhỏ thật, khác `q4_space`), `arrange_our_air` (lớp không khí mỏng ở mép Trái Đất chụp từ trạm vũ trụ; **không thấy vùng Đông Nam Á**, để khỏi vướng luật bản đồ), ô mốc cuối `arrange_crater` (hố thiên thạch khác Meteor Crater). Cắt vuông `tray_fireball`, `tray_meteorite`.
  - Bài 8: kệ toàn **giấy cắt** style E khung vuông. Hai hình mới: `tray_dark_day` (cánh đồng ban ngày dưới trời tối sầm, đĩa đen có quầng sáng trắng, không người, không con vật ngẩng nhìn), `tray_full_moon_night` (trăng tròn trên mặt ao ban đêm). Bốn bản cắt vuông từ giấy cắt có sẵn: `tray_moon_middle` (từ `explore_solar`), `tray_earth_middle` (từ `explore_lunar`), `tray_blocked` (từ `explore_near_far`), `tray_rare` (từ `explore_moon_orbit` bài 4); hai bản đầu phải khác lựa chọn `q4_solar`, `q4_lunar` (còn mái nhà, nền có chấm sao). Ảnh giỏ dùng ảnh có sẵn `q1`, `q5`, `explore_star` (bài 3).
  - Tổng: **7 ảnh chụp mới + 2 giấy cắt mới**, cộng các bản cắt vuông kể trên.
  - Đổi khoá trong file chọn ảnh theo dòng "Ảnh gốc chuyển chỗ" lô 3 ở Quyết định đã ghi (bài 1, 2, 3, 7, 8 và các bài khác trỏ theo, kể cả `same_as` ở *To và nhỏ, gần và xa*, *Nguồn sáng trong tự nhiên*, *Ánh sáng đi theo đường thẳng*).
- (content-editor 05/12, lô 3) → dev: tám bài có chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, nhãn giỏ, nhãn thẻ, `feedback`, hai đầu trục bài 3 và bài 6); danh sách chữ giữ cũ ghi ở dòng `>` sau `messages` từng bài. Năm khối `arrange` có `id:` trống (bài 1, 3, 4, 6, 7), chạy `ids` theo thứ tự `_topic.md`; `id` khay cũ thôi dùng như ghi ở Quyết định đã ghi. Bài 2, 5, 8 giữ `id` khối `tray`, đổi `type` sang `sort_into_groups`. Chưa chạy `content-cli`; nhờ chạy `validate --topic-summary` (mong `topic_route_mismatch` 0) và `images check` (số chỗ dùng ảnh, `option_and_card`).

- (designer 05/12, lô 3) → content-editor: đề xuất sửa alt/brief cho khớp ảnh đã chọn (không sửa chữ trẻ đọc):
  - Bài 1 `arrange_sunrise`: ảnh có trời cam đậm, không phải "vàng cam nhạt"; nên sửa brief thành "cam".
  - Bài 3 `arrange_far_stars`: alt viết "pine trees", nhưng ảnh là núi có rừng bên hồ (Glacier). Đề xuất alt "Stars over a dark mountain and lake".
  - Bài 4 `tray_half_day`: ảnh 028 cũ sáng phía trên bên trái, sai phía. Đã thay bằng trăng bán nguyệt sáng bên phải trên trời xanh chạng vạng, không phải trời trưa, nên alt cần nói "evening sky". `arrange_shrinking` là trăng hạ huyền (nửa), không phải trăng khuyết lồi; brief nên ghi "half Moon, lit on the left".
  - Bài 5 `tray_not_rocky` trỏ thẳng thẻ vuông `arrange.tray_saturn` ở bài 6; brief nên ghi "dùng lại thẻ Sao Thổ bài 6".
  - Bài 7: `arrange_space_rock` là tiểu hành tinh Eros (NEAR), `arrange_crater` là hố Tenoumer (Đức), không phải Wolfe Creek hay Lonar; brief nên ghi đúng tên. `arrange.tray_meteorite` là ô cắt từ `explore_meteorite`.
  - Bài 8 `tray_rare` trỏ `explore_moon_orbit` (bài 4, đã vuông), không cắt riêng. `tray_blocked` vẽ lại vuông từ mã `explore_near_far`.
  - Ảnh dùng lại tăng 4 dòng `places_in_lesson` (xem Kết quả designer lô 3). Cả bốn là thẻ hay giỏ dùng lại ảnh đúng theo brief. Nếu muốn về đúng số cũ, cần đổi brief để dùng ảnh khác cho `tray_solar_group`, `tray_lunar_group` (bài 8) và `arrange.tray_meteorite` (bài 7); designer sẽ tìm ảnh.
- (content-editor 05/12, lượt 9) áp đề xuất designer lô 3: sửa alt `arrange_far_stars`, `tray_half_day`, `arrange_shrinking`; sửa brief bài 1, 3, 4, 5, 7, 8 theo ảnh đã chọn. Không đổi khoá, `id:`, đáp án, nhãn, `feedback`. Hố Tenoumer ghi ở Mauritania (không phải Đức), [CẦN KIỂM].

## Kết quả designer lô 3 (05/12)

Lô 3 *Hệ Mặt Trời*: file chọn ảnh khớp khoá mới ở cả tám bài, gồm các bài được trỏ theo. Kiểm bằng script: không có khoá `.md` nào thiếu hay thừa, và cả kho Discoverer không có `same_as` gãy. Không sửa `.md`, không build, không chạy tts, không commit.

**Hình giấy cắt** (style E, không nét viền, không gradient, không chữ; bóng nướng sẵn). Mã vẽ ở `design/illustrations/he-mat-troi/sk117.mjs`, SVG trong `design/illustrations/he-mat-troi/svg/`, JPEG 1024 vuông lưu ở `content/images/own/he-mat-troi/nhat-thuc-va-nguyet-thuc.tray.*.jpg`.
- Bài 8, hai hình mới:
  - `tray_dark_day`: trời giữa ngày tối lại, Mặt Trời bị che còn vành nhật hoa.
  - `tray_full_moon_night`: đêm trăng tròn đỏ sẫm.
- Bài 8, ba thẻ vẽ lại vuông, cùng bộ mảnh với hình explore:
  - `tray_moon_middle` (từ `explore_solar`)
  - `tray_earth_middle` (từ `explore_lunar`)
  - `tray_blocked` (từ `explore_near_far`)

**Ảnh mới** (8 ảnh, đều qua `images fetch`; không có chữ, logo, dấu ngày hay mặt người):

| Khoá | Ảnh | Giấy phép |
| --- | --- | --- |
| bài 1 `arrange_sunrise` | Sunrise over the hills, Quebec City (Wilfredor) | CC0 |
| bài 2 `tray_bats` | Bracken Bat Cave (USFWS) | PD |
| bài 3 `arrange_far_stars` | Glacier NP, sao trên núi (NPS/Jacob W. Frank) | PD |
| bài 4 `arrange_shrinking` | Last Quarter 3-27-19 (StephenGA) | CC0 |
| bài 4 `arrange.tray_half_day` (thay ảnh) | Waxing half moon, Ecclefechan (James Johnstone) | CC BY 2.0 |
| bài 7 `arrange_space_rock` | 433 Eros (NASA/NEAR) | PD |
| bài 7 `arrange_our_air` | ISS-51, Trăng và lớp khí quyển mỏng trên Thái Bình Dương (NASA) | PD |
| bài 7 `arrange_crater` | Tenoumer Krater (Michael Dennig) | PD |

- `arrange_our_air` chụp trên Thái Bình Dương; ô cắt bỏ Mặt Trăng. Đã loại ảnh "Top of Atmosphere" vì chụp trên Biển Đông.
- Ảnh cũ của `tray_half_day` sáng phía trên bên trái, sai phía, nên đã thay. Ảnh mới sáng bên phải.

**Thẻ vuông chép credit + crop** (ảnh gốc 5:2 giữ nguyên):
- Bài 1: `arrange_midday`, `arrange_sunset`, `arrange_night`.
- Bài 3: `arrange_clouds`, `arrange_sun`.
- Bài 6: `arrange.tray_jupiter`, `arrange.tray_saturn`.
- Bài 7: `arrange.tray_meteorite`, `arrange.tray_fireball`.
- Bài 8: bốn thẻ vẽ, xem phần Hình giấy cắt.

**Đổi khoá theo "Ảnh gốc chuyển chỗ"**:
- Bài 1: `q2.q2_sphere`.
- Bài 2: `q4.q4_winter`.
- Bài 3: `q3_lamps`, `q3_desert`.
- Bài 4: `arrange.tray_full_sea`, `arrange.tray_crescent_dawn`, `arrange.tray_half_day`.
- Bài 6: `arrange.tray_uranus`, `arrange.tray_neptune`.
- Bài 7: `q5.q5_fireball`, `q5.q5_comet`, `q2.q2_meteorite`.
- Bài 8: `q1`, `q5`, `q1.q1_cloud`, `q3.q3_solar`, `q3.q3_lunar`.
- `same_as` và phần `composed` trong file đã trỏ theo khoá mới.
- Giỏ mới trỏ ảnh có sẵn:
  - Bài 2: `tray_year_group`, `tray_day_group`, `tray_night`.
  - Bài 5: `tray_rocky_group`, `tray_not_rocky`.
  - Bài 8: `tray_solar_group`, `tray_lunar_group`, `tray_both`.

**Bài khác trỏ theo**:
- `am-thanh-quanh-ta/to-va-nho-gan-va-xa`: `q1.q1_cloud`.
- `anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang`: `q1`, `q1.q1_cloud`.
- `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`: `q1.q1_cloud`.
- `song-ho-va-vong-tuan-hoan-nuoc/vong-tuan-hoan-cua-nuoc` và `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao`: `q4.q4_winter`.
- `dai-duong/song-va-thuy-trieu` không cần sửa, vì khoá ngắn `tray_full_sea` vẫn khớp `arrange.tray_full_sea`.

**Lệnh đã chạy** (tuần tự, chỉ `images fetch` và `images check`; không build, không tts): `fetch` cho he-mat-troi, năm file trỏ theo và dai-duong, 0 lỗi; `check` trên 14 file.

| Chỉ số | Trước (HEAD) | Sau |
| --- | --- | --- |
| Lệch khung | 0 | 0 |
| Chưa kiểm | 0 | 0 |
| `image_small` | 5 | 5 |
| `image_reused` | 57 | 61 |
| · `places_in_lesson` | 20 | 24 |
| · `option_and_card` | 17 | 17 |
| · `twice_in_run` | 20 | 20 |

- `image_small` vẫn là năm ảnh cũ: `w1_meteorite`, `q3_lunar`, `explore_meteorite`, `q3_meteorite`, `q4_ground`.
- Bốn dòng `places_in_lesson` tăng thêm đều do thẻ hay giỏ dùng lại ảnh theo brief:
  - Bài 8 `tray_solar_group`: ảnh `q1`, 4 chỗ.
  - Bài 8 `tray_lunar_group`: ảnh `q5`, 4 chỗ.
  - Bài 7 `arrange.tray_meteorite`: chỗ thứ tư của `explore_meteorite`.
  - Bài 5: ảnh Mặt Trăng (`w1`, `tray.tray_moon`, `q3_moon`, `q4`) giờ có giỏ được đếm.
- Cả bốn chỉ là cảnh báo. Theo pm lượt 9 mục (3) thì nhận được; nếu pm muốn về 57 thì xem đề xuất ở Thảo luận.

**Còn lại**:
- dev chạy `validate --topic-summary`, `build` và clip khi tester xong xcodebuild.
- content-editor xem đề xuất alt/brief ở Thảo luận.
- tester nhìn thẻ ở cỡ 60–96 pt. Cần kiểm kỹ `arrange_crater`, vì mép ngoài vành hố chạm khung, và hai hình vẽ bài 8.

## Kết quả designer lô 2 (05/12)

Lô 2 *Nước đổi dạng*: file chọn ảnh khớp khoá mới ở cả bảy bài và các bài được trỏ theo. Không sửa `.md`, không build, không chạy tts, không commit.

**Hình giấy cắt** (style E, không nét viền, không gradient, không chữ; bóng nướng sẵn). Mã vẽ ở `design/illustrations/nuoc-doi-dang/sk117.mjs`, SVG trong `design/illustrations/nuoc-doi-dang/svg/`, JPEG trong `content/images/own/nuoc-doi-dang/`.
- Bài 2: bốn thẻ vuông 1024, cùng bộ mảnh và cùng bờ cát với `explore_space` và hình q4: `arrange_dry_sand`, `arrange_wave_in`, `arrange_sand_bubbles`, `arrange_wet_sand`. Cách phân biệt bốn thẻ ở cỡ 60–96 pt:
  - Khô: mảng cát vàng kem sáng gần kín thẻ, biển lùi xa phía trên.
  - Sóng: lưỡi nước nhạt có viền bọt giấy trắng tràn lên cát.
  - Bọt: lớp nước gỉ đồng phủ cát, bảy cột bọt tròn màu kem sủi lên từ khắp mặt cát. Không có vỏ ốc, nên khác `q4_bubbles`.
  - Ướt: cát nâu sẫm, lớp nước mỏng trong mờ đã rút còn nửa trái, vệt bóng nước, vài lỗ li ti. Không bọt, không viền bọt trắng, nên khác thẻ sóng.
- Bài 6: nền `stack` 5:6 (854×1024), ba tầng cao bằng nhau:
  - Tầng một: trời xanh nhạt, một Mặt Trời vàng hoè nhỏ ở góc phải.
  - Tầng hai: thung lũng giữa hai sườn đồi xanh thẫm, dãy đồi xa, đáy có cỏ và vệt sông. Không thêm tờ "không khí" nhạt riêng, vì bản thử có tờ ấy trông như một dải sương mù.
  - Tầng ba: ngọn cỏ ba lớp màu, ba lá to (hai nửa lá hai sắc, gân là khe giữa hai nửa), dải đất ở đáy.
  - Không mây, không sương mù, không giọt nước.

**Ảnh chụp mới** (đã mở trang Commons, đọc giấy phép và tác giả, xem ảnh lớn và phóng góc: không chữ, logo, dấu ngày giờ, watermark, người):
- Bài 3 `tray_frozen_falls`: thác đóng băng trên Trail of Time, Tongass (USDA Forest Service Alaska Region, ảnh Melissa Kulack), PD. Cắt vuông quanh chùm cột băng.
- Bài 5 `tray_slow_group`: vũng nước mùa xuân trong rừng West Branch, Nicholas A. Tonelli, CC BY 2.0. `title` giữ đúng như nguồn ("Flickr - Nicholas T - Water Hole"); lần fetch đầu báo lỗi vì đặt tên khác.

**Bản cắt vuông** (chép nguyên credit, chỉ thêm `crop`):
- Bài 4: `arrange_lake_thaw` (từ `explore_three`).
- Bài 6: `arrange_cloud` (từ `q2_cloud` của *Đất và nước*), `arrange_fog` (từ `explore_fog`, giữ đỉnh đồi và biển sương).
- Bài 7: `arrange_icy_peak` (Pumori, xem Thảo luận), `arrange_new_snow` (Snow Gums; trang Flickr xác nhận CC BY 2.0), `arrange_sun_sea`, `arrange_meltwater` (cao trọn ảnh, có núi băng và dòng nước), `arrange_river_sea` (cửa sông Klamath).
- `tray_peak_cloud` chuyển mục gốc sang bài 7 (`arrange.tray_peak_cloud`), crop mới vuông sát đỉnh Ptitsa và đám mây quấn quanh, 1024 px (fetch tải bản Commons lớn hơn).
- Giữ nguyên ảnh và crop cũ, chỉ đổi khoá: `arrange.tray_hot_spring`, `arrange.tray_frozen_puddle` (bài 4), `arrange.tray_dew_grass` (bài 6).

**Đổi khoá** theo "Ảnh gốc chuyển chỗ":
- Bài 2: `q3_kite` và `q3_seeds` nhận mục gốc. `vocab.breeze` trỏ `q3.q3_seeds`. `q1_water` vốn là mục riêng của ảnh Mirror Lake, nên `tray_still_lake` chỉ cần xoá.
- Bài 6: `vocab.fog` nhận mục gốc `tray_sea_fog`; `vocab.dew` trỏ `arrange.tray_dew_grass`.
- Bài 7: `vocab.pole` vốn đã là mục riêng của ảnh ba chú chim cánh cụt, nên `tray_penguins` chỉ cần xoá. `w1` trỏ `arrange.tray_dew_grass` của bài 6.
- Ảnh giỏ bài 1, 3, 5 và các thẻ "Dùng lại hình" là `same_as` theo brief.
- Xoá mọi khoá `tray.*` của khay cũ không còn dùng, gồm `tray_rainbow`, `tray_raindrops`, `tray_lava` (không bài nào trỏ tới).
- Bài khác trỏ theo:
  - *Hạt đi xa*: ba chỗ `tray_seeds` → `q3.q3_seeds`.
  - *Vòng tuần hoàn của nước*: `w2`, `q3` → `arrange.tray_peak_cloud` bài 7; `explore_recall`, `q5_drops` → `arrange.tray_dew_grass`.
  - *Thác nước và hẻm núi*: `tray_falls` chép mục bản cắt vuông Waterfall Forest, giữ nguyên crop, vì món kệ `tray_waterfall` bài 6 đã bỏ.
- *Lá làm thức ăn*, *Nguồn sáng*, *Mặt hồ, gương*, *Thác nước* (`q1_lake`) là bản chép riêng, không cần đổi khoá; chỉ thêm một câu vào `note`. *Âm thanh* bài 1 vẫn đúng như cũ.
- Kiểm bằng script trên cả 14 chủ đề Discoverer: mọi khoá hình trong bài đều resolve được, không khoá thừa ở bảy bài, các bài khác không thêm lỗi. Danh sách "thiếu" có từ trước ở năm bài ngoài lô (*Các châu lục*, *Đá nào thấm nước*, *Khủng long là gì*, *Giác quan con vật*, *Giông sấm*) và *Nước ngầm* `arrange_wet_sand` (thẻ ảnh mới của SK-080 chưa có mục) vẫn như cũ, không đụng tới.

**Lệnh đã chạy**, tuần tự (trước fetch đã kiểm `pgrep`: chỉ có lượt `tts` của dev, không có `images fetch` nào khác):
- `images fetch` 7 file *Nước đổi dạng* và 3 file trỏ theo: 0 lỗi ở lượt chạy lại sau khi sửa `title`.
- `images check` 10 file: exit 0. Lệch khung 0, `image_small` 0, `image_reused` 4. Cả 4 đều là `twice_in_run` có từ trước (bài 2 w2/q2_blue, bài 5 w2/q3_rocks và q3_waterhole/q6, bài 6 w3/q3_cloud). `places_in_lesson` 0, `option_and_card` 0, không có dòng "Chưa kiểm".
- Markdown có khối `arrange` `id:` trống vẫn qua `checkMarkdown`, nên không cần bản sao `ids`.

**Còn lại, chưa sửa** (có từ trước): 4 cảnh báo `twice_in_run` nói trên; nếu pm muốn gỡ thì content-editor đổi một trong hai hình ở mỗi cặp.

## Kết quả designer lô 1 (05/12)

Lô 1 *Đại dương*: file chọn ảnh khớp khoá mới ở cả tám bài và các bài được trỏ theo. Không sửa `.md`, không build, không chạy tts, không commit.

**Hình giấy cắt** (style E, không nét viền, không gradient, không chữ; bóng nướng sẵn). Mã vẽ ở `design/illustrations/dai-duong/sk117.mjs`, SVG trong `design/illustrations/dai-duong/svg/`, JPEG trong `content/images/own/dai-duong/`.
- Bài 3: bốn thẻ vuông 1024 cùng cảnh với `explore_tide`: `arrange_high`, `arrange_going_out`, `arrange_low`, `arrange_coming_in`. Cảnh gồm bãi cát, tảng đá có cây làm mốc và hàng cây trên bờ. `high` và `low` dựng lại từ cùng bộ mảnh, không cắt từ hai khung cũ (khung 780×420 quá dẹt cho thẻ vuông).
- Cách phân biệt hai thẻ giữa ở cỡ 60–96 pt:
  - "Nước rút dần" có một lớp cát ướt sẫm chạy dọc mặt bãi, từ mép nước lên tới đường triều cao, và có hai vũng nước.
  - "Nước dâng dần" có cát khô nhạt xuống tận mép nước, với hai lưỡi sóng viền bọt trắng.
  - Mép nước của hai thẻ ở cùng độ cao.
- Bài 5: nền `stack` 5:6 (854×1024), cùng màu với `explore_light`. Ba tầng cao bằng nhau: bốn tia nắng; một tia ngắn tắt dần; tuyết biển li ti trên đáy bùn. Không con vật, không rong.

**Ảnh chụp mới** (đã mở trang Commons, đọc giấy phép và tác giả, xem ảnh lớn và phóng bốn góc: không chữ, nhãn hiệu, dấu ngày giờ hay watermark):
- Bài 1 `tray_seamount_peak`: NOAA Photo Library `Expl0005`, PD. Sống đá basalt sẫm dốc lên trong nước tối, ít san hô; crop bỏ dải đen phía trên.
- Bài 6 `arrange_swim_back`: National Marine Sanctuaries, PD. Mẹ và con bơi cùng hướng trên nền biển khơi xanh lam thẫm, khác hẳn `explore_humpback`.
- Bài 7 `tray_shut_group`: hàu đá khép vỏ trên đá, Saryu, CC BY 4.0.
- Bài 7 `tray_cling_group`: hai con ốc nón *Patella caerulea* trên đá ướt, Holger Krisp, CC BY 3.0.
- Bài 7 `tray_hide_group`: cá bống đá ló đầu khỏi hốc, Pierre mkrs, CC0.
- Gỡ lỗi ảnh dùng quá 3 chỗ ở bài 4 và 6. Mỗi chỗ thay bằng một ảnh khác cùng ý:
  - Bài 4 `q6` và `vocab.coral`: san hô sừng hươu FKNMS, PD.
  - Bài 4 `vocab.skeleton`: *Montastraea cavernosa* của Ryan McMinds, CC BY 2.0.
  - Bài 6 `vocab.nest`: trứng rùa của USFWS, PD.
  - Bài 6 `vocab.humpback_whale`: trỏ `arrange_swim_back`.

**Bản cắt vuông** (chép nguyên credit của ảnh gốc, chỉ thêm `crop`): bài 2 `arrange_salt_stays` (614 px), bài 8 `arrange_sun`, bài 1 `tray_shelf_group`. Ảnh giỏ này là ảnh Koh Mak của `explore_sandy`, tách thành mục riêng vì `same_as` không sang được nhóm tuổi khác. Bản cắt 5:2 cũ lệch ×2,5 so với giỏ 1:1; bản mới lấy bãi cát và nước nông, bỏ chòi có ghế đỏ và mấy người nhỏ.

**Đổi khoá** theo "Ảnh gốc chuyển chỗ":
- Khoá khay cũ chuyển sang câu Quiz: `q3_fish`, `q2_wave`, `q2_tide`, `q3_low_rocks`, `q3_waterfall`, `q5_high`, `q3_jelly`, `q5`, `q2` (bài 6), `q4_plankton`.
- Thẻ `arrange.*` giữ khoá `tray_*`. Hình ghép `explore_two_kinds` trỏ theo.
- `tray_grass` thành mục gốc ở `bao-ve-thien-nhien/luoi-thuc-an.json`.
- Bài khác trỏ theo: *Bảo vệ thiên nhiên* 01–03, *Nước bay hơi* (`w2`, `vocab.dry`), *Sông hồ* 07 (`q2_tide`), *Bờ biển* (`w2`, `explore_tides`, `q2`, `q4`, `vocab.shore`), *Rạn san hô* (`w1`, `vocab.algae`).
- *Âm thanh dưới nước*, *Nước đổi dạng* 06–07 và hai bài Scientist không cần sửa: mục của chúng vẫn trỏ đúng ảnh, vì Scientist chỉ chép credit, không trỏ sang nhóm tuổi khác.
- Kiểm bằng script: mọi `same_as` đều trỏ tới khoá có thật; đi tối đa một bước sang bài khác rồi một bước trong bài đó.

**Lệnh đã chạy**, tuần tự, chỉ trên các file đã sửa:
- `images fetch` 8 file *Đại dương*, rồi 5 file trỏ theo: exit 0, 0 lỗi.
- `images check` 13 file: exit 0. Lệch khung 0, `image_small` 2, `image_reused` 42 (`places_in_lesson` 12, `option_and_card` 16, `twice_in_run` 14).
- Năm bài có khối `arrange` `id:` trống. Đã chạy `ids` trên bản sao trong scratchpad, rồi `images check` trên bản sao đó: kết quả giống hệt bản trong repo. Markdown trong repo cũng qua content-schema, không có dòng "Chưa kiểm".
- Bài 4 và 6 không còn `places_in_lesson`.

**Còn lại, chưa sửa** (có từ trước, ngoài yêu cầu lượt này):
- `places_in_lesson` ở bài 1 (`explore_seamount` 6 chỗ; `w2_salty`, `explore_volcano_island`, `tray_shallows`, `tray_deep_mud` mỗi ảnh 4 chỗ), bài 2 (sông 5 chỗ, biển 4), bài 3 (gió 5), bài 5 (`tray_kelp` 4), bài 7 (`q3_low_rocks` 4, ốc 4), bài 8 (`explore_drift` 4).
- `image_small` bài 5 `q3_jelly` / `q4_black` 227×267, là bản cắt cũ của `tray_glow_jelly`.
- Nếu pm muốn gỡ hết thì làm một lượt riêng.

## Bảng rà

*(content-editor 04/12, nháp AI, chưa duyệt. Bước 1: chỉ đọc. Không mở sửa bài, không chạy `content-cli`, không commit. Danh sách 36 bài lấy từ `grep "type: build_tray"` trong `content/discoverer/` 04/12, bỏ bài lưu kho; khớp đếm của tester ở SK-081: 35 bài + *Sông hồ* bài 7. "Chơi hiện tại" là `prompt` của khay cũ. Bậc theo thang Discoverer ở SK-081; bậc bài = bậc cao hơn giữa Chơi và câu 5, câu 5 giữ như hiện có.)*

**Cách chọn.** Đề xuất bám dạng đích ở dòng `>` của `_topic.md` (SK-079 bảng rà). Chỗ nào dạng đích làm gãy R1 (bậc giảm) hay R2 (hai bài liền nhau cùng dạng), hay cần `table`/`tree`, thì đổi sang dạng đã có và ghi lý do ở cột cuối. Bài cuối mỗi chủ đề làm ráp hình lớn bậc 4 theo tiền lệ #12–#14: `row` sáu ô, một ô mốc, năm thẻ lấy ý từ các bài trước; hoặc giỏ ba giỏ, sáu thẻ lấy từ nhiều bài.

**Nhóm.** (a) đổi ngay bằng giỏ, `row`, `axis`, `cycle`, `stack` · (b) cần `table`, `tree`, `groups` · (c) dạng đích là `table`/`tree`, đổi sang dạng đã có.

**Số hình.** Số hình là ước tính, đếm ảnh thẻ mới (sau khi đã tính ảnh dùng lại từ khay cũ, ô Học và câu Quiz của bài). Ghi "+ nền" khi `stack` hay `cycle` cần nền giấy cắt SVG mới; nền là tuỳ chọn, designer quyết.

| # · chủ đề | Bài | `thinking_tool` (02/12 → đề xuất) | Chơi hiện tại (khay) | Đề xuất Chơi mới | Bậc | Nhóm | Hình mới (ước) | Lý do, ghi chú |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #1 `be-mat-trai-dat` | `03-ben-trong-trai-dat` | layer | Làm mô hình ba lớp của Trái Đất | `stack` ba tầng không nhãn: vỏ · manti · nhân | 2 | a | 3 + nền | Như đích. Thẻ phải khác hình nhau, không dùng ba bản tô màu của cùng một mặt cắt (designer đã cảnh báo ở SK-080 mục 9) |
| | `05-dong-dat-va-song-than` (cuối) | causal_chain | Tìm ba bước, từ mảng trượt tới sóng thần | `row` sáu ô, ô mốc đầu "Lớp trong nóng": mảng trượt → rung lắc → động đất dưới đáy biển → sóng lớn đi qua đại dương → sóng thần vào bờ | 4 | a | 2 | Đích cũ là `row` bậc 2, nay nối dài thành ráp hình lớn (bài 2, 3, 5), gỡ `curve_drop` 04→05 và `last_not_capstone` |
| #2 `khung-long` | `01-trai-dat-rat-lau-ve-truoc` | timeline → sequence | Dựng cảnh thời khủng long | `row` có mũi tên, ba hoặc bốn thẻ, không mắt trống: thời khủng long → voi ma mút → con người | 1 | a | 1 | Đích `axis` là bậc 2, đứng trước bài 2 (giỏ bậc 1) thì gãy R1. `row` có mũi tên giữ bậc 1, vẫn là thứ tự thời gian. Cách này không cần sửa bài 2 |
| | `05-vi-sao-khung-long-bien-mat` (cuối) | causal_chain → timeline | Chuyện gì xảy ra tiếp theo? | `axis` dòng thời gian lớn sáu ô, ô mốc đầu: khủng long đầu tiên → khủng long lớn → đá từ trời rơi xuống → bụi che nắng, cây chết → khủng long biến mất → chim và thú lớn lên | 4 | a | 2 | Đổi từ `row` sang `axis` để chủ đề có ba dạng (`row`, giỏ, `axis`); nếu cả hai là `row` thì còn `topic_play_variety`. Ráp ý bài 1, 4, 5. Chưa ai dựng `axis` sáu ô trên iPhone (canvas chỉ có bốn ô): designer xem trước khi soạn (→ designer). Phương án dự phòng: `row` nhân quả sáu ô như #12–#14 |
| #3 `ho-hap` | `02-duong-di-cua-khong-khi` | sequence | Giúp không khí đi tới phổi | `row` có mũi tên: mũi → khí quản → phổi | 1 | a | 0 | Như đích. Dùng lại hình vẽ `tray_nose`, `tray_windpipe`, `tray_lungs` |
| | `03-tho-khi-chay-nhay` | spectrum | Chọn ba trò chơi làm em thở nhanh | `axis` thở chậm → thở nhanh, không số đo: ngồi đọc truyện → đi bộ → nhảy dây → chạy thi | 2 | a | 1 | Như đích. Ảnh mới cho đi bộ; các ảnh còn lại lấy từ khay cũ |
| #4 `nao-bo-va-giac-quan` | `02-day-than-kinh-truyen-tin` | sequence | Dựng đường đi của tin | `row` có mũi tên: tay chạm cốc nóng → dây thần kinh → não → tay rụt lại | 1 | a | 1 | Như đích, thêm ô cuối "cử động" để đủ bốn thẻ |
| #5 `thoi-tiet-va-thien-tai` | `04-lu-lut-va-han-han` | causal_chain | Quá nhiều hay quá ít nước? | `row` mắt giữa trống, năm ô, hai ô mốc ở hai đầu: mưa to nơi xa → … → sông ở đây dâng tràn; bé đặt ba thẻ ở giữa | 2 | a | 2 | Như đích, gỡ `curve_drop` 03→04. Ý chính ba "mưa nơi xa" là chuỗi |
| #6 `da-va-dat` | `03-da-nao-cung-hon` | spectrum | Tìm ba hòn đá: mềm, vừa và cứng | `axis` mềm → cứng, không số đo: móng tay cào được → thìa cào được → không cào xước | 2 | a | 0 | Như đích. Ba hòn đá lấy từ khay cũ |
| | `12-duoi-lop-dat-la-gi` | layer | Tìm ba nơi thấy được các lớp đất đá | `stack` bốn tầng **không nhãn**: đất mặt → đất nhạt → đá vụn → đá gốc | 2 | a | 2 + nền | Đích là bậc 3 (có nhãn). Hạ xuống bậc 2 để bài 13 không phải có số đo [CẦN KIỂM] độ dày vỏ Trái Đất. Nếu chuyên môn xác nhận số thì nâng cả hai bài lên bậc 3 |
| | `13-vo-trai-dat` | spectrum | Tìm một nơi cho mỗi kiểu vỏ Trái Đất | `axis` vỏ mỏng → dày, không số đo: đáy đại dương sâu → đồng bằng → dãy núi lớn | 2 | a | 1 | Như đích (bản không số đo) |
| | `14-xuong-toi-loi-trai-dat` (cuối) | layer | Tìm hai phần của nhân và một manh mối | `stack` ráp hình lớn năm tầng: đất · vỏ · manti · nhân ngoài · nhân trong | 4 | a | 1 + nền | Như đích. Tối đa năm thẻ vì có nền (designer SK-080 mục 2). Thẻ lấy từ bài 12, 13 và *Bề mặt Trái Đất* bài 3 |
| #7 `he-mat-troi` | `01-trai-dat-tu-quay-ngay-va-dem` | feedback_loop → causal_chain | Tìm đồ để làm mô hình ngày và đêm | `row` có mũi tên, bốn thẻ: nhà em quay về phía Mặt Trời → ban ngày → nhà em quay ra xa Mặt Trời → ban đêm | 1 | a | 2 | Đích `cycle` là bậc 2, đứng trước bài 2 (giỏ bậc 1) thì gãy R1. Chuỗi bốn ô vẫn dạy "Trái Đất quay nên có ngày và đêm" |
| | `02-trai-dat-quay-quanh-mat-troi-mot-nam` | cluster | Tìm những điều trở lại mỗi năm một lần | giỏ hai giỏ cùng lúc: Mỗi năm một lần · Mỗi ngày một lần, sáu thẻ | 1 | a | 1 | Như đích |
| | `03-mat-troi-la-ngoi-sao-gan-ta-nhat` | cluster → spectrum | Tìm ngôi sao của ta và các ngôi sao ở xa | `axis` gần → xa, không số đo: Mặt Trăng → Mặt Trời → ngôi sao khác trên trời đêm | 2 | a | 1 | Đích là giỏ, liền sau giỏ bài 2 thì lặp R2. Câu 5 là OS, nên bài đã ở bậc 2. Khi mở bài phải kiểm ý chính có nói khoảng cách không; nếu không có thì đổi bài 2 sang dạng khác và giữ giỏ ở bài 3 |
| | `04-mat-trang-trang-tron-trang-khuyet` | feedback_loop | Xếp các hình dạng của trăng | `cycle` bốn pha, ô mốc trăng non, **không nhãn mũi tên** | 2 | a | 0–1 | Đích là bậc 3 (có nhãn). Hạ xuống bậc 2 để bài 5 (giỏ, bậc 2) không gãy R1 |
| | `05-cac-hanh-tinh-da` | cluster | Tìm bốn hành tinh đá | giỏ hai giỏ: Hành tinh đá · Không phải hành tinh đá, bảy thẻ (Mặt Trăng, Mộc tinh là thẻ sát ranh giới) | 2 | a | 0 | Như đích. Hết gãy R1 vì bài 4 đã hạ xuống bậc 2 |
| | `06-cac-hanh-tinh-khong-lo` | spectrum | Tìm bốn hành tinh khổng lồ | `axis` gần → xa Mặt Trời, không số đo: Mộc tinh → Thổ tinh → Thiên Vương tinh → Hải Vương tinh | 2 | a | 0 | Đích ghi tám hành tinh, quá `arrange_card_count` sáu và không vừa iPhone, nên chỉ xếp bốn hành tinh của bài |
| | `07-sao-choi-thien-thach-va-sao-bang` | cluster → causal_chain | Tìm một sao chổi, một sao băng và một thiên thạch | `row` mắt giữa trống, năm ô: hòn đá nhỏ trong không gian → lao vào bầu trời → cháy sáng thành sao băng → phần còn lại rơi xuống → thiên thạch trên mặt đất | 2 | a | 2 | Đích là giỏ, liền trước bài 8 (giỏ) thì lặp R2. Chuỗi này là ý "sao băng và thiên thạch là một hòn đá" [CẦN KIỂM ý chính của bài khi mở] |
| | `08-nhat-thuc-va-nguyet-thuc` (cuối) | comparison | Tìm một nhật thực và một nguyệt thực | giỏ ráp hình lớn, ba giỏ cùng lúc: Nhật thực · Nguyệt thực · Cả hai; sáu thẻ lấy từ bài 1, 3, 4 (Mặt Trăng ở giữa, Trái Đất ở giữa, ban ngày, trăng tròn, ba vật thẳng hàng, có bóng che) | 4 | c | 1 | Đích `table` cần SK-080 đợt 2. Giỏ "Cả hai" là kiểu Venn dựng bằng giỏ, vẫn là so sánh hai hiện tượng, nên giữ `comparison`. Nếu `validate` cảnh báo thì đổi sang `cluster` |
| #8 `dai-duong` | `01-day-bien-co-gi` | cluster | Tìm các hình dạng của đáy biển | giỏ ba giỏ cùng lúc: Thềm nông · Đáy sâu · Núi ở biển, sáu thẻ | 1 | a | 0–1 | Như đích |
| | `02-vi-sao-nuoc-bien-man` | sequence | Lần theo muối, từ đất đá ra biển | `row` có mũi tên: đất đá → mưa và sông suối → biển, muối ở lại | 1 | a | 1 | Như đích |
| | `03-song-va-thuy-trieu` | cluster → feedback_loop | Tìm sóng, triều lên và triều xuống | `cycle` bốn ô, ô mốc "triều cao", không nhãn mũi tên: triều cao → triều xuống → triều thấp → triều lên | 2 | a | 2 | Đích là giỏ, liền trước giỏ bài 4 thì lặp R2. Thuỷ triều là vòng lặp thật. Hai ảnh cùng một bờ biển lúc triều cao và triều thấp |
| | `04-ran-san-ho` | cluster | Dựng một rạn san hô đông vui | giỏ ba giỏ cùng lúc: San hô · Cá rạn · Con vật khác, sáu thẻ | 2 | a | 0 | Như đích. Hết lặp với bài 3 |
| | `05-bien-sau-toi-tam` | layer | Tìm ba thứ có ở biển sâu | `stack` ba tầng **không nhãn**: nắng tới → tối dần → đáy lạnh, mỗi tầng một sinh vật | 2 | a | 0–1 + nền | Đích là bậc 3. Hạ xuống bậc 2 để bài 7 (giỏ) không gãy R1 |
| | `06-ca-voi-va-rua-bien-di-xa` | feedback_loop | Tìm ba nơi trên hành trình của cá voi và rùa biển | `cycle` bốn ô, ô mốc "biển lạnh, nhiều thức ăn", **không nhãn mũi tên**: bơi đi xa → biển ấm, sinh con → bơi về | 2 | a | 1 | Đích là bậc 3. Hạ xuống bậc 2 như SK-081 đã đề xuất |
| | `07-bo-bien-va-vung-trieu` | cluster | Tìm ba con vật vũng triều, mỗi con một cách riêng | giỏ ba giỏ cùng lúc: Đóng chặt · Bám chặt · Trốn kín, sáu thẻ | 2 | a | 0 | Như đích. Hết gãy R1 vì bài 5, 6 đã ở bậc 2 |
| | `08-sinh-vat-phu-du` (cuối) | sequence | Tìm ba thành phần của một chuỗi thức ăn ở biển | `row` ráp hình lớn sáu ô, ô mốc "nắng trên mặt biển": phù du giống cây → phù du con vật → cá nhỏ ở rạn → cá lớn → cá voi | 4 | a | 1 | Như ý đích, thêm phần ráp hình lớn: ý của bài 4, 6, 8. Chọn `row` (đã có) thay cho `table` |
| #9 `nuoc-doi-dang` | `01-the-ran-long-va-khi` | cluster | Tìm một vật rắn, một chất lỏng và một chất khí | giỏ ba giỏ cùng lúc: Rắn · Lỏng · Khí, sáu thẻ | 1 | a | 0 | Như đích |
| | `02-khong-khi-o-quanh-ta` | cluster → causal_chain | Tìm dấu vết của không khí | `row` có mũi tên, ba thẻ: chai "rỗng" úp xuống chậu nước → bọt khí nổi lên → nước vào chai | 1 | a | 3 | Đích là giỏ, liền sau giỏ bài 1 thì lặp R2. Chuỗi này nhắm thẳng misconception `empty_bottle_has_nothing` và ý "không khí chiếm chỗ" |
| | `03-bang-tan-nuoc-dong-bang` | cluster | Tìm cảnh băng tan và cảnh nước đóng băng | giỏ hai giỏ: Tan chảy · Đóng băng, sáu thẻ | 2 | a | 0–1 | Như đích. Không chọn `cycle`, vì băng và nước chỉ có hai chặng, dưới ba thẻ |
| | `04-nong-len-lanh-di` | spectrum | Dưới hay trên không độ C? | `axis` lạnh → nóng, **không mốc số đo**: băng → nước mát → nước ấm → nước sôi | 2 | a | 1 | Đích có số đo nên là bậc 3, làm bài 5 (giỏ bậc 2) gãy R1. Số không độ và một trăm độ vẫn dạy ở Học và Quiz |
| | `05-nuoc-bay-hoi` | cluster | Giúp vũng nước mau khô | giỏ ba giỏ: Nắng · Gió · Làm lâu khô, sáu thẻ | 2 | a | 1 | Như đích |
| | `06-suong-may-va-giot-nuoc` | cluster → layer | Tìm giọt nước sinh ra từ hơi nước | `stack` ba tầng **có nhãn** theo độ cao: trên cao · sát mặt đất · trên lá cỏ → mây · sương mù · giọt sương | 3 | a | 0 + nền | Đích là giỏ, liền sau giỏ bài 5 thì lặp R2. Nhãn tầng nói độ cao, không nói tên thẻ. Bậc 3 nối lên bài cuối |
| | `07-bang-o-hai-cuc-va-tren-nui-cao` (cuối) | cluster → causal_chain | Tìm nơi băng còn quanh năm | `row` ráp hình lớn sáu ô, ô mốc "băng trên núi cao": băng tan thành suối → nước chảy ra biển → nắng làm nước bay hơi → hơi nước gặp lạnh thành mây → tuyết rơi lại trên núi | 4 | a | 1 | Đích ghi `cycle` ba thể, nhưng `cycle` ở bài cuối dễ trùng *Sông hồ* bài 6 (vòng tuần hoàn). `row` ráp ý bài 3, 5, 6, 7 và có điểm cuối là băng trên núi |
| #10 `song-ho-va-vong-tuan-hoan-nuoc` | `07-sinh-vat-o-song-va-ho` (cuối) | comparison | Tìm sinh vật cho một cái ao | giỏ ráp hình lớn, ba giỏ cùng lúc: Nước chảy (sông) · Nước lặng (hồ, ao) · Ở cả hai; sáu thẻ lấy từ bài 1–6 | 4 | c | 0–2 | Đích `table` + câu 5 `tree` cần SK-080 đợt 2. Giỏ "Ở cả hai" giữ ý so sánh. **Phải sửa luôn** khối `07` ở `_topic.md` (`play`, `q5` về dạng thật), không thì `topic_route_mismatch` vẫn còn. Khi soạn phải kiểm thẻ "ở cả hai" có đúng không [CẦN KIỂM] |

**Tổng theo chủ đề**

| Chủ đề | Bài | (a) | (b) | (c) | Hình mới (ước) | Dạng Chơi cả chủ đề sau đổi | Đường bậc sau đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #1 `be-mat-trai-dat` | 2 | 2 | 0 | 0 | 5 + 1 nền | giỏ · giỏ · `stack` · giỏ · `row` (3 dạng) | 1·1·2·2·4 |
| #2 `khung-long` | 2 | 2 | 0 | 0 | 3 | `row` · giỏ · giỏ · giỏ · `axis` (3) | 1·1·2·2·4 |
| #3 `ho-hap` | 2 | 2 | 0 | 0 | 1 | giỏ · `row` · `axis` · giỏ (3) | 1·1·2·2 |
| #4 `nao-bo-va-giac-quan` | 1 | 1 | 0 | 0 | 1 | giỏ · `row` · giỏ · giỏ (2) | 1·1·2·2 |
| #5 `thoi-tiet-va-thien-tai` | 1 | 1 | 0 | 0 | 2 | giỏ · giỏ · giỏ · `row` · giỏ (2) | 1·1·2·2·2 |
| #6 `da-va-dat` | 4 | 4 | 0 | 0 | 4 + 2 nền | giỏ ×2 · `axis` · giỏ ×8 · `stack` · `axis` · `stack` (3) | 1·1·2·2×8·2·2·4 |
| #7 `he-mat-troi` | 8 | 7 | 0 | 1 | khoảng 8 | `row` · giỏ · `axis` · `cycle` · giỏ · `axis` · `row` · giỏ (4) | 1·1·2·2·2·2·2·4 |
| #8 `dai-duong` | 8 | 8 | 0 | 0 | khoảng 7 + 1 nền | giỏ · `row` · `cycle` · giỏ · `stack` · `cycle` · giỏ · `row` (4) | 1·1·2·2·2·2·2·4 |
| #9 `nuoc-doi-dang` | 7 | 7 | 0 | 0 | 7 + 1 nền | giỏ · `row` · giỏ · `axis` · giỏ · `stack` · `row` (4) | 1·1·2·2·2·3·4 |
| #10 *Sông hồ* | 1 | 0 | 0 | 1 | 0–2 | `row` · giỏ · `row` · giỏ · `stack` · `cycle` · giỏ (4) | 1·1·2·2·3·3·4 |
| **Tổng** | **36** | **34** | **0** | **2** | **khoảng 40 ảnh thẻ + 5 nền (tuỳ chọn)** | | |

**Kết luận cho bước 3.** Không bài nào trong 36 bài thật sự cần `table`, `tree` hay `groups`. Hai bài có dạng đích là `table` (*Hệ Mặt Trời* bài 8, *Sông hồ* bài 7) đổi sang giỏ ba giỏ có giỏ "Cả hai". Theo quyết định pm 04/12, đề xuất **không mở SK-080 đợt 2 chỉ cho SK-117**.

**Ngoài 36 bài (pm xem, không thuộc bảng đếm)**
- `topic_play_variety` còn ở #4 và #5 (hai dạng), vì chuỗi giỏ nằm ở các bài đã có Chơi (#4 bài 3, 4; #5 bài 1, 2, 3, 5). Muốn gỡ thì phải mở lại một bài giỏ, ngoài phạm vi ticket này. Duy đã chấp nhận R2 tới mốc 16/1.
- `topic_last_not_capstone` còn ở #3 bài 4, #4 bài 4, #5 bài 5. Các bài này đã có giỏ bậc 2; đích cũ của #3, #4 là `table`. Nếu sau này làm: giỏ ráp hình lớn sáu thẻ lấy từ nhiều bài, vẫn là nhóm (c).
- Bậc thật của bài đổi Chơi phải sửa ở dòng `tier` của khối `_topic.md`, cùng `play` và (khi đổi) `thinking_tool`. Bài 6 bậc 4 của *Sông hồ* đã ghi sẵn.
- Một số bài ghi "kiểm khi mở bài" (#7 bài 3, 7): ý chính có thể không khớp dạng đề xuất. Nếu lệch thì dùng phương án dự phòng ghi ở cột lý do, giữ đường bậc.

**Thứ tự lô đề xuất cho bước 2** (mỗi lô một chủ đề, một lần commit)
1. **#8 *Đại dương*** (8 bài, toàn (a), ít ảnh mới, không có số liệu phải kiểm).
2. **#9 *Nước đổi dạng*** (7 bài, toàn (a)). Nên làm trước *Sông hồ* bài 7 để chuỗi bài cuối không trùng vòng nước của *Sông hồ*.
3. **#7 *Hệ Mặt Trời*** (8 bài, có một bài (c)). Nhiều ý cần kiểm khi mở bài (bài 3, 7), nên để sau khi đã quen khuôn ở hai lô đầu.
4. **#1 + #2 + #3** (6 bài, bài lẻ).
5. **#4 + #5 + #6** (6 bài). #6 có hai nền `stack`.
6. ***Sông hồ* bài 7** (c), gộp vào lô 5 hoặc lô riêng. Cùng lượt sửa khối `07` ở `_topic.md`.

Lô 4–6 nhỏ, mỗi lô một lần pipeline. Nếu pm muốn đúng luật "commit theo lô chủ đề" thì tách thành từng chủ đề; số lần chạy `build`/`tts` sẽ tăng.

## Tester (05/12, vòng 1 — lô 1 *Đại dương* + lô 2 *Nước đổi dạng*)

Kết luận: **lô 1 và lô 2 đạt, đã commit** (ticket còn mở cho lô 3–6). Gói `44778bfee12d`. Một máy iPhone 16 `3E0435D8…`, một lượt test chung với SK-116 và SK-107, `simctl shutdown` sau khi xong. Swap trống trước lượt 1,57 GB; không có job nặng song song.

### Tiêu chí nghiệm thu

- [x] **`validate --topic-summary` 0 lỗi, không còn khay cũ, route 0 lệch.** *Đại dương* 0 lỗi · 15 cảnh báo (`md_needs_check` 9, `topic_quiz_same_sequence` 4, `warmup_same_format` 2); *Nước đổi dạng* 0 lỗi · 16 (8 · 3 · 5) — khớp số dev. Chơi trong bài **trùng khít** Chơi lộ trình ở cả hai: giỏ · row · cycle · giỏ · stack · cycle · giỏ · row (bậc 1·1·2·2·2·2·2·4) và giỏ · row · giỏ · axis · giỏ · stack · row (1·1·2·2·2·3·4) → `topic_route_mismatch` 0. Trong gói, 15/15 bài có `play.type` là `sort_into_groups` hoặc `arrange_board`, không bài nào còn khay.
- [x] **Hình mới CC0/PD/CC BY, không AI, không chữ; `check-pack` exit 0.** `check-pack`: **exit 0 · OK**, ảnh 4663 kiểm · **lỗi 0**. Giấy phép đọc máy trên file chọn ảnh: *Đại dương* 128 mục (PD 45, CC BY 2.0 44, CC BY 4.0 23, CC0 8, CC BY 3.0 8), *Nước đổi dạng* 126 mục (CC BY 2.0 48, PD 25, CC0 20, CC BY 4.0 15, CC BY 3.0 11, CC BY 2.5 7) — **0 mục BY-SA / NC / ND**. Xem mắt 4 ảnh chụp mới (thác băng Tongass, cá voi mẹ con NMS, vũng rừng Tonelli, trứng rùa USFWS) và **10 hình giấy cắt mới** (4 thẻ thuỷ triều + nền `stack` *Đại dương* 05; 4 thẻ bờ cát + nền `stack` *Nước đổi dạng* 06): không chữ, logo, dấu ngày giờ, watermark; bốn thẻ thuỷ triều phân biệt được bằng mép nước + lớp cát ướt/vũng/bọt như spec. `image_small` 2 là hai bản cắt cũ *Đại dương* 05 (`q3_jelly`, `q4_black` 227×267, có từ SK-066), không do lô này.
- [x] **iPhone 16: mỗi lô chơi trọn ≥ 1 bài; mọi bài decode.** `SK117DiscovererPlayUITests` **3/3 đạt**: `testOceansLesson8RowToReward` (row 6 ô, 1 ô cố định "Sunlight on top", tới Thưởng), `testWaterLesson6StackToReward` (stack 3 tầng có `background_image`, tới Thưởng), `testEveryLessonOfBothTopicsOpensItsPlay` (15/15 bài mở thẳng Chơi, bài giỏ thấy rổ, bài bảng thấy `lesson.arrange.board` + nút chấm).
- Nhãn thẻ: **0 thẻ vượt EN 18 / VI 17** ở cả 15 bài (dài nhất EN 18 "Little bright fish", "Underwater bubbles"; VI 17); quét SK-116 trên máy: **0 nhãn cắt** ở hai chủ đề này.

### Xem ảnh màn

`sk117-o8-00-board` (lô 1 bài 8): băng kho ló thẻ thứ tư ở mép phải, ô cố định có đinh giấy nâu, nhãn đủ chữ, bong bóng EN 2 + VI 2 dòng. `sk117-w6-00-board` (lô 2 bài 6): nền giấy cắt ba tầng (trời · thung lũng · ngọn cỏ), nhãn tầng song ngữ in đủ, ba thẻ Fog · Dew · Cloud. Ảnh ở `scratchpad/t116r2-shots/` (tên gốc `sk117-o1…o8`, `-w1…w7`).

### Góp ý (không chặn)

- Thẻ `arrange_wet_sand` (*Nước đổi dạng* bài 2): nửa trái là một mảng xám ô-liu phẳng (lớp nước mỏng đã rút). Ở cỡ thẻ 60–96 pt mảng này dễ đọc thành "vết bẩn" hơn là nước; cân nhắc thêm một vệt sáng mảnh ở mép như thẻ "bọt" → designer.
- Nền `stack` lô 2 bài 6: Mặt Trời ở góc phải bị mặt thẻ tầng một che gần hết (xem `sk117-w6-00-board`); nếu muốn trẻ thấy nắng thì dời Mặt Trời sang trái ~120 px → designer.
- Hai cảnh báo còn lại của hai chủ đề (`topic_quiz_same_sequence`, `warmup_same_format`) pm đã chấp nhận; `image_small` 2 và `places_in_lesson` cũ vẫn còn, để lượt riêng.

## Tester (05/12, vòng 1 — lô 3 *Hệ Mặt Trời*)

Kết luận: **lô 3 đạt, commit** (ticket còn mở cho lô 4–6). Gói `a4640f32a8dd`. Một máy iPhone 16 `3E0435D8…`, **một lượt** test chung với SK-109, `simctl shutdown` sau khi xong (iPhone 16 Pro của Duy để nguyên, không đụng). Swap trống trước lượt **1,24 GB**; không có job nặng song song. Log: `scratchpad/l9t/test.log`, `validate.txt`, `checkpack.txt`.

### Tiêu chí nghiệm thu

- [x] **Không còn khay cũ, `topic_route_mismatch` 0.** `validate content --min-app-version 0.4.0 --topic-summary`: *Hệ Mặt Trời* **0 lỗi**, cảnh báo chỉ `md_needs_check` 8 file + `warmup_same_format` 1 (bài 3, có từ trước lô 3, Khởi động không bị lô này đụng). Chơi trong bài **trùng khít** Chơi lộ trình: row · giỏ · axis · cycle · giỏ · axis · row · giỏ (4 dạng), bậc 1·1·2·2·2·2·2·4 → route 0. Trong gói, 8/8 bài có `play.type` là `arrange_board` (1, 3, 4, 6, 7) hay `sort_into_groups` (2, 5, 8); `build_tray` 0. Cả kho Discoverer còn 6 `topic_route_mismatch`, **tất cả ở *Sông hồ*** (bài 2–7, lô 6), không có dòng nào của lô 3.
- [x] **8 ảnh mới hợp lệ, hình vẽ mới đạt; `check-pack` exit 0.** Giấy phép đọc máy trên 8 file chọn ảnh *Hệ Mặt Trời*: 0 mục BY-SA / NC / ND. Xem mắt 8 ảnh mới: `arrange_sunrise` (mặt trời mọc sau đồi), `tray_bats` (đàn dơi lúc chạng vạng), `arrange_far_stars` (sao trên núi và hồ), `arrange_shrinking` (trăng sáng **bên trái**) và `arrange.tray_half_day` (trăng sáng **bên phải**) — hai ảnh trăng phân biệt rõ và đúng phía, `arrange_space_rock` (433 Eros), `arrange_crater` (hố Tenoumer nhìn từ trên), `arrange_our_air` — **không thấy bờ biển hay vùng Đông Nam Á**, chỉ lớp khí xanh mỏng trên mây và biển mờ, không Mặt Trăng; không ảnh nào có chữ, logo, dấu ngày giờ, mặt người.
- [x] **Hai hình vẽ mới bài 8 ở cỡ thẻ (xem ở 150 px).** `tray_dark_day`: đĩa đen + vành nhật hoa trên trời chàm, cánh đồng vẫn xanh → đọc được ngay là "ban ngày tối sầm". `tray_full_moon_night`: trăng tròn sáng trên mặt ao, có vệt trăng trên nước → đúng alt "A full Moon above a pond at night" và đúng ý thẻ "Only at full Moon" (ghi chú designer trong ticket viết "trăng tròn đỏ sẫm" là tả nhầm; hình thật **không** đỏ, và đỏ mới là sai vì thẻ này là trăng tròn thường). Ba thẻ vẽ lại vuông (`tray_moon_middle`, `tray_earth_middle`, `tray_blocked`) giữ đúng mảnh và quy ước mái nhà của `explore_*` cũ; Trái Đất là mảng lục địa tượng trưng, **không phải bản đồ**.
- [x] **iPhone 16: chơi trọn ≥ 1 bài, mọi bài decode.** `SK117DiscovererPlayUITests` **6/6 đạt** (499 s): `testSolarLesson4CycleToReward` (cycle 4 ô, 1 ô mốc, tới Thưởng, 88 s), `testSolarLesson8ThreeBasketsToReward` (**3 giỏ hiện cùng lúc**, xếp hết 6 thẻ, quiz, Tổng kết, Thưởng, 107 s), `testEverySolarLessonOpensItsPlay` (8/8 bài mở thẳng Chơi, 41 s) + 3 test lô 1–2 vẫn xanh. `ContentPackTests.builtPackEveryLessonDecodes` xanh (33 chủ đề / 231 bài), `KeyPointPicturesTests` 2/2, `InfoPlistTests` + `MaterialIconTests` 17/17.
- [x] **Nhãn thẻ theo SK-116.** Đọc máy cả 8 bài: **0 nhãn vượt** EN 22 / VI 21 ký tự, không từ EN nào trên 10 ký tự; `feedback` 0 câu quá 10 từ; `messages` 0 câu quá 78 EN / 100 VI. (Quét `fit85` trên máy không chạy lại lượt này — lô 1–2 đã quét cả gói ở SK-116 và nhãn lô 3 ngắn hơn trần.)

### Góp ý (không chặn)

- `tray_blocked` ở cỡ thẻ (~150 px) đọc khó: đầu bé (mảng nâu sẫm) và ngón tay cùng tông, ngọn đèn sau ngón chỉ là quầng rất nhạt. Cân nhắc tăng tương phản quầng đèn hoặc cắt sát ngón tay hơn → designer.
- Ghi chú designer lô 3 trong ticket tả `tray_full_moon_night` là "đêm trăng tròn đỏ sẫm"; hình thật (đúng) là trăng sáng. Sửa một dòng ghi chú cho khỏi gây hiểu nhầm lượt sau → designer.
- `arrange_crater`: ảnh chụp chéo nên hố thành hình bầu dục, alt nói "round crater"; ở cỡ thẻ vẫn đọc ra hố, nên giữ, chỉ ghi nhận.
- `md_needs_check` 8 file *Hệ Mặt Trời* (gồm hố Tenoumer ở Mauritania) vẫn còn: chờ người duyệt chuyên môn, không chặn lô này.
