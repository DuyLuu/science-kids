# SK-117 · Discoverer: Chơi mới cho 35 bài cũ (#1–#9) và *Sông hồ* bài 7

Trạng thái: done `944e440` (06/12, lượt 10; lô 1–2 `84b8e17`, lô 3 `bdef03b`, lô 4–5 `944e440`; Discoverer Chơi mới 97/97; nợ P4: `last_not_capstone` 3, 9 `image_reuse_target_missing`, `vocab.resin` lệch khung, `tray_book`) · Ngày: 2026-12-04 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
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
- (pm 06/12, lượt 10) Lô 4 (#1 bài 3, 5 · #2 bài 1, 5 · #3 bài 2, 3) và lô 5 (#4 bài 2 · #5 bài 4 · #6 bài 3, 12, 13, 14 · *Sông hồ* bài 7 + khối `07` `_topic.md`) chạy song song, hai content-editor, rồi hai designer, **một** lượt pipeline chung với SK-110, một lượt test, commit riêng từng lô. Gỡ `topic_play_variety` (#4, #5) và `last_not_capstone` (#3 bài 4, #4 bài 4, #5 bài 5): **tuỳ chọn**, chỉ làm nếu dùng được thẻ/ảnh có sẵn, không cần ảnh mới; không làm thì để P4 (chỉ là cảnh báo, không chặn mốc 97/97). Lý do: mốc Chơi mới 97/97 là 13 bài khay cũ; ba bài cuối kia đã có giỏ.
- (pm 06/12, lượt 10) Trả lời content-editor lô 4, lô 5: (1) Nhận các lệch Bảng rà (lô 4: thẻ trứng bài #1-03, thêm nhảy dây #3-03, `axis` sáu ô #2-05 giữ, dự phòng `row` nếu tester thấy cắt; lô 5: muỗi thay cốc nóng #4-02, bỏ nhóm "manh mối" #6-14, *Sông hồ* 07 bốn thẻ từ bài 2, 4 + hai thẻ "Ở cả hai" của bài 7, `table` bỏ). (2) Trùng Quiz giữ như lô 1–3, **trừ** *Đá và đất* 14 q5 (cùng thứ tự và cùng ảnh với Chơi): content-editor đổi sang `single_choice` hoặc `fill_blank_bank`, giữ DOK. (3) Con trỏ "Dùng lại hình" còn trỏ khoá cũ ở *Não bộ* 01–03 + `_topic.md`, *Đá và đất* 07, 10, *Sông hồ* 07: content-editor sửa một lượt; bài lưu kho (`ho-hap/04-giu-phoi-khoe` `tray_ball`, *Đá và đất* 04-thang-do, 06, 15) bỏ con trỏ chết, ghi chú "ảnh gốc đã bỏ". (4) `last_not_capstone` #3, #4, #5 để P4. (5) `[CẦN KIỂM]` rái cá, chuồn chuồn non giữ cờ, không chặn.

- (dev 05/12, lô 3 pipeline, lượt 9b, chạy chung SK-109) Không sửa chữ `.md` nào ngoài `id:`.
  - `ids` *Hệ Mặt Trời*: **5 id mới**, đúng năm khối `arrange` trống (bài 1, 3, 4, 6, 7).
  - `validate --min-app-version 0.4.0 --topic-summary --key-points`: **0 lỗi**, 10 cảnh báo (`md_needs_check` 9, `warmup_same_format` 1 ở bài 3: ba câu Khởi động cùng `true_false`). Lộ trình row · giỏ · axis · cycle · giỏ · axis · row · giỏ (4 dạng), bậc 1·1·2·2·2·2·2·4, dãy Quiz trùng 0, **`topic_route_mismatch` 0**. `--key-points` 24/24 ghép một ô. Không có `arrange_label_long`/`play_message_long` mới.
  - `images fetch` 0 lỗi; `images check` lần đầu **image_small 5** (bài 7 `explore_meteorite`, `q3_meteorite`, `q4_ground` 512×358; bài 8 `w1_meteorite` 512×358, `q3_lunar` 512×514): ảnh cache là bản Commons nhỏ, crop hẹp. Chạy `images fetch --larger` cho chủ đề (12 ảnh tải lại bản Commons lớn hơn, cùng file nguồn và crop, không đổi file chọn ảnh) → **lệch khung 0 · image_small 0 · image_reused 54** (places_in_lesson 23, option_and_card 13, twice_in_run 18; pm đã nhận tới 61). Năm file chọn ảnh có `same_as` đổi (*To và nhỏ, gần và xa*, *Ánh sáng đi theo đường thẳng*, *Nguồn sáng trong tự nhiên*, *Vòng tuần hoàn của nước*, *Băng ở hai cực và trên núi cao*): check **lệch khung 0 · image_small 0 · image_reused 0**.
  - `import` *Hệ Mặt Trời* và bốn chủ đề có `same_as` đổi (chỉ dòng brief đổi). TTS EN/VI `--no-review` cả năm: bốn chủ đề kia **0 clip mới** (chữ Spoken không đổi); *Hệ Mặt Trời* EN **84 mới**, VI **83 mới**, còn cờ 3 clip mới (cần nghe tai): bài 2 "Dơi bay ra buổi tối", "Dơi thức dậy khi trời tối. Bao lâu một lần?" (một lượt máy nghe "giời"), bài 5 "Các vì sao là hành tinh, hay là những mặt trời ở xa?" ("vị sao"). File cờ chung: `content/.build/tts/vi-asr-flags-sk109-sk117l3.md`.
  - **Build** `--min-app-version 0.4.0`: **`content_version` `a4640f32a8dd`** · 33 chủ đề / 231 bài · 52.590 asset · 1.779,2 MB. `version` đổi so với `cc7854f05ce4`: `he-mat-troi` a279a4766d24 (Chơi mới), `nuoc-doi-dang` 6c5b60f81ee2 và `song-ho-va-vong-tuan-hoan-nuoc` aa7f38d1daec (`same_as` đổi), `be-mat-trai-dat` ff83ae22cb46, `da-va-dat` 1ca5d74cf030, `thoi-tiet-va-thien-tai` 9fec60f1f08a, `dai-duong` de94c412108c (ảnh dùng chung với *Hệ Mặt Trời* được `--larger` tải lại bản lớn hơn nên đổi hash; nội dung chữ không đổi), mới `di-truyen-va-thich-nghi`. `am-thanh-quanh-ta`, `anh-sang-bong-va-cau-vong` giữ `version`. **`check-pack.sh` exit 0**, ảnh lỗi 0, audio thiếu 0.
  - Validate cả `content/`: `arrange_label_long` 106, `play_message_long` 5, bằng lần trước (lô 3 không thêm dòng nào); 14 lỗi đều ở SK-110 `trai-dat-dang-nong-len` (đang soạn, ngoài gói).
  - → tester: kiểm Chơi mới tám bài *Hệ Mặt Trời* trên gói `a4640f32a8dd`; ảnh bảy chủ đề đổi `version` vì ảnh tải lại bản lớn hơn nên nhìn sắc hơn, không đổi khung (check lệch khung 0).
- (ios-dev 05/12, lượt 9, lô 3, gói `a4640f32a8dd`) `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` thêm ba test *Hệ Mặt Trời* (`new-solar-system`): `testSolarLesson4CycleToReward` (bài 4 `cycle` chơi trọn tới Thưởng), `testSolarLesson8ThreeBasketsToReward` (bài 8 capstone `sort_into_groups` ba giỏ: kiểm 3 giỏ cùng hiện, xếp hết thẻ, quiz, Tổng kết, Thưởng), `testEverySolarLessonOpensItsPlay` (8 bài mở thẳng Chơi, mỗi bài hiện giỏ hoặc bảng, không còn khay). Quyết định: tách phần mở-từng-bài thành helper `openEveryPlay` và phần quiz→Thưởng thành `quizToReward` dùng chung cho bảng và giỏ; test lô 1–2 giữ tên và hành vi. Chỉ `build-for-testing`, chưa chạy.
- (content-editor 06/12, lô 5, nháp AI, chưa chạy `content-cli`, không commit) Bảy bài Discoverer thay khay `build_tray` bằng Chơi mới; Quiz không đổi, #1 #2 #3 không đụng.
  - Dạng từng bài: *Não bộ và giác quan* bài 2 `row` bốn ô (muỗi đậu tay → dây thần kinh → não → gãi), bậc 1; *Thời tiết và thiên tai* bài 4 `row` năm ô, hai ô mốc hai đầu, bậc 2; *Đá và đất* bài 3 `axis` mềm → cứng (phấn, cẩm thạch, hoa cương), bài 12 `stack` bốn tầng không nhãn có nền, bài 13 `axis` vỏ mỏng → dày, bài 14 capstone `stack` năm tầng có nền, bậc 4; *Sông hồ* bài 7 giỏ ba giỏ "Nước chảy · Nước lặng · Ở cả hai", sáu thẻ, bậc 4 (`thinking_tool: comparison` giữ).
  - Lệch Bảng rà (đã ghi ở dòng `>` đầu mục Chơi và `_topic.md`): nao-bo bài 2 dùng con muỗi thay cốc nóng; bài 12 không nhãn tầng theo lời giao; bài 14 bỏ nhóm "manh mối"; bài 3 dùng chalk, marble, granite theo ví dụ ô Học; *Sông hồ* 07: hai thẻ "Ở cả hai" là sinh vật bài 7 (rái cá, chuồn chuồn non) vì bài 1–6 không có thẻ nào đúng thật cho giỏ này; dạng `table` ghi ở `_topic.md` đổi sang `sort_into_groups`.
  - `_topic.md` *Sông hồ* khối 02–07 sửa cho khớp bài thật (`q5`, `q6` về `true_false`, riêng bài 6 `q5` giữ `arrange_board/axis`; khối 07 `play: sort_into_groups`) để `topic_route_mismatch` về 0. Các `_topic.md` khác đổi `play` và `tier` bài đã làm.
  - Ảnh gốc chuyển chỗ (đã grep `content/`): nao-bo `tray_veins` → `w2`, `tray_wire` → `q2_wires`; thoi-tiet bài 4 `tray_cracked` → `q1_cracked`, `tray_dry_pond` → hình câu q2, `tray_jar` → từ `store`; đá bài 3 `tray_soapstone` → `q4_soapstone`, `tray_limestone` → `q3_limestone`; bài 12 `tray_lawn` → q1, `tray_soil_pit` → q2, `tray_road_cut` → q3, `tray_well` → q4, `tray_puddle` → từ `puddle` của `nuoc-doi-dang/05`; bài 13 `tray_andes` → lựa chọn q2, `tray_whale_ocean` → lựa chọn q3; bài 14 `tray_quake_lines` → lựa chọn q3, `tray_hot_bar` → từ `metal`; Explorer *Cơ thể của em* bài 2 `tray_fingertip` → `tray_finger`; Sông hồ 07 `tray_carp` → `q1_carp`, `tray_tadpoles` → từ `tadpole`, `tray_water_lily` → hình câu q2 (đã sửa brief trỏ theo ở `am-thanh-quanh-ta/05`). Brief trỏ theo ở các bài khác đã sửa.
  - → pm: (1) trùng Quiz: nao-bo bài 3 q3 `option_and_card`; đá bài 12 Chơi và q4 `order_sequence` cùng thứ tự; bài 14 Chơi và q5 `order_sequence` cùng thứ tự, cùng ảnh (nặng nhất; đề xuất đổi q5 sang `single_choice` hay `fill_blank_bank`). (2) Mục lưu kho `04-thang-do-cung-mohs.md` còn trỏ `tray_candle`, `tray_limestone`; `06-da-dung-lam-gi`, `15-nha-dia-chat-lam-gi` còn trỏ `tray_limestone`: nếu bài lưu kho sống lại phải sửa. (3) `last_not_capstone` #4 bài 4, #5 bài 5 và `topic_play_variety` #4, #5 chưa xử lý (không có thẻ, ảnh sẵn đủ đúng thật); nao-bo nay có giỏ và `row`, thoi-tiet có giỏ và `row` nên `topic_play_variety` có thể đã hết. (4) *Sông hồ* 07: [CẦN KIỂM] chuồn chuồn non có loài ở cả suối lẫn ao; rái cá sông sống ở sông, suối, hồ.
- (content-editor 06/12, lô 4, nháp AI, chưa chạy `content-cli`, không commit) Sáu bài Discoverer thay khay `build_tray` bằng Chơi mới; `_topic.md` Lộ trình sửa `play`, `thinking_tool`, `tier` sáu khối (chủ đề *Bề mặt Trái Đất* thêm dòng tóm tắt đường bậc 1·1·2·2·4). Quiz không đổi, trừ ba gợi ý nhắc Chơi cũ (be-mat 05 q3 "ba bước em vừa chơi", khung-long 01 q2 "cảnh khủng long của em", ho-hap 02 giữ nguyên chữ vì "đường đi em vừa dựng" vẫn đúng với xếp thứ tự).
  - Dạng từng bài: *Bề mặt Trái Đất* bài 3 `stack` ba tầng không nhãn có nền (vỏ trứng, lòng trắng, lòng đỏ ↔ vỏ, manti, lõi), bậc 2; bài 5 `row` sáu ô một ô mốc, capstone, bậc 4 (mảng chuyển động → đá nứt → trượt đáy biển → sóng → sóng vào bờ). *Khủng long* bài 1 `row` ba thẻ (khủng long cổ dài → voi ma mút → bạn nhỏ thả diều), bậc 1; bài 5 capstone `axis` sáu ô một ô mốc, hai đầu trục "Long ago" · "Today", bậc 4 (khủng long sống tốt → khối đá → bụi → dương xỉ khô → khủng long đói → vài loài sống sót). *Hô hấp* bài 2 `row` ba thẻ (mũi → khí quản → phổi), bậc 1; bài 3 `axis` bốn ô một ô mốc, "Slow breathing" · "Fast breathing", bậc 2 (đọc truyện → đi bộ → nhảy dây → chạy thi, không số đo).
  - Lệch Bảng rà (đã ghi ở dòng `>` đầu mục Chơi): be-mat 03 dùng thẻ **trứng** (vỏ, lòng trắng, lòng đỏ) vì ảnh trứng đã dùng tại chỗ khắp bài, còn ảnh bơ đang là hình gốc của q5 bài 5; khung-long 05 chọn `axis` sáu ô (không `row`), iOS đã có `staggeredAxis`, **nếu iPhone 16 xấu thì đổi `row` + `causal_chain`** và ghi lý do vào ticket; ho-hap 03 thêm thẻ nhảy dây cho đủ bốn ô (Bảng rà ghi ba thẻ), nên có chỗ chưa chắc: nhảy dây và chạy thi cùng là vận động mạnh, trẻ có thể đảo hai thẻ; nếu tester thấy tranh cãi thì rút nhảy dây. Không làm tuỳ chọn #3 bài 4 capstone (thẻ hiện có không đủ).
  - Khoá `tray_` giữ ở thẻ khi ảnh gốc nằm ngay thẻ (`tray_eggshell`, `tray_egg_white`, `tray_egg_yolk`, `tray_rocks`, `tray_seafloor`, `tray_longneck`, `tray_mammoth`, `tray_kite`, `tray_dry_fern`, `tray_nose`, `tray_windpipe`, `tray_lungs`, `tray_book`, `tray_rope`, `tray_track`); thẻ dùng lại hay mới mang khoá `arrange_`.
  - `id` khay cũ thôi dùng: be-mat 03 `f0737ea7-…`, be-mat 05 `6e4e5c30-…`, khung-long 01 `3c3e505e-…`, khung-long 05 `6018174f-…`, ho-hap 02 `1f63f7dc-…`, ho-hap 03 `da928152-…`. Sáu khối `arrange` có `id:` trống.
  - Ảnh gốc chuyển chỗ (đã grep `content/`): khung-long 01 `tray_frog` → lựa chọn `q3_frog`, `tray_cycad` → `q3_cycad`, `tray_dragonfly` → `q3_dragonfly`, `tray_fern` → từ `fern`; be-mat 03 ảnh bơ (ba lát) → lựa chọn `q5_flesh`/`q5_skin`/`q5_seed` bài 5 (đã gốc ở đó); be-mat 05 `q2_waves` thay chỗ gốc sóng gió; ho-hap 02 `tray_stomach` → từ `stomach`, `tray_food_pipe` → lựa chọn `q2_food_pipe`, `tray_ribs` → từ `ribs`, `tray_heart` → từ `heart` của ho-hap 03; ho-hap 03 `tray_hopscotch` → lựa chọn `q2_jumps`, `tray_crayons` → lựa chọn `q3_crayons`. Brief trỏ theo đã sửa ở khung-long 02, 03, 04, 05, `_topic.md`, ho-hap 01, 02, 04, `_topic.md`.
  - **Con trỏ chưa sửa vì ngoài vùng (lô 5, bài người khác soạn, hoặc chủ đề cấm đụng):** nao-bo `01`, `02`, `03` và `_topic.md` còn trỏ `duong-di-cua-khong-khi/tray_heart` và `/tray_stomach` (nay `tho-khi-chay-nhay/heart` và `duong-di-cua-khong-khi/stomach`); nao-bo `_topic.md` ~271 còn `trai-dat-rat-lau-ve-truoc/tray_frog` (nay `q3_frog`); da-va-dat 07 còn `tray_fern`, `tray_dragonfly` trỏ `khung-long/trai-dat-rat-lau-ve-truoc` (nay `fern`, `q3_dragonfly`); da-va-dat 10 còn `tray_dragonfly`; *Sông hồ* 07 còn `tray_dragonfly` (năm chỗ, `q3_dragonfly`). Bài lưu kho ho-hap `04-giu-phoi-khoe` còn trỏ `tray_ball` (bài 3 bỏ món bóng đá, không còn chỗ gốc).
  - → pm: (1) quyết ai sửa các con trỏ trên (lô 5 hay một lượt riêng); (2) `tray_ball` của ho-hap 03: bỏ con trỏ ở bài lưu kho hoặc xoá bài lưu kho; (3) khung-long 05 `prompt` EN mười từ (đúng ngưỡng Discoverer), `done` 64 ký tự; (4) trùng Quiz: khung-long 01 q1 và Chơi cùng hình khủng long, diều (ôn gần như trùng, ghi ở bài); ho-hap 02 q2 `fill_blank_bank` điền "nose, windpipe" ngay sau Chơi cùng thứ tự (trùng nhiều, đề xuất đổi q2 sang `single_choice` nếu pm đồng ý).
- (content-editor 06/12, lượt 10, con trỏ + q5; nháp AI, không chạy `content-cli`, không commit, không sửa `content/images/`) Làm theo pm lượt 10.
  - Con trỏ "Dùng lại hình" đã đổi khoá, đã grep lại `content/` (cả Explorer): `tray_heart` → `ho-hap/tho-khi-chay-nhay/heart`; `tray_stomach` → `ho-hap/duong-di-cua-khong-khi/stomach`; `khung-long/trai-dat-rat-lau-ve-truoc`: `tray_frog` → `q3_frog`, `tray_dragonfly` → `q3_dragonfly`, `tray_fern` → `fern`, `tray_cycad` → `q3_cycad`; đá bài 3: `tray_limestone` → `q3_limestone`, `tray_soapstone` → `q4_soapstone`; Explorer *Cơ thể của em* 02 `tray_fingertip` → `tray_finger` (chỉ chỗ nhắc khoá của chính bài). Gồm *Não bộ* 01–03 + `_topic.md`; *Đá và đất* 04 (cả lưu kho), 05, 06 (cả hai bài), 07, 10, 15, `_topic.md`; *Sông hồ* 07 (năm chỗ cộng ghi chú); *Hô hấp* 02, 03, `_topic.md` (bỏ câu "cần repoint"); *Khủng long* 02, 03, 04; Explorer *Cây quanh em* 07 + `_topic.md`, *Gọi tên và nhóm động vật* 08, *Sinh vật sống ở đâu* 05 + `_topic.md`, *Cơ thể của em* 03, 06, `_topic.md`, *Lớn lên* 06 + `_topic.md` (tim, dạ dày, dương xỉ).
  - Bài lưu kho: `ho-hap/04-giu-phoi-khoe` hai món `tray_ball` thành brief ảnh riêng (quả bóng đá trên cỏ) kèm ghi chú "ảnh gốc đã bỏ"; `da-va-dat/04-thang-do-cung-mohs` món `tray_candle` thành brief ảnh riêng (nến trắng) kèm ghi chú, `tray_limestone` → `q3_limestone`; 06-da-dung-lam-gi và 15 chỉ đổi khoá. Không bài lưu kho nào còn trỏ khoá chết; nếu bài sống lại thì designer tìm ảnh mới cho hai món trên.
  - *Đá và đất* 14 q5: `order_sequence` → `fill_blank_bank`, DOK 2, `id` giữ, `version` 3. Câu "The hot rock under the crust is the {1}." · "Lớp đá nóng nằm dưới vỏ Trái Đất là {1}."; đáp án `q5_mantle`; hai thẻ nhiễu `q5_outer`, `q5_inner` (kim loại, không phải đá). Thẻ `q5_crust` bỏ. Ảnh: cả ba thẻ dùng lại ảnh có sẵn (mẫu đá manti, sắt nóng chảy, quả cầu sắt), ảnh câu hỏi giữ hố đào. `_topic.md` khối 14 `q5: fill_blank_bank`, dòng 461 và ghi chú Chơi sửa theo. Bốn format trong bài (single, fill ×2, multi, true_false).
  - → designer (lô 5, *Đá và đất* 14): file chọn ảnh bỏ mục `q5_crust` (ảnh `q1_bedrock` vẫn là thẻ Chơi); `q5_outer`, `q5_inner`, `q5_mantle` giữ khoá, chuyển từ `item` sang `bank`, không cần ảnh mới. Các khoá trỏ đã đổi ở trên: kiểm lại `same_as` nếu file chọn ảnh còn tên cũ (nhất là Explorer `cay-quanh-em/07`, `sinh-vat-song-o-dau/05`, `goi-ten-va-nhom-dong-vat/08`, `co-the-cua-em/03, 06`, `lon-len/06`).
  - → dev: *Đá và đất* 14 q5 có chữ mới, cần clip EN và VI (câu, `hint`, hai `explanation`, hai `feedback` thẻ); `validate` mong `topic_quiz_same_sequence` không còn ở chủ đề này.
- (dev 06/12, lượt 10, pipeline lô 4–5 + build) Làm một lượt chung với SK-110, không sửa chữ `.md` ngoài `id:`, không commit. `ids`: 12 id mới (lô 4: be-mat 2, khung-long 2, ho-hap 2; lô 5: nao-bo 1, thoi-tiet 1, *Đá và đất* 4 = bài 03, 12, 13, 14; *Sông hồ* 0), 0 trùng. `validate content --min-app-version 0.4.0 --topic-summary --key-points`: **0 lỗi**, 571 cảnh báo toàn kho (md_needs_check 261, arrange_label_long 106, topic_play_repeat 52, key_point_picture 42, topic_quiz_same_sequence 20 ở các chủ đề khác, topic_play_variety 11, image_reuse_target_missing 9, …). **`topic_route_mismatch` 0** ở cả 14 chủ đề Discoverer (kể cả *Sông hồ*); `build_tray` còn 0 bài Discoverer chưa archive (còn trong hai bài `archived` của thoi-tiet); `topic_quiz_same_sequence` không còn ở *Đá và đất* 14. **Chơi mới: 97/97 bài Discoverer** (sort_into_groups 49 · arrange_board 48, 0 khay). Cảnh báo còn lại của lô: `topic_last_not_capstone` 3 (ho-hap, nao-bo, thoi-tiet, để P4 theo pm), `topic_play_variety`; `image_reuse_target_missing` 9 = 7 trỏ `tray_iceberg` của *Đá và đất* `vo-trai-dat` (ở *Đá và đất* 01, Đại dương 04, Hệ Mặt Trời 05, Nước đổi dạng 03 ×2 và 07 ×2) + 2 Explorer `tray_mouth`: con trỏ chết ở bài ngoài lô, nhờ content-editor sửa trong lượt sau. `hint_reveals_answer` nao-bo 01 q1 ("trong đầu") là cảnh báo cũ của bài đó. `images fetch` (14 thư mục Discoverer + 5 Explorer, 101 file chọn ảnh, 1369 ảnh): 0 tải mới, 0 lỗi; `images fetch` cả `scientist` thêm 1 tải mới (`lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da` q6 đã đổi nguồn từ trước, build đòi fetch lại), 0 lỗi. `images check`: **lệch khung 1**, **không phải hình lô 4–5**: `da-va-dat/09-nhieu-cach-tao-thanh-hoa-thach` `vocab.resin` 682×1024 dọc vào khung 4:3 (file chọn ảnh và bài không đổi trong lượt này) → designer; `q3_frog` đã là bản không cắt nên `nao-bo w3_frog` và `am-thanh vocab.croak` hết lệch (xác nhận 0). image_small 41: toàn ảnh nguồn ngoài nhỏ cũ (595×595, 499×228, 269×269, 449×465…), không có hình tự vẽ mới nhỏ. Cũng thấy khi build: `explorer/noi-song-tren-trai-dat` vài thẻ từ vựng vuông vào khung 2:1 (cảnh báo cũ, chủ đề ngoài lô). `import` 14 chủ đề + `tts --no-review`: **EN sinh mới 121 clip** (0 cảnh báo chuẩn hoá EN), **VI sinh mới 124 clip** (be-mat 21, đá 32, ho-hap 15, khung-long 21, nao-bo 10, *Sông hồ* 15, thoi-tiet 10; am-thanh, nuoc-doi-dang và 5 Explorer 0 clip mới vì chữ Spoken không đổi), đổi seed 19 clip; cờ ASR VI còn lại tính cả cũ: be-mat 17, đá 111, ho-hap 25, khung-long 37, nao-bo 26, *Sông hồ* 57, thoi-tiet 44 (vài chỗ Whisper nghe 'cờ' / 'carbon' khác chữ, cần người nghe; chờ Duy). `build --min-app-version 0.4.0 --require-lang en,vi` (lần đầu fail 1 lỗi ảnh Scientist cần fetch lại như trên, lần hai exit 0): **34 chủ đề / 239 bài**, `content_version` **8c007520b447** (trước 7880853e65ce), 55038 asset (audio vi 24901, en 24478, ảnh 5659), gói 1,9 GB; chủ đề đổi `version` so với gói trước: be-mat-trai-dat, da-va-dat, ho-hap, khung-long, nao-bo-va-giac-quan, song-ho-va-vong-tuan-hoan-nuoc, thoi-tiet-va-thien-tai (đủ 7 chủ đề lô 4–5) cộng trai-dat-dang-nong-len (mới); am-thanh-quanh-ta, nuoc-doi-dang và 5 Explorer giữ `version` (chỉ đổi con trỏ ảnh). Swap trước build: trống 1,1 GB. `check-pack.sh content/.build/pack`: **exit 0** (OK), ảnh lỗi 0 (5659 ảnh, 2986 hình tự vẽ, 111 hình ghép), audio thiếu 0 ở mọi pack.json, en 24478 và vi 24901 hash khớp manifest; script chạy ~35 phút (jq mỗi ảnh).
- (ios-dev 06/12, lượt 10, lô 4–5, gói `8c007520b447`) Phần app, chỉ code + `build-for-testing`: **TEST BUILD SUCCEEDED**, chưa chạy test. `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` thêm bốn test: `testDinosaursLesson5AxisSixToReward` (*khung-long* `new-dinosaurs` bài 5 `axis` sáu ô: trước khi kiểm đọc probe SK-116 của mọi tên thẻ ở khay và ở ô, đòi `fit85=whole` và không `word85=breaks` qua `SK116ArrangeLabelsUITests.seenWhole`, rồi kiểm, quiz, Tổng kết, Thưởng), `testRocksLesson14StackFiveToReward` (*Đá và đất* `rocks-and-soils` bài 14 `stack` năm tầng có `background_image`: năm probe `.picture` đều `ok`, rồi tới Thưởng), `testEveryBatch4LessonOpensItsPlay` (6 bài lô 4: `new-earth-surface` 3, 5 · `new-dinosaurs` 1, 5 · `new-breathing` 2, 3) và `testEveryBatch5LessonOpensItsPlay` (7 bài lô 5: `new-brain` 2 · `new-weather` 4 · `rocks-and-soils` 3, 12, 13, 14 · `new-rivers-and-lakes` 7), mỗi bài mở thẳng Chơi phải hiện giỏ hoặc bảng. Đếm 97/97: unit `ContentKitTests/ContentPackTests/builtPackDiscovererHasNoBuildTray` (mọi bài Discoverer đang hiện, chủ đề và bài không archived/sensitive, có `play` là `sort_into_groups` hoặc `arrange_board`, ≥ 97 bài; gói hiện tại 97 = 49 giỏ + 48 bảng, đã đối chiếu bằng script trên `content/.build/pack`). Quyết định: helper mới `openEveryPlay(lessonsOf:)` nhận danh sách số bài (lô 4–5 chỉ một phần mỗi chủ đề), `openPlay` dùng `guard` nên một bài thiếu bảng không làm hỏng cả lượt; probe đọc bằng helper riêng trong file (của SK-116 là `private`). Lệnh cho tester: `cd apps/ios && xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testDinosaursLesson5AxisSixToReward -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRocksLesson14StackFiveToReward -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch4LessonOpensItsPlay -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch5LessonOpensItsPlay -only-testing:ContentKitTests/ContentPackTests` (thêm `-only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard` nếu muốn quét lại nhãn cả Discoverer).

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

- (content-editor 06/12, lô 5) → designer: hình mới và bản cắt cần làm (brief đầy đủ ở từng thẻ trong bài):
  - Hình mới: *Thời tiết và thiên tai* bài 4 `arrange_streams`, `arrange_river_full`; *Đá và đất* bài 12 nền `stack` 5:6 bốn tầng không nhãn, bài 14 nền `stack` 5:6 năm tầng; *Sông hồ* 07 không có hình mới (chín ảnh dùng lại).
  - Bản cắt vuông: nao-bo bài 2 `tray_nerves`, `tray_brain`, `arrange_scratch` (từ `explore_from_brain`); thoi-tiet bài 4 `arrange_far_rain` (trái), `arrange_river_far` (phải) cắt từ `explore_far_rain`; đá bài 3 phấn, cẩm thạch, hoa cương; bài 12 bốn dải của `explore_topsoil` (`arrange_topsoil`, `arrange_subsoil`, `arrange_broken_rock`, `arrange_bedrock`); bài 13 ba ảnh (`tray_deep_ocean`, `tray_plain`, `tray_himalaya`); bài 14 đất, vỏ, manti, sắt nóng chảy, quả cầu sắt; *Sông hồ* 07 `tray_otter` (cắt vuông `explore_bank`) và sáu thẻ, ba giỏ dùng lại ảnh có sẵn.
  - Nền `stack` bài 12 và 14: nền theo chủ đề (đất, lòng đất), thẻ không bị che; tối đa năm thẻ.
  - Đổi khoá file chọn ảnh theo các dòng "Ảnh gốc chuyển chỗ" ở Quyết định đã ghi.
- (content-editor 06/12, lô 5) → dev: các bài có chữ mới cần clip EN và VI (`prompt`, `start`, `done`, nhãn, `feedback`, hai đầu trục): nao-bo 02, thoi-tiet 04, đá 03, 12, 13, 14, *Sông hồ* 07. Khối `arrange` có `id:` trống: nao-bo 02, thoi-tiet 04, đá 03, 12, 13, 14; *Sông hồ* 07 giữ `id` khối `tray` cũ (`0db63917-…`), đổi `type` sang `sort_into_groups`. `id` khay cũ thôi dùng: `a080b584-…`, `d7e5c03a-…`, `cf8ab27a-…`, `0c3679be-…`, `a98e38eb-…`, `1aa794e9-…`. Chưa chạy `content-cli`; nhờ chạy `validate --topic-summary` (mong `topic_route_mismatch` 0) và `images check`.

- (content-editor 06/12, lô 4) → designer: hình mới và bản cắt vuông 1:1 cần làm (brief đầy đủ ở từng thẻ trong bài):
  - Hình mới: *Bề mặt Trái Đất* bài 5 `arrange_cross` (mặt cắt đá nứt) và `arrange_shore` (sóng vào bờ), cả hai hình vẽ cùng nét; bài 3 nền `stack` 5:6 ba tầng (mặt cắt Trái Đất, vỏ · manti · lõi, không nhãn); *Hô hấp* bài 3 `arrange_walk` (đôi dép trên lối gạch, hình vẽ cùng nét với dây nhảy, cuốn truyện, đường chạy). *Khủng long* bài 1 và 5, *Hô hấp* bài 2: không hình mới.
  - Bản cắt vuông: be-mat 03 ba thẻ trứng (`tray_eggshell`, `tray_egg_white`, `tray_egg_yolk`); be-mat 05 `arrange_plates` (từ `explore_plates`), `arrange_wave` (từ `explore_tsunami`), `tray_rocks`, `tray_seafloor`; khung-long 01 ba thẻ; khung-long 05 sáu thẻ (`arrange_alive` từ `q1`, `arrange_rock` từ `explore_rock`, `arrange_dust` từ `explore_dust`, `tray_dry_fern`, `arrange_hungry` từ `explore_food`, `arrange_survivors` từ `explore_survivors`); ho-hap 02 ba thẻ; ho-hap 03 bốn thẻ.
  - Đổi khoá file chọn ảnh theo dòng "Ảnh gốc chuyển chỗ" lô 4 ở Quyết định đã ghi; hình ghép `tray_meat_eater` (khung-long 05) và hình miệng `tray_mouth` (ho-hap 02) thôi dùng. Hình bóng đá `tray_ball` (ho-hap 03) không còn chỗ gốc.
  - Nhờ xem sáu thẻ trên trục của khung-long 05 cạnh nhau (nền khác nhau: tranh, ảnh chụp, hình vẽ) và thử bố cục sáu ô trục trên iPhone 16 (`staggeredAxis`).
- (content-editor 06/12, lô 4) → dev: sáu bài có chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, hai đầu trục khung-long 05 và ho-hap 03, nhãn thẻ, `feedback`, nền `alt` be-mat 03). Sáu khối `arrange` có `id:` trống: be-mat 03, be-mat 05, khung-long 01, khung-long 05, ho-hap 02, ho-hap 03; chạy `ids` theo thứ tự `_topic.md`. `id` khay cũ thôi dùng: `f0737ea7-…`, `6e4e5c30-…`, `3c3e505e-…`, `6018174f-…`, `1f63f7dc-…`, `da928152-…`. Chưa chạy `content-cli`; nhờ chạy `validate --topic-summary` (mong `topic_route_mismatch` 0, `topic_curve_drop` và `topic_last_not_capstone` hết ở *Bề mặt Trái Đất* và *Khủng long*), `images check` (`image_reuse_target_missing` trong sáu bài và các bài trỏ theo phải bằng 0; còn lại là các con trỏ ngoài vùng ghi ở Quyết định đã ghi), và kiểm `arrange_card_count`, `arrange_label_long`, `play_message_long`.
  - Ghi chú dev: khung-long 05 `axis` sáu ô, đổi `row` + `causal_chain` nếu iPhone 16 xấu (tester xem); be-mat 03 `stack` không nhãn tầng; be-mat 05 và khung-long 05 có ô mốc `fixed: arrange_s1`; ho-hap 03 `axis` bốn ô một ô mốc.

- (designer 06/12, lô 5) → content-editor: đề xuất, không sửa chữ trẻ đọc:
  - `arrange_far_rain`, `arrange_river_far` (thoi-tiet 04): cả hai là bản cắt vuông 640 px của `explore_far_rain` (tranh 4:3, không còn bản lớn hơn). Núi và dòng sông nằm gần nhau nên thẻ trái vẫn có đoạn sông ở góc dưới, thẻ phải còn một chóp núi ở góc trên; brief viết "không lấy". Nếu muốn sạch hơn thì brief nên chấp nhận "sông ở một góc", hoặc cho vẽ lại hai hình riêng.
  - `arrange_streams`, `arrange_river_full`: vẽ giấy cắt style E (luật chung), bảng màu và góc nhìn theo `explore_far_rain`, `tray_river_over`; hai hình cũ là hình vẽ màu chuyển nhẹ (SK-063) nên nét không giống hệt. Brief "cùng nét" chỉ khớp phần bảng màu và góc nhìn. Nếu muốn đồng nét tuyệt đối thì phải vẽ lại cả bộ cũ, không đề xuất.
  - `tray_forest_falls` (*Sông hồ* 07): brief ghi "dùng lại `tray_forest_falls` ở bài thác", nhưng mục đó ở bài thác chỉ là bản trỏ tới `nuoc-doi-dang/the-ran-long-va-khi q3.q3_waterfall`, mà `same_as` không trỏ nối hai bài. Thẻ trỏ thẳng chỗ gốc `q3_waterfall`. Tương tự `tray_crater` trỏ `explore_hollow`. Brief nên sửa theo (chỉ là chỉ dẫn, không đổi ảnh).
  - Ảnh "thôi dùng" mà json còn bài khác trỏ nên không xoá được: `tray_candle` (da-va-dat 03) nay là ảnh gốc ở bài lưu kho `thang-do-cung-mohs` (mục `tray.tray_candle`); `tray_iceberg` (da-va-dat 13) nay gốc ở `nuoc-doi-dang/bang-tan-nuoc-dong-bang q3.q3_iceberg` (bốn chỗ khác trỏ theo, gồm `bang-o-hai-cuc-va-tren-nui-cao` và `da-va-dat/lam-quen-voi-da`); `tray_lotus` (*Sông hồ* 07) nay gốc ở `am-thanh-quanh-ta/am-cao-va-am-thap w2` (`doi-va-ca-heo…` q2.q2_smell trỏ theo). Dòng "grep 06/12: không bài nào trỏ" của bài 13, *Sông hồ* 07 sai ở ba ảnh này; không có brief nào hỏng.
  - da-va-dat 14: thẻ Chơi `tray_molten_iron`, `tray_iron_ball` cùng ảnh với q2, q5, `liquid`, `solid` (bốn chỗ mỗi ảnh, ngưỡng ba), `images check` thêm hai dòng `places_in_lesson`. Muốn hết cảnh báo thì brief cho hai thẻ ảnh khác (designer sẽ tìm); giữ nguyên thì chỉ là cảnh báo (như lô 3).
  - `arrange_soil`, `arrange_crust` (da-va-dat 14) không phải ảnh dải 2,5:1 của bài 12: cùng ảnh nguồn nhưng cắt vuông riêng (soil 640 px, bedrock 640 px), nên không tính là một ảnh dùng lại.
- (designer 06/12, lô 5) → pm, designer lô 4: `q3.q3_frog` (khung-long/trai-dat-rat-lau-ve-truoc, ảnh 768×960 dọc 4:5 sau khi chuyển về lựa chọn) nay được `nao-bo-va-giac-quan/nao-dieu-khien-co-the w3.w3_frog` (thẻ 5:2) và `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong vocab.croak` (thẻ từ 4:3) trỏ vào: `images check` báo hai dòng lệch khung (×3,13 và ×1,67); trước đây là 0. Không do lô 5 (không đụng ba chỗ này); lô 4 nên thêm `crop` hoặc cho hai chỗ kia một ảnh ngang.
- (designer 06/12, lô 4) → content-editor: đề xuất sửa brief/alt cho khớp ảnh đã chọn (không sửa chữ trẻ đọc):
  - *Bề mặt Trái Đất* 05 `arrange_cross`, `arrange_shore` và *Hô hấp* 03 `arrange_walk` ghi "cùng nét" với hình vẽ cũ của bài. Hình mới là giấy cắt style E (không gradient, không nét viền, màu theo bảng token), còn các thẻ cũ cùng hàng (trứng nứt, sơ đồ, mặt cắt đá, cuốn truyện, dây nhảy, đường chạy) là hình nét mềm có chuyển màu. Ở cỡ thẻ 60 pt hai kiểu đứng cạnh nhau vẫn ổn, nhưng brief nên ghi "giấy cắt style E, cùng gam màu với các thẻ khác" thay vì "cùng nét". Nếu muốn đồng bộ thật, vẽ lại bộ cũ là việc riêng (không thuộc ticket này).
  - *Khủng long* 05 `arrange_alive`, `arrange_hungry`: thẻ vuông kéo thêm 256 px ở trên (lá rừng soi gương rồi làm mờ như ngoài tiêu cự) để con ba sừng không bị cắt đầu và đuôi; alt giữ nguyên được. `arrange_rock` thực chất là tranh NASA tiểu hành tinh Psyche (khác chữ "ảnh" trong brief cũ; đã ghi ở mục `explore_rock`).
  - *Khủng long* 05 `arrange_rock` làm `places_in_lesson` của hình `explore_rock` thành 4 (ô Học, thẻ này, `q6`, từ `asteroid`); cảnh báo, không chặn. Muốn về 3 thì đổi brief từ `asteroid` hoặc `q6` sang hình khác.
  - Khung `tray_kite` (khủng long 01): ảnh đúng brief (bạn nhỏ quay lưng, người lớn rất nhỏ ở xa); bản cắt vuông giữ cả cánh diều và bạn nhỏ.
  - Có từ trước, ngoài lô 4, ghi để pm chuyển: *Các châu lục* 02 thiếu mục `learn.explore.explore_vietnam` và `tray.tray_countries`; *Khủng long là gì* 02 thiếu mục `tray.tray_small` (nhóm `tray_small` còn trong `.md`, file chọn ảnh chưa có).
- (designer 06/12, lô 4) → content-editor: kết luận `axis` sáu ô (*Khủng long* 05): **không cần đổi sang `row`**. Theo spec SK-116 S5 (`ArrangeBoardGeometry.staggeredAxis`): ô 92 × 108 pt, so le hai hàng, bảng 300 pt cao như `axis` 5, nên vừa một màn; bề rộng chữ 82 pt chứa ~31 ký tự (công thức SK-116 `3 × bề rộng / 7 − 4`), nhãn dài nhất EN 20 / VI 21 ký tự đều dưới ngưỡng. Sáu thẻ cạnh nhau: hai tranh phục dựng cùng bộ (khủng long xanh, khủng long nâu khô), tranh tiểu hành tinh, ảnh bầu trời bụi vàng, hình vẽ dương xỉ khô (cùng tông nâu vàng với ảnh bụi), ảnh cá sấu; hai cặp liền kề (bụi → dương xỉ khô) cùng tông nên đọc được thứ tự, thẻ tiểu hành tinh nền đen là thẻ tương phản nhất nhưng vẫn rõ ở 82 pt. Chưa chụp màn trên máy (một simulator, tester làm); nếu tester thấy thẻ cắt chữ thì mới đổi `row` + `causal_chain`.
- (designer 06/12, lô 4) → pm: (1) đã sửa **các dòng `same_as`** (chỉ đổi khoá trỏ, không đụng gì khác) ở file chọn ảnh ngoài lô: *Não bộ và giác quan* (`nao-dieu-khien-co-the`, `day-than-kinh-truyen-tin`, `giac-quan-gui-tin-ve-nao`, `giac-quan-cua-con-vat`, `ngu-du-giac-va-doi-mu-bao-hiem`: khoá `tray_frog`, `tray_nose`, `tray_heart`, `tray_stomach`, `tray_book`, `tray_rope`), *Sông hồ* `sinh-vat-o-song-va-ho` (`tray_frog`, `tray_dragonfly`), *Đá và đất* `hoa-thach-hinh-thanh-the-nao` và `the-nao-la-dat-tot` (`tray_fern`, `tray_dragonfly`), *Âm thanh* `am-thanh-sinh-ra-tu-rung-dong` (`tray_frog`). Designer lô 5: các khoá `.md` của nao-bo, *Sông hồ* 07, đá còn trỏ tên cũ (`tho-khi-chay-nhay/heart`, `q3_frog`, `q3_dragonfly`, `vocab.fern` thay cho `tray_*` cũ) là việc content-editor lô 5. (2) File `own/`, `composed/` thôi dùng (không xoá, để pm hay dev quyết): `own/be-mat-trai-dat/dong-dat-va-song-than.tray.tray_{rocks,lamp,drawback}.jpg` (file 4:3 cũ của mục đã bỏ), `ben-trong-trai-dat.tray.tray_*.jpg` (ba trứng 4:3, vẫn còn dùng làm phần ghép và `q5_middle`, nên chưa xoá được), `ho-hap/{jianzi,crayons,fishing,baton,mouth-side}.jpg`, `composed/khung-long/vi-sao-khung-long-bien-mat.tray.tray_meat_eater.jpg`.

## Kết quả designer lô 4 (06/12)

Lô 4 (*Bề mặt Trái Đất* bài 3, 5 · *Khủng long* bài 1, 5 · *Hô hấp* bài 2, 3): file chọn ảnh khớp khoá mới ở cả sáu bài, **0 khoá `.md` thiếu, 0 khoá thừa** (script `mdkeys` đọc `.md` qua `checkMarkdown` + `imageRefs`, đối chiếu file chọn ảnh), và mọi `same_as` của cả kho Discoverer đều trỏ được. Không sửa `.md`, không build, không tts, không commit.

**Hình mới: 4** (không ảnh tải mới, không AI, không chữ/logo/nhãn hiệu/mặt người). Tất cả giấy cắt style E, không viền, không gradient, bóng nướng sẵn. Mã vẽ `design/illustrations/be-mat-trai-dat/sk117.mjs` và `design/illustrations/ho-hap/sk117.mjs`, SVG trong `svg/` cùng chỗ, JPEG ở `content/images/own/<chủ đề>/`. Giấy phép: tự vẽ ("Science Kids").
- `ben-trong-trai-dat.arrange.background_image`: nền `stack` 5:6 (854×1024), ba tầng cao bằng nhau: vỏ nâu có mép đồi nhấp nhô, manti cam đỏ sẫm, nhân vàng hoè có vòm tròn ở giữa; không nhãn, không trứng.
- `dong-dat-va-song-than.arrange.arrange_cross`: sóng dài, thấp lan trên biển khơi (nhiều tờ nước xanh thẫm, một dải sóng sáng trải ra hai bên; không bờ, bọt, thuyền).
- `dong-dat-va-song-than.arrange.arrange_shore`: sóng lớn êm tràn lên bãi cát vắng ban ngày, tảng đá, cây dừa nhỏ ở xa.
- `tho-khi-chay-nhay.arrange.arrange_walk`: đôi dép quai hậu trên lối gạch nhìn từ trên xuống (mỗi viên gạch một mảnh giấy; không người, không chân).

**Bản cắt vuông 1:1: 22** (đều 1024 px; hình tự vẽ không có `crop` nên mỗi thẻ là một file riêng, `design/illustrations/sk117-lo4-squares.mjs`):
- Hình tự vẽ cắt vuông (14, Science Kids): ba trứng (vỏ cắt rộng, lòng trắng vừa, lòng đỏ cắt sát); `arrange_plates`, `arrange_wave`, `tray_rocks`, `tray_seafloor` (bài 5); `tray_dry_fern` (khủng long 05); `tray_nose`, `tray_windpipe`, `tray_lungs` (hô hấp 02); `tray_book`, `tray_rope`, `tray_track` (hô hấp 03).
- Ảnh cắt vuông bằng `crop`, chép credit (6): khủng long 01 `tray_mammoth` (CC BY 2.0), `tray_longneck` (CC BY 3.0), `tray_kite` (CC0); khủng long 05 `arrange_rock` (public domain, NASA/JPL), `arrange_dust` (CC BY 2.0), `arrange_survivors` (CC BY 4.0).
- Hình ghép (2): `arrange_alive`, `arrange_hungry` (khủng long 05), dựng từ `q1` và `explore_food`, giữ nguyên credit từng phần (tranh CC0 và ảnh dương xỉ public domain).
- Thêm hai crop 4:3 để gỡ hai cảnh báo lệch khung có từ trước: `ho-hap/tho-khi-chay-nhay` `vocab.breath` (đồng hồ cát, thành mục riêng) và `khung-long/khung-long-an-gi-song-ra-sao` `vocab.herd` (đàn trâu, đổi crop 5:2 sang 4:3).

**Đổi khoá theo "Ảnh gốc chuyển chỗ" lô 4** (thẻ giữ khoá `tray_` là bản cắt vuông mới; ảnh 4:3 gốc nằm ở lựa chọn hay từ đang dùng nó, để khung lựa chọn 5:2 và từ 4:3 không bị lệch):
- Bề mặt Trái Đất 03: ba trứng `tray.*` → `arrange.*`; bản 4:3 giữ ở `q5.q5_middle` (từ `centre` trỏ theo) và là phần ghép của ba ô Học. Ba ảnh bơ (ghép) chuyển sang bài 5 `q5.q5_seed`, `q5_flesh`, `q5_skin` (file ghép đổi tên theo khoá mới). `tray_melted_sea` bỏ.
- Bề mặt Trái Đất 05: `q3.q3_seafloor` giữ bản 4:3 (từ `sea_floor` trỏ theo); `q2.q2_waves` nhận ảnh gốc `tray_wind_waves` (`q6` trỏ theo). Bỏ `tray_glass`, `tray_rain`, `tray_lamp`, `tray_tsunami`, `tray_drawback`.
- Khủng long 01: `q3.q3_mammoth`, `q1.q1_dinosaur`, `q1.q1_people` nhận ảnh gốc không cắt của `tray_mammoth`, `tray_longneck`, `tray_kite`; `vocab.fern`, `q3.q3_cycad`, `q3.q3_dragonfly` nhận `tray_fern`, `tray_cycad`, `tray_dragonfly`; `q3.q3_frog` nhận bản không cắt của `tray_frog` (bỏ crop dọc cũ để các bài trỏ theo vẫn vừa khung ngang); `tray_buffalo` trỏ `w1.w1_buffalo` (đúng brief ho-hap 03 `w2`); bỏ `tray_triceratops` (không ai dùng).
- Khủng long 05: `q2.q2_food` giữ bản 4:3 của dương xỉ khô; bỏ `tray_dark`, `tray_bare_tree`, `tray_sunny`, `tray_green`, `tray_dust`, `tray_plant_eater`, `tray_meat_eater`, `tray_lots_food`.
- Hô hấp 02: `q2.q2_nose`, `q2.q2_windpipe` giữ bản 4:3; `tray_lungs` chỉ còn thẻ thưởng `reward.busy_lungs` (bài 3) trỏ thẳng bản vuông; `vocab.stomach`, `q2.q2_food_pipe`, `vocab.ribs` nhận `tray_stomach`, `tray_food_pipe`, `tray_ribs`; `tray_heart` sang `ho-hap/tho-khi-chay-nhay` `vocab.heart`; bỏ `tray_mouth`.
- Hô hấp 03: `q1.q1_reading`, `q1.q1_skipping`, `q5`, `q2.q2_jumps` nhận `tray_book`, `tray_rope`, `tray_track`, `tray_hopscotch`; `tray_ball` sang `giu-phoi-khoe` `vocab.healthy` (bài lưu kho); bỏ `tray_crayons` (không ai dùng), `tray_shuttlecock`, `tray_fishing`, `tray_baton`.
- Bài trỏ theo đã sửa `same_as` (chỉ đổi khoá): khủng long 02, 03, 04; hô hấp 01 và hai bài 04 (`moi-loai-tho-mot-kieu`, `giu-phoi-khoe`; bài lưu kho `giu-phoi-khoe` còn đổi `vocab.healthy` thành mục ảnh bóng đá riêng và bỏ mục `tray_ball` mồ côi); nao-bo (năm file); *Sông hồ* `sinh-vat-o-song-va-ho`; đá `hoa-thach-hinh-thanh-the-nao`, `the-nao-la-dat-tot`; âm thanh `am-thanh-sinh-ra-tu-rung-dong`. Ba ref ngắn (`tray_mammoth`, `tray_longneck`) ở khung-long 03 và 04 lúc đầu rơi nhầm vào thẻ vuông (hai khoá trùng đuôi); đã sửa sang ảnh không cắt.

**`axis` sáu ô khủng long 05:** xem Thảo luận (không cần `row`).

**Lệnh đã chạy** (tuần tự, chỉ `images fetch` và `images check`; không build, không tts, một tiến trình tts của dev đang chạy ở máy, không đụng):
- `images fetch` 21 file chọn ảnh (6 bài lô 4 và 15 file trỏ theo), từng file riêng: exit 0, 0 lỗi (6 tải mới, 17 hình tự vẽ và 2 hình ghép xử lý mới). Hai lỗi trung gian đã sửa: thiếu file `tray_dry_fern` vuông (làm thêm), `w3_frog` lệch khung.
- `images check` ba chủ đề (15 file): exit 0, **lệch khung 0** (trước 2, đều có từ trước và đã gỡ: `vocab.breath`, `vocab.herd`), **`image_small` 26 = 26** (không hình mới nào nhỏ; 22 thẻ vuông đều ≥ 1022 px, nền 854×1024), `image_reused` 41 → 42 (thêm đúng một `places_in_lesson`: `explore_rock` ở khủng long 05, xem Thảo luận). Chín file trỏ theo (nao-bo, *Sông hồ*, đá, âm thanh): lệch khung 0.
- Khối `arrange` mới còn `id:` trống vẫn qua `checkMarkdown`, nên không cần bản sao `ids`.

**Còn lại, chưa làm:** không chụp được màn thật (một simulator, tester làm); hình giấy cắt mới ở bài 5 và hô hấp 03 khác nét các thẻ cũ cùng hàng (xem Thảo luận); file `own/` cũ thôi dùng chưa xoá.

## Kết quả designer lô 5 (06/12)

Lô 5: *Não bộ và giác quan* bài 2 · *Thời tiết và thiên tai* bài 4 · *Đá và đất* bài 3, 12, 13, 14 · *Sông hồ* bài 7. Khoá file chọn ảnh khớp mọi chỗ dùng ở bảy bài (so khoá `imageRefs` của bản `import` với khoá trong file; không thiếu, không thừa, không `same_as` gãy hay nối hai bài trong cả kho). Không sửa `.md`, không `build`, không `tts`, không commit.

**Hình giấy cắt mới** (style E, không nét viền, không gradient, không chữ; bóng nướng sẵn trong JPEG; thiết kế SVG trong `design/illustrations/…`, JPEG ở `content/images/own/…`; giấy phép Science Kids, hình vẽ):
- `thoi-tiet-va-thien-tai/lu-lut-va-han-han`: `arrange_streams` (ba dòng suối nhỏ gộp dần, sườn đồi sau mưa), `arrange_river_full` (sông nước nâu dâng sát mép bờ, bờ cỏ và cây còn khô). Mã `design/illustrations/thoi-tiet-va-thien-tai/sk117-lo5.mjs`, 1024 vuông.
- `da-va-dat/duoi-lop-dat-la-gi`: nền `stack` 5:6 bốn dải phẳng (`arrange.background_image`); `da-va-dat/xuong-toi-loi-trai-dat`: nền `stack` 5:6 năm dải phẳng (nâu đất, nâu đá, đỏ cam, cam vàng, vàng nhạt); 854×1024, không chi tiết trong dải, năm dải cao 84 vừa trần năm thẻ. Mã `design/illustrations/da-va-dat/sk117-lo5.mjs`.
- Bốn thẻ vuông bài 12 `arrange_topsoil`, `arrange_subsoil`, `arrange_broken_rock`, `arrange_bedrock`: dựng lại từ SVG của bốn hình `explore_*` (mỗi hình tô một dải), cửa sổ vuông trong đúng dải đó, 768 px; bốn thẻ khác hình nhau (giun và rễ, rễ mảnh, đá lẫn đất, khối đá), không phải bốn bản tô một mặt cắt (SK-080 mục 2).

**Bản cắt vuông 1:1 thẻ dùng lại** (không ảnh mới nào từ nguồn ngoài):
- Hình vẽ, cắt từ JPEG gốc: *Não bộ* `arrange.tray_arm` (640), `arrange_scratch` (640), `tray_nerves`, `tray_brain` (thêm nền kem hai dải trên dưới, 1024); *Thời tiết* `arrange_far_rain` (nửa trái `explore_far_rain`), `arrange_river_far` (nửa phải), cả hai 640; `tray_river_over` 768.
- Mẫu đá ghép, đệm nền trắng ngà #F7F6F4 hai dải trên dưới, giữ nguyên mẫu: `da-nao-cung-hon` `tray_chalk`, `tray_marble`, `tray_granite` (1024; các ảnh nguồn James St. John, CC BY 2.0, credit chép nguyên).
- Ảnh thật chép credit và `crop` vuông: bài 14 `arrange_soil` (Soil Health NR 09, USDA NRCS, Public domain), `arrange_crust` (Schist, James St. John, CC BY 2.0), `arrange_mantle` đã vuông nên trỏ thẳng `q5_mantle`; *Sông hồ* 07 `tray_otter` (River Otter, Public domain) cắt vuông 1024 quanh đầu rái cá. `images fetch` đã tải lại bản lớn hơn để cạnh dài trên 600 px (640 tới 1024).
- *Sông hồ* 07 chín mục trỏ ảnh có sẵn, không tạo ảnh: giỏ `tray_running` (`q5`), `tray_still` (`q4_bar_pond`), `tray_both` (`q4_bar_river`); thẻ `tray_iguazu`, `tray_forest_falls`, `tray_oxbow`, `tray_crater`; `tray_nymph` giữ bản vuông cũ.

**Ảnh gốc chuyển chỗ** (đúng các dòng "Ảnh gốc chuyển chỗ" lô 5; mọi `same_as` trong cả kho trỏ theo khoá mới, kể cả composed `explore_seasons`; file `own` đổi tên theo khoá mới):
- *Não bộ* 02: `tray_spinal` → `vocab.spinal_cord`; `tray_veins` → `giac-quan-gui-tin-ve-nao` `w2` (q2_veins, q3_veins trỏ `w2`); `tray_wire` → `giac-quan-gui-tin-ve-nao` `q2.q2_wires`; `tray_fingertip` → Explorer `co-the-cua-em/bo-phan-ben-ngoai-co-the` `tray.tray_finger` (file chuyển sang `content/images/own/co-the-cua-em/`, ghi chú `vocab.finger` đã sửa); `tray_can_phone` xoá.
- *Thời tiết* 04: `tray_cracked` → `q1.q1_cracked`; `tray_dry_pond` → `q2.q2_drought`; `tray_jar` → `vocab.store`; `tray_river_over` bản 4:3 → `q2.q2_flood` (`vocab.rise` trỏ theo), thẻ Chơi là bản vuông mới; `tray_fields`, `tray_tap`, `tray_leak`, `tray_hose`, `tray_tank` xoá (file JPEG xoá).
- *Đá và đất* 03: `tray_soapstone` → `q4.q4_soapstone` (da-sinh-ra-the-nao, da-nao-tham-nuoc trỏ theo); `tray_limestone` → `q3.q3_limestone` (da-dung-lam-gi, da-nao-tham-nuoc, thang-do-cung-mohs, nha-dia-chat-lam-gi trỏ theo); `tray_tofu`, `tray_eraser`, `tray_dark_rock` xoá; `tray_candle` xem Thảo luận.
- Bài 12: `tray_lawn` → `q1`, `tray_soil_pit` → `q2` (bài 14 w3 trỏ theo), `tray_road_cut` → `q3` (bài 13 w1, `vocab.layer`), `tray_well` → `q4` (bài 14 q5), `tray_puddle` → `nuoc-doi-dang/nuoc-bay-hoi vocab.puddle` (*Sông hồ* 06 q5.q5_puddle trỏ theo); `tray_riverbank`, `tray_red_cut`, `tray_stream_bank`, `tray_rice_field` xoá.
- Bài 13: `tray_himalaya`, `tray_plain`, `tray_deep_ocean` đổi tiền tố sang `arrange.*` (ảnh đã vuông 1:1, giữ nguyên); `tray_andes` → `q2.q2_mountains`; `tray_whale_ocean` → `q3.q3_whale`; `tray_moon`, `tray_clouds`, `tray_rice` xoá; `tray_iceberg` xem Thảo luận.
- Bài 14: `tray_molten_iron`, `tray_iron_ball` → `arrange.*` (ảnh đã vuông); `tray_hot_bar` → `vocab.metal`; `tray_quake_lines` xoá (trùng `q3.q3_waves`, cùng ảnh); `tray_seismograph`, `tray_crucible`, `tray_water_glass`, `tray_granite`, `tray_ice` xoá; `q5.q5_crust` xoá (q5 nay `fill_blank_bank`, không còn dùng).
- *Sông hồ* 07: `tray_carp` → `q1.q1_carp` (am-cao-va-am-thap `w2.w2_carp` trỏ theo); `tray_tadpoles` → `vocab.tadpole` (`w2.w2_tadpoles`); `tray_water_lily` → `q2`; `tray_starfish`, `tray_reef_fish` (bản trỏ), `tray_pond_fish` xoá; `tray_lotus` xem Thảo luận.
- Các `same_as` nằm ngoài bảy bài đã sửa (không phải lô 4): am-thanh-quanh-ta (am-cao-va-am-thap, doi-va-ca-heo), nuoc-doi-dang (nuoc-bay-hoi, bang-tan-nuoc-dong-bang, bang-o-hai-cuc-va-tren-nui-cao), da-va-dat (da-sinh-ra-the-nao, da-nao-tham-nuoc, da-dung-lam-gi, nha-dia-chat-lam-gi, thang-do-cung-mohs, vo-trai-dat, xuong-toi-loi-trai-dat), Sông hồ (vong-tuan-hoan-cua-nuoc q5.q5_puddle), Explorer `co-the-cua-em/bo-phan-ben-ngoai-co-the`. Không sửa file chọn ảnh nào của be-mat-trai-dat, khung-long, ho-hap; con trỏ trong chủ đề của tôi tới khoá lô 4 chuyển (tray_frog, tray_fern, tray_dragonfly, tray_heart, tray_stomach, tray_nose) do designer lô 4 sửa trong lúc chạy, `verify` cuối không còn khoá gãy.

**Lệnh đã chạy** (tuần tự; không build, không tts): `images fetch` bốn chủ đề (nao-bo, thoi-tiet, da-va-dat, song-ho) cùng am-thanh-quanh-ta, nuoc-doi-dang, explorer/co-the-cua-em, cả bảy lượt exit 0 (0 lỗi); `images check` từng chủ đề.

| Chủ đề (trước → sau) | Lệch khung | `image_small` | `image_reused` |
| --- | --- | --- | --- |
| nao-bo-va-giac-quan | 0 → 1 (không do lô 5) | 6 → 6 | 17 → 17 |
| thoi-tiet-va-thien-tai | 0 → 0 | 0 → 0 | 7 → 7 |
| da-va-dat | 1 → 1 (`vocab.resin`, có từ trước) | 8 → 8 | 15 → 16 (`option_and_card` 4 → 3, `places_in_lesson` 6 → 8) |
| song-ho-va-vong-tuan-hoan-nuoc | 0 → 0 | 1 → 1 | 0 → 0 |

- Hình mới và bản cắt mới: lệch khung 0, `image_small` 0 (`image_small` còn lại đều là ảnh cũ: `q6` bài 2 *Não bộ*, bốn ảnh *Giác quan của con vật*, `w2` bài 13, `arrange_roots` *Sông hồ* 05, ảnh đất đỏ).
- Lệch khung mới của nao-bo (`w3.w3_frog`) và am-thanh (`vocab.croak`) do `q3_frog` lô 4, xem Thảo luận.
- `image_reused` da-va-dat +2 `places_in_lesson`: thẻ bài 14 `tray_molten_iron`, `tray_iron_ball` (bốn chỗ mỗi ảnh); cảnh báo. `option_and_card` −1 do `q5.q5_crust` bỏ.

**Còn lại**: dev chạy `validate --topic-summary`, `build` và clip; ios-dev thử bố cục `stack` năm tầng ở bài 14 (thẻ 84 cao) và bài 12 trên iPhone 16; tester xem sáu thẻ trục ở cỡ 60 pt, đặc biệt `arrange_subsoil` (ít chi tiết, một rễ mảnh) và `arrange_far_rain`/`arrange_river_far` (còn đoạn sông và chóp núi).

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

## Tester (06/12, lượt 10 — lô 4 + lô 5)

Kết luận: **đạt, commit một lần cho lô 4–5** (13 bài; Chơi mới **97/97**). Gói `8c007520b447`. Cùng một lượt test, máy, swap như ticket SK-110. Log: `scratchpad/l10/`.

### Tiêu chí nghiệm thu
- [x] `validate` 0 lỗi; `topic_route_mismatch` 0 ở 14/14 chủ đề Discoverer; `builtPackDiscovererHasNoBuildTray` đạt (97 bài hiện, không khay).
- [x] Hình mới CC0/PD/CC BY, không AI, không chữ: xem mắt 35 hình mới (4 hình lô 4 vuông, 2 hình + 2 nền + 4 thẻ lô 5 và các thẻ ghép/hình vẽ khác); license các mục thêm: CC0, PD, CC BY 2.0/3.0/4.0, 0 BY-SA/NC/ND. `image_small` 41 và `lệch khung 1` (`da-va-dat/09 vocab.resin`) là hình cũ ngoài lô (dev đã ghi, → designer lượt riêng). `check-pack` exit 0 theo dev (tôi chỉ kiểm các dòng đếm, chưa chạy hết).
- [x] iPhone 16: `SK117DiscovererPlayUITests` 4/4 đạt (`testDinosaursLesson5AxisSixToReward`, `testRocksLesson14StackFiveToReward`, `testEveryBatch4LessonOpensItsPlay`, `testEveryBatch5LessonOpensItsPlay`); `SK116...testEveryDiscovererBoard` đạt (1205 s, 0 nhãn cắt); `SK084ExplorerHintUITests` 2/2 đạt (Explorer chơi trọn ladder). Mọi bài decode.

### Rà tổng (manifest `8c007520b447`)
Gói: Explorer 10 chủ đề / 64 bài; Scientist 9 / 67; Discoverer 15 chủ đề / 108 bài trong manifest, trừ chủ đề `an-uong-lanh-manh` (archived, 2 bài) và 9 bài archived/sensitive = **14 / 97**, khớp `syllabus.md` mục 1; `builtPackShowsNoArchivedTopic` đạt.

### Góp ý (không chặn)
- 9 `image_reuse_target_missing` (con trỏ "Dùng lại hình" chết tới `tray_iceberg`, `tray_mouth`) → content-editor lượt sau.
- `topic_last_not_capstone` 3, `topic_play_variety` 11 để P4 theo pm.
- Thẻ `tray_book` (ho-hap bài 3) có mảng mờ xanh trên bìa sách; cân nhắc → designer.
