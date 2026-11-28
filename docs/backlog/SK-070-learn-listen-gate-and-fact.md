# SK-070 · Màn Học: nghe hết mới sang trang; thêm câu "Bé có biết?" cho Explorer

Trạng thái: **review (27/11: lô 4 done, cả 5 lô xong, 64/64 bài Explorer có `fact`; còn việc của Duy: 4 tiêu chí máy thật, nghe clip VI, commit lô 3–4; xem "Nghiệm thu PM lô 4" cuối ticket)** · Lịch sử: **lô 0 done 25/11** (đã commit trong `935e278`; chờ Duy xem trên máy) · **lô 1 done 25/11** (commit 26/11; chờ Duy nghe clip VI) · **lô 2 done 26/11** (commit `8363323`; chờ Duy nghe clip VI) · **lô 3 done 26/11 (chờ Duy commit / nghe clip VI)**; lô 4 kế tiếp (#9, #10), xem "Nghiệm thu PM lô 3" mục 6 và "Bổ sung brief lô 4 (PM 27/11)" cuối ticket · 27/11: `fact` Discoverer Duy đồng ý, làm ở [SK-076](SK-076-discoverer-learn-fact.md); lô 4 kèm dọn 28 chỗ "Dùng lại hình" ([SK-074](SK-074-update-old-lessons-to-template.md) đợt 1) · Ngày: 2026-11-25 · Phụ trách: ios-dev (chặn nút →, hiện và đọc `fact`), dev (schema, `content-cli`), designer (mẫu màn), content-editor (viết `fact`); phiên chính đóng gói, chạy thử · Tester: tester
Nguồn: Duy 25/11 (ảnh màn Học Explorer trên iPhone thật: *Bắc Cực* `content/explorer/noi-song-tren-trai-dat/01-bac-cuc.md`, trang 4/5 "Hải mã"); code `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerLearnStep.swift`, `LessonSpeech.swift` (`explorerGroupUtterance`, `autoplayUtterance`), `AudioKit/SpeechPlayer.swift`; SK-043 (Học sách tranh), SK-042 (chế độ "Cả hai" 13/11), SK-016 (không tự đọc khi bật VoiceOver); technical-plan.md B4.1, B4.2; `content/rules.json` (`explorer.authoring.max_words_en` = 8); `content/TEMPLATE.md` (block `explore_groups`); canvas `design/play-ui/options/lesson-less-text/Explorer-A.html`, `Discoverer-A2.html`

Duy nói nguyên văn (25/11): "phần learning này không cho next, phải cho nghe hết ở mỗi slide mới được bấm next. content phần này thêm hook hay là fact gì đó phù hợp lứa tuổi."

## Mục tiêu

Bé ở màn Học nghe trọn lời của mỗi trang rồi mới sang trang sau, và mỗi trang Explorer có thêm một câu "Bé có biết?" gây tò mò, đúng khoa học, để bé nhớ con vật hay hiện tượng lâu hơn.

## Hiện trạng (phiên chính đọc code 25/11)

- `ExplorerLearnStep` vẽ màn Học cho cả Explorer (`groupPage`) và Discoverer (`discovererGroupPage`). Mở trang thì `speech?.autoplay(session.explorerGroupUtterance(group))` đọc tên nhóm, câu chính, rồi 3 `examples` (không in ra).
- Nút → (`ExplorerNextButton`) và vuốt trái/phải luôn bấm được. Trang cuối "Từ mới" (`word_list`) không tự đọc.
- `SpeechPlayer.autoplay` bỏ qua khi VoiceOver bật. Ở chế độ "Cả hai", `firstLanguageOnly = "en"`: tự đọc và nút loa lớn chỉ phát EN, VI ở nút nhỏ riêng (SK-042, Duy 13/11). Clip không tải được thì bỏ qua lặng lẽ. Category `ambient`: công tắc im lặng làm clip câm nhưng clip vẫn chạy hết.
- Explorer: 10 chủ đề, 64 bài chơi được, khoảng 260 nhóm `#### group` ở Học. Discoverer: 67 bài.

## Phạm vi

### A. Chặn nút → cho tới khi nghe xong (ios-dev)

1. **Áp cho trang nhóm (`explore_groups`) của Học cả Explorer lẫn Discoverer.** Một cờ theo nhóm tuổi đặt ở một chỗ trong code: Explorer bật, Discoverer bật, Scientist tắt (Scientist không tự đọc, B4.1). Chuyển cờ vào `rules` để sau.
2. **"Nghe xong"** = một lượt phát của chính trang đó chạy tới hết: lượt tự đọc khi mở trang, lượt bé bấm loa lớn, hoặc lượt bé bấm nút loa nhỏ thứ tiếng thứ hai. Lượt bị cắt ngang (bé bấm loa phát lại) không tính; lượt mới phát hết thì tính.
3. **Chế độ "Cả hai":** chỉ chờ giọng đầu, tức đúng phần `autoplay` đang phát (EN). Không chờ VI, vì VI không tự phát (SK-042).
4. **Trang đã nghe xong thì không chặn nữa** trong lượt chơi bài đó (lưu trong `LessonSession`, không lưu xuống máy). Rời bài rồi vào lại thì chặn lại từ đầu.
5. **Vuốt sang trang sau bị chặn như nút.** Nút ← và vuốt về trang trước luôn được.
6. **Lúc bị chặn:** nút → vẫn hiện, mờ đi theo token trạng thái tắt, có dấu hiệu "đang nghe" (theo mẫu designer, mục D). Bé chạm vào nút đang khoá: không chuyển trang, không phát lại lời, không tiếng báo lỗi; nút lắc nhẹ một lần (Giảm chuyển động: không lắc). Không ẩn nút.
7. **Lối thoát, nghiêng về mở khoá.** Chặn là để nhắc bé nghe, không phải khoá cứng. Mở khoá ngay khi:
   - VoiceOver bật (autoplay bị bỏ qua, `stats.autoplaySkipped`);
   - không có `speechPlayer` (preview, test không audio) hoặc utterance rỗng;
   - lượt phát kết thúc dù clip có tiếng hay không (clip thiếu, tải lỗi đều được `SpeechPlayer` bỏ qua rồi báo xong);
   - lượt phát bị dừng không do bé chạm trên trang đó: app xuống nền, cuộc gọi, ngắt audio session.
   Thêm **mốc an toàn**: tính từ lúc mở trang, mở khoá sau *thời lượng ước tính + 3 s*, trần 25 s. Thời lượng ước tính lấy tổng thời lượng clip nếu đã biết, nếu chưa thì 0,5 s mỗi từ + 1 s mỗi clip. Công tắc im lặng không cần xử lý riêng vì clip câm vẫn chạy hết. ios-dev ghi số thật đã dùng vào ticket.
8. **Trang cuối:**
   - Trang "Từ mới" (`word_list`) không tự đọc nên **không chặn**. Nút sang Chơi giữ luật cũ (`learnComplete`, `all_seen`).
   - Bài không có `word_list` có trang cuối là trang nhóm: nút sang Chơi bị chặn như mọi trang nhóm.
9. **Cách cho UI test:** launch argument `-SKLearnGateOff YES`, chỉ có tác dụng ở bản Debug, đặt theo kiểu `-SKSyncOff`. Thêm cờ này vào các UI test chạy nhanh qua Học mà không kiểm chặn (`SK047FlowUITests`, `LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `testSK062RunThrough` và các test khác ios-dev tìm được bằng grep). Thêm ít nhất một UI test chạy **không** có cờ, kiểm rằng nút bị khoá lúc mở trang và mở khoá sau khi nghe xong.
10. **Unit test cho máy trạng thái chặn**, dùng `ClipBackend` giả. Mỗi trường hợp ở mục 2, 3, 4, 7 phải có ít nhất một test.

### B. Câu "Bé có biết?" cho Explorer (content-editor; schema ở mục C)

1. **Trường mới `fact.en` / `fact.vi`** ở mỗi `#### group` của block `explore_groups`, không bắt buộc. Tên `fact` giống `fact.*` của thẻ thưởng. Hai trường nằm ở hai chỗ khác nhau (`groups[].fact`, `reward.collectible.fact`) nên không lẫn.
2. **Luật viết** (content-editor đưa vào `content/TEMPLATE.md`, gồm cả bảng trường dòng `explore_groups`):
   - Một câu. EN tối đa `max_words_en` của nhóm tuổi (Explorer 8 từ), thì hiện tại, từ quen (Starters/Movers cộng từ của chính bài). VI viết tự nhiên, không cần dịch sát.
   - Gây tò mò: một điều bất ngờ, hoặc một việc con vật làm được, gắn với hình trên trang. Số đo thì so với thứ bé quen (một chiếc ô tô, bàn tay em, quả chuối). Không đơn vị lạ (tấn, km). Tối đa một con số và số đó ≤ 10.
   - Đúng khoa học. Mỗi câu có một dòng `> [CẦN KIỂM]` kèm link nguồn mở (NOAA, USFWS, NASA, USGS, Smithsonian, Britannica…).
   - Không lặp lại `sentence`, `examples`, ý chính hay `fact` của thẻ thưởng (để không làm mất bất ngờ của thẻ). Không thêm khái niệm mới phải giải thích.
   - An toàn và phù hợp tuổi: không bạo lực, máu, cảnh săn mồi chi tiết, cái chết. Không so con vật với người theo kiểu gây sợ ("to hơn bố em", "ăn được người"). Không kể thảm hoạ hay biến đổi khí hậu theo kiểu gây lo. Theo G1–G5 (ví dụ chung của thế giới, không xoay quanh Việt Nam; không bài an toàn, nghề, dụng cụ).
   - Không cần ảnh mới. Câu nói điều nhìn thấy được thì không được trái với ảnh đang có.
   - Ví dụ (phải kiểm): ô *Hải mã*: "Walruses use their tusks to climb onto ice." · "Hải mã dùng ngà để kéo mình leo lên băng." `[CẦN KIỂM]` NOAA Fisheries, trang về hải mã.
3. **Explorer đọc gì:** nhóm có `fact` thì app đọc tên nhóm, câu chính, rồi `fact`. `examples` **không đọc nữa** nhưng vẫn giữ trong dữ liệu. Nhóm chưa có `fact` (các lô chưa làm) đọc như cũ: tên, câu chính, `examples`. Discoverer không đổi.
4. **Hệ quả content-editor phải xử lý:** có quiz, khởi động, gợi ý hay kệ Chơi dựa vào ý chỉ có trong `examples`. Ví dụ *Bắc Cực* q6 dựa vào ví dụ 3 ô "Polar bear" ("no penguins live here"). Ở mỗi bài, content-editor rà các dòng `>` và câu hỏi. Ý nào bé cần mà chỉ nằm trong `examples` thì chuyển vào `fact`, vào câu chính, hoặc ghi rõ ý đó đã có ở Chơi (món bẫy, lời nhắn). Kết quả ghi thành bảng trong ticket (bài, ô, ý, cách xử lý).
5. **Hiển thị:** `fact` được in ra và đọc lên. Nhãn "Bé có biết?" · "Did you know?" là chữ giao diện (`Localizable`), không đọc thành tiếng. Chữ in theo chế độ ngôn ngữ giống câu chính (`showsSecondLanguage`). Vị trí và hình theo mẫu designer, mục D.
6. **Thời lượng:** với nhóm có `fact`, giọng đầu của mỗi trang (EN ở "Cả hai" và "English", VI ở "Tiếng Việt") nên ≤ 12 s. Trang dài hơn thì content-editor rút câu.
7. **Lô** (theo thứ tự danh mục Explorer). Mỗi lô đi trọn đường: soạn, `validate`, TTS, build, tester rà, PM nghiệm thu.

   | Lô | Chủ đề | Số bài |
   | --- | --- | --- |
   | 0 · mẫu | #4 *Những nơi sống trên Trái Đất* (`noi-song-tren-trai-dat`, có bài Bắc Cực) | 8 |
   | 1 | #1 *Gọi tên và nhóm động vật*, #2 *Sinh vật sống ở đâu?* | 15 |
   | 2 | #3 *Chuỗi thức ăn*, #5 *Thời tiết và các mùa*, #6 *Cơ thể của em* | 16 |
   | 3 | #7 *Cây quanh em*, #8 *Lớn lên* | 13 |
   | 4 | #9 *Núi, sông và biển*, #10 *Bầu trời ngày và đêm* | 12 |

   Tổng 64 bài. Lô 1 bắt đầu khi PM nghiệm thu lô 0 và phiên chính đã chạy thử lô 0 trên iPhone 16. Duy xem lô 0 song song, không chặn (chế độ auto). Góp ý của Duy áp cho các lô sau và sửa ngược lô đã làm.

### C. Pipeline (dev)

1. `packages/content-schema`: `fact` (cặp `en`/`vi`, cả hai bắt buộc khi có trường) là trường tuỳ chọn của group trong `explore_groups`, có trong JSON Schema và zod. Thêm fixture valid (có `fact`) và invalid (thiếu `vi`, khoá lạ).
2. `content-cli`:
   - `import` đọc `fact.en` / `fact.vi` từ markdown.
   - `validate` báo lỗi theo dòng khi: thiếu một thứ tiếng; EN vượt `max_words_en` (đếm từ theo đúng cách đếm của `sentence`); `fact` trùng `sentence`.
   - `validate` cảnh báo, không chặn, khi `fact` trùng `fact` của thẻ thưởng trong bài, hoặc khi có `fact` ở bài không phải Explorer.
3. `tts`: `fact` nằm trong danh sách chuỗi đọc (`spoken`) nên sinh được clip EN (Kokoro) và VI (VieNeu), cân âm lượng như các clip khác.
4. `build` đưa `fact` cùng `audio` vào gói. `check-pack` kiểm clip của `fact` có đủ.
5. Gói cũ không có `fact` vẫn hợp lệ. Thứ tự phát hành không đổi.

### C'. App đọc `fact` (ios-dev)

1. `ExploreGroup` (ContentModel) có `fact: Localized?`. Gói không có `fact` vẫn decode được. Bộ decode không báo lỗi khi gặp khoá lạ, để app cũ đọc được gói mới.
2. `explorerGroupUtterance` theo mục B3. `spokenShown(.learn)` thêm `fact` để tải trước clip.
3. Vẽ `fact` trên `groupPage` theo mẫu designer. Discoverer chưa vẽ `fact` trong ticket này.

### D. Mẫu màn (designer)

1. Canvas `design/play-ui/options/lesson-less-text/Explorer-A.html`: khung "Học · trang có Bé có biết?" (iPhone 16 390×844 theo lề thật như SK-059: còn 719 pt cho nội dung; iPad). Dựng bằng chữ thật, dài nhất của lô 0, ở chế độ "Cả hai" và "Tiếng Việt", ảnh cao tối đa. Ảnh được co nhưng không dưới `PictureBookMetrics.pagePictureMin`. Có bản Dynamic Type lớn.
2. Trạng thái nút → đang khoá và dấu hiệu "đang nghe", cho Explorer-A và `Discoverer-A2.html`. Bản Giảm chuyển động. Bé chạm nút đang khoá thì có phản hồi gì (mục A6).
3. Spec số đo và token ngay dưới khung. Không nét viền; màu, chữ từ token. Có thể đưa 2 phương án vị trí: bong bóng thứ hai dưới bong bóng câu chính, hoặc thẻ giấy nhỏ dưới ảnh. PM chọn theo khuyến nghị designer (chế độ auto). Publish canvas chờ Duy chốt.

### E. Phiên chính

1. `validate` → `tts` EN, VI → `build` → `check-pack` → nhúng gói vào app, cho từng lô.
2. Chạy test và chạy thử theo luật ở mục G.
3. Lô 0: cài bản Release lên iPhone của Duy để Duy xem trên máy thật, như các lần trước.

### F. Tester

1. Rà chữ từng lô: đúng khoa học (mở nguồn kiểm), số từ, luật B2, G1–G5, bảng hệ quả B4.
2. Nghe thử clip `fact` và đánh dấu clip VI nghi đọc sai.
3. Rà diff của ios-dev, dev. Kiểm các trường hợp chặn trên simulator theo tiêu chí.

### G. Luật chạy test (như SK-068 mục H)

- Chỉ một máy: simulator **iPhone 16** (`3E0435D8…`). Không iPhone 16 Pro, không mở máy khác, không chạy lặp.
- Mọi `xcodebuild test` có **hẹn giờ tự dừng**: unit 40 phút, một UI test 20 phút.
- Treo, hoặc báo "Invalid device state" hay "server died": dừng, khởi động lại đúng máy đó, chạy lại **một** lần, ghi vào ticket. Không để lượt test đứng qua đêm.
- Chạy thử trên máy: một lần, đúng máy trên.

## Ngoài phạm vi

- Chặn ở Khởi động, Chơi, Quiz, Tổng kết, Thưởng.
- Công tắc phụ huynh tắt chặn (câu hỏi mở 2).
- `fact` cho Discoverer và Scientist (câu hỏi mở 1). Đổi cách đọc `examples` của Discoverer. *(27/11: Duy đồng ý `fact` cho Discoverer; làm ở [SK-076](SK-076-discoverer-learn-fact.md), không mở lại ticket này. Scientist vẫn chưa.)*
- Ảnh mới cho `fact`. Hình cho `examples`.
- Lưu "trang đã nghe" xuống máy hay lên server.
- Bài Explorer chưa soạn hoặc archived.

## Tiêu chí nghiệm thu

**Chặn → (ios-dev)**
- [x] Mở *Bắc Cực* (bản có gói mới), Học trang 1: nút → mờ và có dấu hiệu "đang nghe"; chạm → và vuốt trái đều không sang trang 2; chạy hết lời thì nút sáng, chạm sang được trang 2.
- [x] Ở trang 2 (chưa nghe xong), chạm ← về trang 1: được. Từ trang 1, chạm → sang trang 2 ngay, không chờ, vì trang 1 đã nghe.
- [x] Giữa lúc đang đọc, chạm loa lớn: lời phát lại từ đầu, nút vẫn khoá tới khi lượt mới phát hết. *(unit `replayRestartsTheWait`)*
- [x] Chế độ "Cả hai": nút mở sau khi phần EN phát xong, không chờ VI. Chế độ "Tiếng Việt": mở sau khi phần VI phát xong. *(Cả hai trên iPhone 16; Tiếng Việt bằng unit `vietnameseWaitsForVietnamese`)*
- [ ] Bật VoiceOver (máy thật, hoặc launch argument ép VoiceOver ở bản Debug): mở trang, nút → bấm được ngay. *(unit `voiceOverOpensAtOnce` đúng; chưa thử trên máy, chưa có launch argument ép VoiceOver: Duy kiểm máy thật)*
- [x] Gói có clip của trang bị xoá hoặc hỏng (fixture test): nút mở khi lượt phát kết thúc, không kẹt. Mốc an toàn có unit test: lượt phát treo thì nút mở sau đúng mốc đã ghi, không quá 25 s.
- [x] Đang đọc thì đưa app xuống nền rồi mở lại: nút → bấm được. *(code và unit `stoppedFromOutsideOpens` đúng; lượt chạy thử lô 1 trên iPhone 16 đạt, ảnh `03-after-background.png`; PM 25/11)*
- [x] Discoverer (ví dụ #10 bài 6): trang nhóm bị chặn theo cùng luật. Trang "Từ mới" không chặn. Nút sang Chơi ở trang "Từ mới" theo luật cũ. *(UI test Discoverer `testLearnWaitsForTheVoice`; unit `wordsPageIsNotHeld`)*
- [x] Bài không có `word_list` (fixture): nút sang Chơi ở trang nhóm cuối bị chặn tới khi nghe xong. *(unit `lastGroupPageWithoutWordsIsHeld`)*
- [ ] Giảm chuyển động bật: chạm nút đang khoá không lắc, không có chuyển động. *(code `HeldShake(reduced:)` đúng; lượt chạy thử lô 1 chưa kiểm vì ảnh tĩnh không thấy lắc. PM 25/11: chuyển Duy kiểm trên máy thật, cùng lượt bật Giảm chuyển động của SK-072)*
- [x] Unit test máy trạng thái chặn phủ mọi trường hợp ở A2, A3, A4, A7, xanh.
- [x] UI test có `-SKLearnGateOff YES` ở mọi test chạy qua Học không kiểm chặn. Một UI test mới chạy không có cờ, kiểm khoá rồi mở. Cả hai xanh trên iPhone 16, chạy một lần có hẹn giờ.

**Pipeline (dev)**
- [x] `fact` trong schema (JSON Schema + zod), có fixture valid và invalid. Test content-schema và content-cli xanh, ghi số test.
- [x] `validate` trên bài có `fact` EN 9 từ báo lỗi đúng dòng. Thiếu `fact.vi` báo lỗi. `fact` trùng `sentence` báo lỗi. Trùng `fact` thẻ thưởng chỉ cảnh báo.
- [x] `tts` sinh clip EN và VI cho mọi `fact` của lô 0. `build` có `groups[].fact` kèm `audio`. `check-pack` OK. *(gói `508bbcebd470`; lượt `final070c` cho câu vượn mới phải báo `check-pack` OK)*
- [x] Gói cũ (không `fact`) và bài không `fact` vẫn `validate`, `build`, chạy trên app mới như trước (unit test decode fixture không có `fact`).

**App đọc `fact` (ios-dev)**
- [ ] Trang *Hải mã* (*Bắc Cực* trang 4) hiện câu "Bé có biết?" đúng mẫu designer, vừa màn iPhone 16 ở chế độ "Cả hai" và "Tiếng Việt" mà ảnh không dưới `pagePictureMin`. iPad đúng bố cục. *(iPhone 16 Cả hai với gói thật đạt; Tiếng Việt với gói thật đạt ở #1 bài 1 trang Con vật, cùng view, tranh lớn, lượt chạy thử lô 1; trang Hải mã ở Tiếng Việt và xxxLarge mới thấy với fixture; iPad chưa chạy: Duy)*
- [x] Nhóm có `fact`: giọng đọc tên, câu chính, `fact`; không đọc `examples`. Nhóm không có `fact` (ví dụ Explorer #1) đọc như cũ. Kiểm bằng unit test trên `explorerGroupUtterance`.

**Nội dung lô 0 (content-editor)**
- [x] 32 nhóm `explore_groups` của 8 bài `noi-song-tren-trai-dat` đều có `fact.en` / `fact.vi` và một dòng `[CẦN KIỂM]` kèm link nguồn.
- [x] `validate` 0 lỗi.
- [x] Bảng hệ quả B4 ghi trong ticket. Mỗi ý quiz cần mà trước chỉ có trong `examples` đã có chỗ khác bé nghe được. Tester xác nhận *Bắc Cực* q6.
- [x] `content/TEMPLATE.md` có trường `fact.*` trong bảng `explore_groups` và luật B2.
- [x] Tester rà lô 0: 0 lỗi chặn (sai khoa học, gây sợ, quá số từ, lặp lại).
- [x] Bảng thời lượng giọng đầu từng trang lô 0 (EN, VI) từ clip thật. Trang > 12 s đã rút câu hoặc có lý do ghi lại.

**Thiết kế (designer)**
- [x] Canvas có khung mục D1, D2 kèm spec. PM đã chọn phương án và ghi vào ticket. *(P2, Quyết định 15)*

**Chạy thử (phiên chính)**
- [x] Unit xanh trên iPhone 16, chạy một lần có hẹn giờ. UI test liên quan chạy riêng một lần có hẹn giờ. Ghi số test.
- [x] Chạy thử một lần trên iPhone 16: *Bắc Cực* từ Học tới Chơi ở chế độ "Cả hai", rồi đổi sang "Tiếng Việt" trong Cài đặt và mở lại trang 4. Kiểm từng tiêu chí chặn ở trên. Nghe `fact` trang *Hải mã*. Mở một bài Discoverer kiểm chặn. Ảnh chụp ghi vào ticket. *(lô 0: Cả hai, chặn, mẩu `fact`. Lô 1: Tiếng Việt ở #1 bài 1 thay trang Hải mã (cùng view, gói thật), Discoverer `khung-long/02`, xuống nền, 4 ảnh ở scratchpad `sk070-l1-shots/`. Nghe tiếng thật: Duy. PM 25/11)*
- [ ] Bản Release lô 0 đã cài lên iPhone của Duy. *(bản Release có lô 0 + lô 1 đã build OK sau lượt sửa tester lô 1; chờ máy của Duy)*

**Các lô 1–4**
- [x] Mỗi lô: mọi nhóm có `fact` và `[CẦN KIỂM]`; `validate` 0 lỗi; bảng hệ quả; tester 0 lỗi chặn; gói `check-pack` OK; mở một bài của lô trên iPhone 16. Ghi từng lô vào ticket. *(lô 1 đạt, PM 25/11, "Nghiệm thu PM lô 1"; lô 2 đạt, PM 26/11, "Nghiệm thu PM lô 2"; lô 3 đạt, PM 26/11, "Nghiệm thu PM lô 3"; lô 4 đạt, PM 27/11, "Nghiệm thu PM lô 4". 64/64 bài, 259 nhóm có `fact`)*

**PM**
- [x] Cập nhật `technical-plan.md` B4.2 (bảng block dòng `explore_groups`, hình dạng `data` thêm `"fact"`) và B4.1 (luật tự đọc ở Học: nghe xong mới sang trang, các lối thoát). Ghi ngày. *(PM 25/11)*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- Song song ngay: dev (C), ios-dev (A, C'; phần nhìn của nút khoá và `fact` chờ mẫu D), designer (D), content-editor (B lô 0; validate chờ C xong).
- Phiên chính đóng gói lô 0 khi C và nội dung lô 0 xong. Chạy thử khi A, C' xong. Rồi tester.
- Không chặn và không bị chặn bởi SK-069. Cùng file test UI với SK-060 (chưa commit): ios-dev sửa trên bản hiện tại.

**Quyết định đã ghi** (PM, 25/11, chế độ auto: Duy 17/11 "bật mode auto, không cần hỏi thêm"; 22/11 "làm đi, ko cần confirm thêm"; yêu cầu Duy 25/11: "phần learning này không cho next, phải cho nghe hết ở mỗi slide mới được bấm next. content phần này thêm hook hay là fact gì đó phù hợp lứa tuổi.")
1. **Chặn áp cho cả Explorer và Discoverer.** Lý do:
   - Duy nói "phần learning" chung, không riêng Explorer.
   - Hai nhóm dùng chung một view.
   - Discoverer cũng đọc `examples` mà không in ra: bé bấm qua là mất ý.
   - Discoverer là pilot, nhóm Duy chạy thử nhiều nhất.

   Rủi ro: bé 8–9 đọc nhanh hơn giọng nên phải chờ. Đã giảm rủi ro: Discoverer không thêm `fact` nên trang không dài hơn; có mốc an toàn; cờ theo nhóm tuổi tắt được ở một chỗ.
2. "Nghe xong" = một lượt phát của trang chạy hết, kể cả lượt bé bấm phát lại hay nút giọng thứ hai. Lượt bị cắt ngang không tính.
3. "Cả hai": chỉ chờ giọng đầu (EN), đúng phần app tự phát theo SK-042.
4. Trang đã nghe không chặn lại trong lượt chơi bài. Rời bài vào lại thì chặn lại.
5. Vuốt tới bị chặn như nút. Lùi luôn được.
6. Nút → không ẩn, mờ đi kèm dấu hiệu "đang nghe". Chạm nút khoá: lắc nhẹ, không tiếng, không phát lại.
7. Lối thoát nghiêng về mở: VoiceOver, không audio, clip lỗi, ngắt ngoài, mốc an toàn (ước tính + 3 s, trần 25 s).
8. Trang "Từ mới" không chặn. Trang nhóm cuối của bài không có `word_list` thì chặn.
9. Test UI: `-SKLearnGateOff YES` chỉ ở bản Debug, kèm một UI test chạy không có cờ.
10. Trường mới tên `fact` (`fact.en` / `fact.vi`), tuỳ chọn, ở mỗi group `explore_groups`. In ra và đọc lên. Nhãn "Bé có biết?" không đọc thành tiếng.
11. Explorer nhóm có `fact`: đọc tên, câu chính, `fact`; bỏ đọc `examples`, giữ trong dữ liệu. Lý do: trang đã bị chặn, đọc cả 3 ví dụ lẫn `fact` thì quá dài cho bé 5–7. `examples` lại không in ra nên chỉ là chuỗi cụm rời. Content-editor chuyển ý quiz cần sang chỗ khác (B4).
12. Luật `fact`: EN ≤ `max_words_en` (Explorer 8). Tối đa một con số và số đó ≤ 10. So với vật quen. `[CẦN KIỂM]` có link nguồn mở. Không gây sợ, không bạo lực. G1–G5.
13. Làm mẫu #4 *Những nơi sống trên Trái Đất* (lô 0), rồi 4 lô theo bảng B7. Duy xem lô 0 song song, không chặn lô 1.
14. ~~Discoverer chưa thêm `fact`. Để ticket sau nếu Duy muốn.~~ **Đổi 27/11:** Duy trả lời "có" (bản rà `docs/audit-template-2026-11-27.md` câu 5). Discoverer thêm `fact` ở mọi nhóm `explore_groups`, làm ở [SK-076](SK-076-discoverer-learn-fact.md) với luật câu riêng theo tuổi. Ticket này không đổi phạm vi.

*Thêm khi nghiệm thu lô 0 (PM 25/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 0"):*

15. **Mẩu "Bé có biết?" theo P2** (mẩu giấy dưới tranh), theo khuyến nghị designer. ios-dev đã làm theo P2. Publish canvas chờ Duy chốt.
16. **Bạn đồng hành chưa lên header** trong SK-070. ios-dev đã vừa màn mà không cần đổi (hàng lời Cả hai 112). Đổi bố cục mọi trang Học Explorer là quyết định của Duy; nếu Duy muốn thì mở ticket riêng.
17. **Thẻ hươu cao cổ đổi `fact`** sang "Its long tongue grabs leaves like a hand." (nguồn Giraffe Conservation Foundation, tester vòng 2 xác nhận khớp). Giữ `fact` ô Giraffe "taller than an elephant" vì q4 cần.
18. **Ngoại lệ luật 4** (`fact` được mang ý chính khi ý đó trước chỉ ở `examples`) cho bài 7 ô Sahara, Fennec fox: chấp nhận như content-editor ghi trong TEMPLATE.
19. **"Nên sửa" còn lại của tester vòng 2 (mục 2–6): làm ở lượt sửa đầu lô 1, không đóng gói lại lô 0 vì chúng.** Lý do: không mục nào sai khoa học, chặn bé hay đổi chữ ở màn Học lô 0. Hai mục đổi chữ đọc (mục 2, 3) sinh clip khi phiên chính đóng gói lô 1 (gói #4 đóng lại cùng lượt). Cách làm từng mục ở "Nghiệm thu PM lô 0".
20. **Lô 1 làm #2 trước, #1 sau**, vì SK-071 bước 1 sửa khay Chơi của 8 bài #1. Hai phiên không sửa cùng file một lúc. Bảng hệ quả lô 1 không dựa vào món bẫy của khay Chơi (SK-071 bỏ bẫy ở mọi bài Explorer).

*Thêm khi nghiệm thu lô 1 (PM 25/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 1"):*

21. **Giữ hai `fact` "nhạt" của lô 1** (#1 bài 6 ô Plant-eaters "Rabbits and elephants eat only plants, too.", #1 bài 3 ô Reptiles "Crocodiles are reptiles with big, tough scales."). Lý do: cả hai mang ý quiz và Khởi động cần (bảng hệ quả), đúng khoa học, đã có nguồn mở được; đổi thì tốn nguồn mới, TTS và một vòng tester mà bé không được thêm gì chắc chắn. Xem lại khi Duy góp ý lô 0–1. Từ lô 2: `fact` phải mang ý cần thì thêm một chi tiết bất ngờ, không nhắc lại câu chính.
22. **Khuôn "look, but never touch" dừng ở hai lần**: ô ếch độc (#4 bài 3) và ô nhện (#1 bài 7), hai chủ đề cách xa nhau. Giữ cả hai, vì lời dặn an toàn lặp lại là có ích. Lô 2–4 không dùng khuôn này nữa; lời dặn an toàn mới nói bằng lý do, như ô sứa và ô rết.
23. **Chữ khung app (nhãn "Did you know?", câu dẫn) theo ngôn ngữ máy, không theo chế độ học: không mở ticket, ghi câu hỏi cho Duy** (câu hỏi 7). Đây là quy ước của cả app từ SK-005, không phải lỗi của SK-070. Đổi nó là quyết định về mô hình ngôn ngữ của sản phẩm.
24. **Dọn sót nhỏ của lô 0–1 làm ở lượt sửa đầu lô 2**, không đóng gói lại riêng: dòng `>` cũ ở `noi-song-tren-trai-dat/02-nam-cuc.md:109` (vẫn ghi q4 cần ý hải cẩu bơi dưới băng); hình câu hỏi q4 bài Nam Cực có `alt` "A bamboo fence in a garden" (tester lô 1, góp ý). Hình đó app Explorer ẩn nhưng VoiceOver vẫn đọc `alt`, nên phải sửa trong SK-070, không cần ticket riêng.

*Thêm khi nghiệm thu lô 2 (PM 26/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 2"):*

25. **#5 bài 2 câu q2 đổi sang ý hoa sen nở mùa hè** (phương án c của content-editor; tester lô 2 LC1). Không trả `fact` tiếng ve, vì ý đó chỉ có một nguồn mở được. Không giữ câu ve (phương án a), vì câu DOK 1 mà bé chưa nghe ý đó ở Học.
26. **Một luật cho câu misconception DOK 2:** `fact` không nói mệnh đề sửa của câu q6 cùng bài. Bằng chứng nằm ở câu chính, tên ô hoặc ảnh ô. Áp cho `winter_means_snow` (#5/3), `touch_only_hands` (#6/4), `four_seasons_everywhere` (#5/4, đã đổi `fact` sang giọt mưa) và mọi bài lô 3–4. Lô 0 (*Bắc Cực*, *Nam Cực* có ý sửa trong `fact`) giữ nguyên, không sửa ngược; xem lại khi Duy góp ý lô 0.
27. **Tám "ví dụ bắt buộc" của *Thời tiết và các mùa*: xác nhận cả bảng NS2 của content-editor.**
   - Sunny: chuyển vào `fact`.
   - Rainy season: "In the south" chuyển vào câu chính.
   - Tet: giữ một nửa (`fact` gọi tên hoa mai; hoa đào ở câu chính bài 2); bỏ ý so hai miền ở ô này.
   - Winter: cố ý không đưa vào `fact` (Quyết định 26).
   - Cloudy, Summer ("trời tối muộn"), Back to school: chấp nhận bỏ.
   - Vè mười hai tháng: chấp nhận bỏ, giữ `fact` "The shortest month is February." (phương án a). Không câu hỏi nào hỏi tên tháng. Bỏ `fact` để đọc vè thì trang VI khoảng 14 s, quá trần 12 s.

   Các ví dụ này chỉ ghi ở `_topic.md`, không có trong `syllabus.md` (PM grep 26/11), nên PM chốt được. Nếu Duy muốn nghe lại `examples` (câu hỏi mở 3), vè và "Hà Nội không có tuyết" sẽ trở lại.
28. **5/5 `explore_tet` giữ với một tổ chức đỡ**, ghi "đỡ một phần". Đây là ngoại lệ có ghi của bài học lô 1 mục 1. Lý do:
   - Flora of China là bộ thực vật chí chuẩn, ghi đúng số cánh ("Petals 5(or 7)");
   - nguồn hai là Wikipedia, dẫn bài Tạp chí Khoa học ĐH Cần Thơ 2015;
   - câu có "usually" cho giống mai nhiều cánh.

   Người duyệt chuyên môn mở bài Cần Thơ ở dòng `[CẦN KIỂM]`. Ở lượt sửa đầu lô 3, agent web thử thêm một trang tổ chức (Kew POWO, NParks Flora & Fauna Web, Tropicos): có thì thêm vào dòng, không có thì giữ như hiện nay. Designer chọn ảnh mai đúng loài hoa năm cánh (brief đã ghi).
29. **Giữ ba câu an toàn ở #6** (6/4 Taste, 6/5 Keep safe, 6/6 Ask first). Không trái G1: G1 nói về **bài** (không làm bài an toàn, nghề, dụng cụ), còn đây là lời dặn trong bài về giác quan (tiền lệ SK-049). Câu 6/4 nói lời dặn kèm lý do, đúng khuôn Quyết định 22 (như ô sứa, ô rết). Góp ý 6 của tester (đổi sang "Your tongue cannot tell what is safe.") không làm: cần nguồn mới, TTS mới mà bé không được thêm gì chắc chắn. Từ lô 3, `fact` chỉ mang lời dặn an toàn khi `_topic.md` có lời dặn bắt buộc mà câu chính chưa mang; tối đa một câu như vậy mỗi bài.
30. **Từ EN ngoài Starters/Movers** (tester góp ý 3): không đóng gói lại lô 0–2 vì góp ý này.
   - Từ lô 3: mỗi `fact` có tối đa một từ ngoài Starters/Movers và ngoài từ của chính bài. Bảng bàn giao ghi từ đó kèm lý do.
   - Lô 0–2: rà chung một lượt sau lô 4 (kế hoạch lô 4).
   - "Reflect" ở 5/6 `explore_clothes` giữ: VI "hắt lại nhiều nắng" là hình ảnh bé quen (như gương hắt nắng).
31. **Các góp ý tester lô 2 không đổi chữ:**
   - Góp ý 4: #6/1 ô Needs ảnh con trâu, `fact` nói con ếch.
   - Góp ý 5: lặp khuôn "start with" ở #3/4.
   - Góp ý 7: ô Food from animals ảnh con ếch, `fact` nói cò ăn ếch. Ô này dạy đúng ý "con vật là thức ăn", không có cảnh săn.
   - Góp ý 9: nguồn 3/3 Start hơi yếu nhưng hai trang cùng chiều; để người chuyên môn xem.
   - Góp ý 10: VI lô 1 #2/3 "xuống hang của mình". Chữ này đổi ở lô 1 vì máy nghe "giun đất" thành "dùng đất"; "hang" là chỗ dưới đất, sát nguồn MDC ("into its burrows"), không thêm ý mới.

   Không mục nào sai khoa học hay làm bé hiểu sai. Góp ý 4, 5 thành bài học lô 3.
32. **Câu chính ô Trái tim "Your heart pumps blood around your body." giữ, không mở ticket.** Luật B2 "không máu" nhắm vào cảnh máu, vết thương. Tim bơm máu là kiến thức của bài (SK-049 soạn có chủ ý, dòng `>` dưới ô ghi "không vết thương, không bệnh tim"). Luật "`fact` không chữ máu" của brief lô 2 vẫn áp cho lô 3–4.

*Thêm trước TTS lô 3 (PM 26/11, chế độ auto; chi tiết ở "Quyết định PM trước TTS lô 3"):*

33. **`more_water_is_better` (#7/2 q6):** `fact` ô No water đổi sang bằng chứng "Pots have holes so extra water drains out.". Bổ sung Quyết định 26: `fact` được mang bằng chứng, không bao giờ mang mệnh đề sửa, khi câu chính, tên ô, ảnh ô đều không mang được.
34. **Bỏ lời dặn "hạt vào mũi, tai" (#7/1):** SK-051 chỉ buộc "không rủ".
35. **Bỏ lời dặn "hoa giấy có gai" (#7/7):** giữ `fact` "không hái".
36. **#8/1 ô Have young lệch Quyết định 21:** chấp nhận.
37. **Lời dặn an toàn trong `fact` lô 3:** giữ #7/3 Roots, #7/5 Flowers, #8/2 Kittens. #8/4 Caterpillar đổi sang sự thật tự nhiên, vì lời dặn không bắt buộc và câu nói về sâu không có trong ảnh.

*Thêm khi nghiệm thu lô 3 (PM 26/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 3"):*

38. **Mười góp ý tester lô 3 mà content-editor chuyển cho PM (1, 4–7, 9–13): giữ chữ, không sinh clip mới.** Không mục nào sai khoa học, trái ảnh hay làm bé hiểu sai; đổi thì tốn nguồn mới, TTS và một vòng tester. Góp ý 6 (`#7/2 explore_dark` gọi tên "bean sprouts", đáp án q5): giữ, vì thẻ lựa chọn Explorer là hình, bé đã thấy đúng ảnh giá đỗ ở ô No light từ SK-051, và `fact` cho bé bằng chứng để suy (ra nắng thì xanh, vậy cây nhợt là cây ở chỗ tối), không nói mệnh đề "grew in the dark". Góp ý 5 (vẽ lỗ đáy hay đĩa hứng cho bộ ba chậu): không làm trong SK-070. Góp ý 1, 7, 12, 9, 10, 11 thành luật hay bài học lô 4 (Quyết định 40, 41).
39. **`#8/4 explore_like` "Buffalo mums have horns, too.": giữ câu, sửa ghi chú, designer xem ảnh.** PM mở ảnh trong gói (`asset` `39b83a2a…`, chung với `explore_calf`): khung cắt chỉ thấy thân sau trâu mẹ và nghé đang bú, **không thấy đầu, không thấy sừng**. Dòng `>` "khớp ảnh (trâu mẹ có sừng đứng cạnh nghé)" là sai. Câu không trái ảnh, có hai nguồn đã mở, và trâu có sừng là hiểu biết đời thường, nên không chặn lô 3. Lượt sửa đầu lô 4: content-editor sửa dòng `>` (luật 7: ảnh không thấy sừng). Designer xem ảnh gốc Commons (`Water_buffalo_suckling_calf,_Bario,_Sarawak_1.jpg`): có khung thấy đầu trâu mẹ có sừng cạnh nghé thì cắt riêng `explore_like` (bỏ `same_as`), gỡ luôn phần trùng ảnh với ô Milk (tester NS3). Không có thì giữ ảnh.
40. **Từ lô 4, `fact` bám ảnh ô và tên ô.** Ưu tiên một chi tiết về chính con vật, đồ vật trong ảnh ô và đúng ý tên ô (ô "lá" thì nói lá). Nói con vật hay vật không có trong ảnh: tối đa một ô mỗi bài, trừ khi câu hỏi hay Khởi động cần ý đó (như `#8/3 explore_ducklings` cho #9/5 w2); có dòng `>` luật 7. Lô 0–3 không sửa ngược (tester lô 3 góp ý 1, 7, 12; lô 2 góp ý 4).
41. **Ba quy ước nhỏ từ lô 3:**
   - VI được thêm chữ để câu tự nhiên, rõ nghĩa, không thêm ý mới (góp ý 9; như Quyết định 31 góp ý 10).
   - Ước thời lượng giữ 0,35 s mỗi âm tiết VI. Ước chỉ để lọc: trang ước ≥ 10 s thì rút trước TTS; số thật do phiên chính đo bằng clip (góp ý 10).
   - Danh sách từ Starters/Movers để kiểm bằng máy: làm ở lượt rà chung sau lô 4 (Quyết định 30), dev thêm danh sách và cảnh báo `validate`; tới lúc đó cột "Từ ngoài" vẫn là ước lượng của content-editor (góp ý 11).

*Thêm 27/11 sau khi Duy trả lời bản rà template (`docs/audit-template-2026-11-27.md` mục 8; Duy: "tóm lại lại cập nhật lại những bài cũ theo những ý đã chốt mới, những changes mới."):*

42. **Hình câu hỏi giữ chỗ "hàng rào tre": không sửa nội dung.** Quyết định 24 ghi "app ẩn nhưng VoiceOver vẫn đọc `alt`". PM đọc code ngày 27/11 thì thấy câu đó sai: `ExplorerQuestionStep` không vẽ hình câu hỏi khi mọi lựa chọn có hình (`showsQuestionPicture`), nên không có phần tử nào để VoiceOver đọc. Lượt sửa `alt` q4 *Nam Cực* của Quyết định 24 vô hại, giữ nguyên. Lô 4 không sửa hình câu hỏi giữ chỗ. SK-054 thêm một test để khẳng định.
43. **Lô 4 kèm dọn 28 chỗ "Dùng lại hình" trỏ qua hai chặng** (18 chỗ ở #9, 10 chỗ ở #10; `docs/tasks.md` mục 4 cũ; SK-058 n5, SK-061 n5). Lý do: cùng file, cùng người, và chỉ đổi dòng `image.brief`. Không đổi key, `alt` hay ảnh nên không cần TTS hay `images fetch`. Cách làm ở "Bổ sung brief lô 4".
44. **`fact` #9 bài 3 không dựa vào lúa, ruộng.** SK-075 sẽ đổi tên bài *Đồng bằng và ruộng lúa* và ý chính 3 theo G5. `fact` của bài này phải nói về đồng bằng nói chung, để SK-075 không phải viết lại.
45. **Thứ tự sau lô 4:** lượt rà chung từ EN ngoài Starters/Movers (Quyết định 30, 41) để cuối kế hoạch SK-074 (đợt 12). Nó chạy sau SK-075 và sau các bài `fact` Discoverer, để rà một lượt cho cả hai nhóm tuổi.

*Thêm trước TTS lô 4 (PM 27/11, chế độ auto; chi tiết ở "Quyết định PM trước TTS lô 4"):*

46. **Lời dặn an toàn #9:** giữ ba câu (bài 4, 5, 6), khuôn "stay with a grown-up" lặp có chủ ý, mỗi bài một lý do. #9/4 đổi lý do sang "sông sâu" (gỡ lệch Quyết định 30); #9/5 gộp ở ô Rocky beach; bỏ "look, but do not touch".
47. **Lời dặn an toàn #10:** một câu ở #10/6 Night sky, thêm lý do "trời tối"; bỏ lời dặn mắt ở Day sky bài 6, bỏ "even with sunglasses on".
48. **#9/5 Island:** giữ `fact` mang bằng chứng cho q6 `islands_float` (ngoại lệ Quyết định 33); "return" thành "come back".
49. **#10/6 Far away:** đổi câu ánh sao đi lâu (khái niệm thời gian, khoảng cách vũ trụ; hai từ ngoài).
50. **Hai câu chè:** giữ cả hai (cả hai ảnh là đồi chè); #9/2 "bushes" thành "plants".
51. **#9/2 Cool up high:** bỏ "sea of clouds"; câu mới tả đỉnh núi cao hơn mây.
52. **Dọn "Dùng lại hình":** nhận 24 dòng thay cho 28; ~~18~~ **16** chỗ hai chặng ở chủ đề Explorer khác làm trong SK-074 *(sửa 27/11 theo tester lô 4 Ghi chú 4: `reuse.py` trên `content/explorer/` ra 16 chỗ ở `cay-quanh-em`, `thoi-tiet-va-cac-mua`; số 18 cũ đếm cả hai chủ đề Discoverer)*.

*Thêm khi nghiệm thu lô 4 (PM 27/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 4"):*

53. **#9/5 Bay: nhận câu "Over many years, waves can make bays."** thay câu "This bay is round, like a bowl." (trái ảnh). Nhận chữ "waves" nới từ "the sea" của hai nguồn chính (RGS, Geological Society): National Geographic Education ("Bay", "Erosion") đỡ ý sóng là cách biển bào mòn bờ. Câu có "can", không chỉ trỏ ảnh, nên designer đổi ảnh sau cũng không phải viết lại.
54. **#10/5 Twinkle đổi EN thành "Stars can look red or blue."** (gỡ cụm chung với ví dụ một và chữ "little" trước q6). **#9/6 Cave giữ câu.** Đây là ngoại lệ có ghi của luật "không chép `examples`": khi `fact` mang lời dặn bắt buộc của `_topic.md` (Quyết định 29, 46), chung chữ với ví dụ an toàn cũ không tính là trùng, chỉ ghi vào bảng soát. Áp cho SK-076.
55. **#10/6 Far away gần ý thẻ `sun_card`: để mở, giữ câu hiện tại** "The Sun is bigger than the Moon." Câu khác ý thẻ (so với Mặt Trăng, không nói xa), đúng mọi điều kiện của Quyết định 49, và chưa có câu bảy từ nào khác có nguồn. Xem lại khi Duy review lô 4 hoặc người duyệt chuyên môn góp ý; đổi thì agent web tìm nguồn, sinh lại 2 clip.

**Câu hỏi còn mở cho Duy** (không chặn; PM đã chốt tạm như trên)
1. ~~Discoverer có thêm "Bé có biết?" không? PM đề xuất: chưa, xem phản hồi lô 0 Explorer trước.~~ **Duy 27/11: có.** Làm ở SK-076 (Quyết định 14).
2. Có cần công tắc trong Góc phụ huynh để tắt chặn (ví dụ khi bé học lại bài cũ) không? PM đề xuất: chưa. Chặn chỉ áp trong một lượt chơi bài, đã có mốc an toàn.
3. Bỏ đọc `examples` ở trang có `fact` (Quyết định 11): Duy muốn nghe lại cả ví dụ thì nói. Khi đó trang dài khoảng 15 s.
4. Chốt thiết kế khung "Bé có biết?" và nút khoá trên canvas. PM chọn tạm theo designer (P2, Quyết định 15); publish canvas khi Duy chốt.
5. Clip VI của `fact` vào danh sách "Nghe clip VI" (`docs/tasks.md` mục 5). `[CẦN KIỂM]` của `fact` chờ người chuyên môn như các dòng khác.
6. *(25/11, nghiệm thu lô 0)* Xem lô 0 trên iPhone của Duy (bản Release). Bạn đồng hành lên header (designer đề xuất). Nghe 15 clip VI. Commit. Chi tiết và đề xuất của PM ở "Nghiệm thu PM lô 0" mục 5.
7. *(25/11, nghiệm thu lô 1)* Ở chế độ chỉ Tiếng Việt, chữ khung app ("Did you know?", "True? Tap the nod…") vẫn hiện theo ngôn ngữ máy. Lựa chọn và đề xuất PM ở "Nghiệm thu PM lô 1" mục 4.
8. *(25/11, nghiệm thu lô 1)* Nghe clip VI lô 1 (chữ "voọc" có ở 14 clip). Commit lô 1. Chi tiết ở "Nghiệm thu PM lô 1" mục 6.
9. *(26/11, nghiệm thu lô 2)* Nghe 34 clip VI lô 2 ("đàn ong", "tằm"). Commit lô 2 (đã commit `8363323`). Chi tiết ở "Nghiệm thu PM lô 2" mục 5.
10. *(26/11, nghiệm thu lô 3)* Nghe 40 clip VI lô 3 ("mọng", "trâu"). Commit lô 3. Chi tiết ở "Nghiệm thu PM lô 3" mục 5.
11. *(27/11, nghiệm thu lô 4)* Nghe 50 clip VI lô 4, trước hết `02` "Ong" (#10/2 Day; máy nghe "ông"). Commit lô 3 và lô 4. #10 bài 3, 6 vẫn chờ SK-061. Chi tiết ở "Nghiệm thu PM lô 4" mục 5.

**Ghi chú PM 25/11:** `technical-plan.md` B4.1 đoạn "Giọng đọc là lựa chọn của hồ sơ" còn ghi `both` = "EN đọc trước, VI đọc nối theo", lệch với SK-042 (Duy 13/11: "Cả hai" chỉ tự đọc EN, VI ở nút nhỏ). PM đã sửa câu đó cùng ngày, ghi nguồn SK-042.

## Phân công (brief cho từng agent)

- **dev**: mục C. Đọc `packages/content-schema`, `tools/content-cli` (import markdown, `check.ts`, `spoken`, `build`, `check-pack`), `content/rules.json`. Xong là: tiêu chí "Pipeline" tick được, có số test, ghi file đã sửa vào ticket. Không sửa `content/TEMPLATE.md`; đề xuất câu chữ cho content-editor.
- **ios-dev**: mục A, C'. Đọc `ExplorerLearnStep.swift`, `LessonSpeech.swift`, `LessonSession.swift`, `AudioKit/SpeechPlayer.swift`, `ExplorerParts.swift` (`ExplorerNextButton`), các UI test có `launch(`. Làm logic chặn và `fact` optional ngay; phần nhìn theo mẫu designer khi có. Xong là: tiêu chí "Chặn →" và "App đọc `fact`" tick được trên iPhone 16 theo luật G. Ghi số thật của mốc an toàn và tên launch argument vào ticket.
- **designer**: mục D. Đọc SK-043, SK-059 (lề thật iPhone 16), `Explorer-A.html`, `Discoverer-A2.html`. Xong là: khung và spec trên canvas, ảnh chụp từng khung bằng `?shot=<id>`, khuyến nghị một phương án.
- **content-editor**: mục B, lô 0. Đọc 8 bài `content/explorer/noi-song-tren-trai-dat/`, `_topic.md`, `content/TEMPLATE.md`, `content/rules.json`, memory G1–G5. Xong là: 32 `fact` có nguồn, bảng hệ quả B4, sửa `TEMPLATE.md`, bảng nháp ước lượng thời lượng (số từ mỗi trang). Phiên chính chạy `validate` hộ.
- **tester**: mục F, sau khi phiên chính đóng gói lô 0.

## Content-editor (25/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô 0, chủ đề Explorer #4 *Những nơi sống trên Trái Đất*. Chưa chạy `validate` (phiên này không có công cụ chạy lệnh; dev đang thêm `fact` vào schema). Chưa ai mở các link nguồn: tester mở từng link ở bước F1.

**File đã sửa** (chỉ trong `content/`):
- `content/explorer/noi-song-tren-trai-dat/01-bac-cuc.md` … `08-moi-con-vat-mot-noi-song.md`: ba mươi hai `fact.en` / `fact.vi` đặt ngay sau `sentence.vi`, mỗi câu một dòng `> [CẦN KIỂM]` kèm link; một dòng `> SK-070` ở đầu mục Học mỗi bài; sửa các dòng `>` dưới câu hỏi còn nói "ví dụ …".
- Hai câu chính đổi (bảng hệ quả): bài 3 ô `explore_vietnam`, bài 7 ô `explore_sahara`. Ghép ý chính với ô Học (`KeyPointPictures.match`) tính lại cho hai bài: kết quả ghép không đổi, điểm của ý 1 tăng.
- `content/explorer/noi-song-tren-trai-dat/_topic.md`: ghi chú 25/11, câu chính mới ở Tổng quan bài 3, bài 7, dòng "Chữ cần dạy trước khi hỏi", mục An toàn (lời dặn ếch độc nay ở `fact`).
- `content/TEMPLATE.md`: đoạn mới "Câu 'Bé có biết?' (`fact`) ở Học Explorer (SK-070)" ở mục A (tám luật, ví dụ đạt và không đạt), mẫu `explore_groups` ở mục C có `fact.*`, bảng ánh xạ mục D có `fact.*` → `fact?`.

### Ba mươi hai câu `fact`

Mọi dòng là `[CẦN KIỂM]`. Cột "Từ ví dụ" ghi `fact` nào mang ý của `examples` vì bảng hệ quả cần (ngoại lệ của luật "không chép `examples`", TEMPLATE luật 4).

| Bài · ô | `fact.en` (số từ) | `fact.vi` | Nguồn | Từ ví dụ |
| --- | --- | --- | --- | --- |
| 1 · `explore_ice` | Here, even the sea freezes into ice. (7) | Ở đây lạnh tới mức nước biển cũng đóng thành băng. | NSIDC, https://nsidc.org/learn/parts-cryosphere/sea-ice | |
| 1 · `explore_bear` | Wild polar bears never meet penguins. (6) | Ngoài tự nhiên, gấu trắng không bao giờ gặp chim cánh cụt. | Britannica, https://www.britannica.com/animal/polar-bear · https://www.britannica.com/animal/penguin | ví dụ 3 |
| 1 · `explore_fox` | Small ears and furry feet keep it warm. (8) | Đôi tai nhỏ và bàn chân đầy lông cũng giúp cáo giữ ấm. | Britannica, https://www.britannica.com/animal/Arctic-fox | ví dụ 2, 3 |
| 1 · `explore_walrus` | Walruses use their tusks to climb onto ice. (8) | Hải mã dùng ngà để kéo mình leo lên băng. | USFWS, https://www.fws.gov/species/pacific-walrus-odobenus-rosmarus-divergens · Britannica, https://www.britannica.com/animal/walrus | |
| 2 · `explore_land` | Penguins live here, but polar bears do not. (8) | Ở đây có chim cánh cụt, nhưng không có gấu trắng. | Britannica, https://www.britannica.com/place/Antarctica · https://www.britannica.com/animal/polar-bear | ví dụ 3 |
| 2 · `explore_huddle` | Emperor penguins slide on their tummies over ice. (8) | Chim cánh cụt hoàng đế nằm sấp, trượt bụng trên băng. | Australian Antarctic Division, https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/ · Britannica, https://www.britannica.com/animal/emperor-penguin | |
| 2 · `explore_sea_food` | Penguins jump out of the sea onto ice. (8) | Chim cánh cụt nhảy vọt từ dưới biển lên mặt băng. | Australian Antarctic Division, https://www.antarctica.gov.au/about-antarctica/animals/penguins/adelie-penguin/ · Britannica, https://www.britannica.com/animal/Adelie-penguin | |
| 2 · `explore_seal` | Under the ice, seals breathe at small holes. (8) | Hải cẩu bơi dưới lớp băng, rồi ngoi lên thở ở những lỗ nhỏ. | Britannica, https://www.britannica.com/animal/Weddell-seal · Australian Antarctic Division, https://www.antarctica.gov.au/about-antarctica/animals/seals/weddell-seal/ | ví dụ 3 ô này, ví dụ 2 ô `explore_sea_food` |
| 3 · `explore_vietnam` | Some roots here are taller than you! (7) | Ở đây có cây mọc rễ cao hơn cả em. | Britannica, https://www.britannica.com/science/tropical-rainforest | |
| 3 · `explore_amazon` | Pink dolphins swim in the Amazon River. (7) | Ở sông A-ma-dôn có cá heo màu hồng. | WWF, https://www.worldwildlife.org/species/amazon-river-dolphin · Britannica, https://www.britannica.com/animal/boto | |
| 3 · `explore_trees` | A slow sloth is a good swimmer! (7) | Con lười chậm chạp lại bơi rất giỏi đấy! | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/two-toed-sloth | |
| 3 · `explore_ground` | Its bright skin says: look, but never touch. (8) | Da sặc sỡ của ếch như muốn nói: chỉ nhìn thôi, đừng chạm vào. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/poison-frogs | ví dụ 3 (lời dặn an toàn bắt buộc) |
| 4 · `explore_mangrove` | Mangrove trees stand on roots like long legs. (8) | Cây đước đứng trên những bộ rễ trông như đôi chân dài. | NOAA Ocean Service, https://oceanservice.noaa.gov/facts/mangroves.html | |
| 4 · `explore_swamp` | At night, frogs here sing very loudly. (7) | Ban đêm, ếch ở đây kêu rất to. | Britannica, https://www.britannica.com/animal/frog · USGS NAAMP, https://www.usgs.gov/centers/eesc/science/north-american-amphibian-monitoring-program | |
| 4 · `explore_crab` | It closes its hole with a mud door. (8) | Khi nước lên, còng lấy bùn đóng kín cửa hang. | Britannica, https://www.britannica.com/animal/fiddler-crab · Chesapeake Bay Program, https://www.chesapeakebay.net/discover/field-guide/entry/fiddler-crab | |
| 4 · `explore_crane` | Cranes dance and jump in the swamp! (7) | Sếu nhảy múa, bật cao giữa đầm lầy đấy! | International Crane Foundation, https://savingcranes.org/species-field-guide/sarus-crane/ · Britannica, https://www.britannica.com/animal/crane-bird | |
| 5 · `explore_beach` | Sunlight shines all the way to the sand. (8) | Ánh nắng chiếu xuyên xuống tận lớp cát dưới đáy. | NOAA Ocean Service, https://oceanservice.noaa.gov/facts/light_travel.html | ví dụ 1 |
| 5 · `explore_reef` | Sea turtles sleep underwater on the reef. (7) | Rùa biển ngủ ngay dưới nước, trên rạn san hô. | NOAA Fisheries, https://www.fisheries.noaa.gov/species/green-turtle · Smithsonian Ocean, https://ocean.si.edu/ocean-life/reptiles/sea-turtles | ví dụ 3 |
| 5 · `explore_open_sea` | Whales and dolphins breathe air, just like you. (8) | Cá voi và cá heo cũng hít thở không khí, giống như em. | Britannica, https://www.britannica.com/animal/cetacean · NOAA Fisheries, https://www.fisheries.noaa.gov/species/humpback-whale | ví dụ 2, 3 |
| 5 · `explore_deep` | Some jellyfish down here glow like lamps. (7) | Có loài sứa ở dưới sâu phát sáng như những ngọn đèn. | NOAA Ocean Exploration, https://oceanexplorer.noaa.gov/facts/bioluminescence.html | ví dụ 3 |
| 6 · `explore_savanna` | Lions here sleep most of the day. (7) | Sư tử sống ở đây và ngủ gần như suốt ngày. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/lion · National Geographic, https://www.nationalgeographic.com/animals/mammals/facts/african-lion | ví dụ 3 (sư tử ở đồng cỏ) |
| 6 · `explore_dry` | Elephants dig in sand to find water. (7) | Voi biết đào cát để tìm nước. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/african-elephant · Britannica, https://www.britannica.com/animal/elephant-mammal | |
| 6 · `explore_herd` | They follow the rain to find green grass. (8) | Cả đàn đi theo những cơn mưa để tìm cỏ xanh. | Britannica, https://www.britannica.com/animal/wildebeest · National Geographic, https://www.nationalgeographic.com/animals/mammals/facts/wildebeest | ví dụ 3 |
| 6 · `explore_giraffe` | A giraffe is even taller than an elephant. (8) | Hươu cao cổ còn cao hơn cả con voi. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/giraffe · Britannica, https://www.britannica.com/animal/giraffe | ví dụ 2 |
| 7 · `explore_sahara` | At night, the sand can get cold. (7) | Ban đêm, cát nóng ở đây có thể trở nên lạnh. | Britannica, https://www.britannica.com/place/Sahara-desert-Africa | ví dụ 3 |
| 7 · `explore_oasis` | Tiny fish can live in some oasis ponds. (8) | Ở vài hồ nước trong ốc đảo có cả những chú cá nhỏ. | NPS, https://www.nps.gov/deva/learn/nature/pupfish.htm · Britannica, https://www.britannica.com/science/oasis | |
| 7 · `explore_camel` | Its hump stores fat, like a lunchbox. (7) | Bướu lạc đà chứa mỡ, như một hộp cơm mang theo. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/dromedary-camel · Britannica, https://www.britannica.com/animal/camel | ví dụ 1 |
| 7 · `explore_fennec` | It sleeps under the sand all day. (7) | Cả ngày, cáo fennec ngủ trong hang dưới cát. | Smithsonian's National Zoo, https://nationalzoo.si.edu/animals/fennec-fox | ví dụ 1 |
| 8 · `explore_cold` | The Antarctic is colder than the Arctic. (7) | Nam Cực còn lạnh hơn cả Bắc Cực. | NSIDC, https://nsidc.org/learn/parts-cryosphere/sea-ice/arctic-vs-antarctic · Britannica, https://www.britannica.com/place/Antarctica | (ví dụ 2 ô `explore_land` bài 2) |
| 8 · `explore_hot_dry` | Here, thick fur feels like a winter coat. (8) | Ở sa mạc, bộ lông dày nóng như mặc áo khoác mùa đông. | Britannica, https://www.britannica.com/animal/polar-bear · Polar Bears International, https://polarbearsinternational.org/polar-bears-changing-arctic/polar-bear-facts/ | ví dụ 3 |
| 8 · `explore_hot_wet` | Rainforests have the most kinds of land animals. (8) | Rừng mưa có nhiều loài con vật trên cạn nhất. | Britannica, https://www.britannica.com/science/tropical-rainforest · National Geographic Education, https://education.nationalgeographic.org/resource/rain-forest/ | |
| 8 · `explore_water` | The sea covers most of the Earth. (7) | Biển bao phủ phần lớn Trái Đất. | NOAA Ocean Service, https://oceanservice.noaa.gov/facts/oceanwater.html | |

Không câu nào có con số. Không câu nào trùng `fact` của thẻ thưởng trong bài. Chỗ gần nhất: bài 6 ô Giraffe ("even taller than an elephant") với thẻ hươu cao cổ ("It is the tallest animal on land."), xem câu hỏi mở 1.

### Hai câu chính đổi

| Bài · ô | Trước | Sau | Lý do |
| --- | --- | --- | --- |
| 3 · `explore_vietnam` | Vietnam has rainforests with very tall trees. · Việt Nam có rừng mưa nhiệt đới với nhiều cây rất cao. | Vietnam has rainforests. They are hot and rainy. · Việt Nam có rừng mưa nhiệt đới. Ở đó nóng và mưa nhiều. | Ý chính một "hot and very rainy" trước chỉ có ở ví dụ một; q2, q5 bài 3 và q4 bài 7 cần. "Cây cao" vẫn thấy trong ảnh. |
| 7 · `explore_sahara` | The Sahara is a huge, hot desert. · Sa mạc Xa-ha-ra rất rộng và rất nóng. | The Sahara is a huge, hot, dry desert. · Sa mạc Xa-ha-ra rất rộng, rất nóng và rất khô. | Ý chính một "very dry, rain is rare" trước chỉ có ở ví dụ hai; q2, q4 bài 7 và q4 bài 8 cần. |

Hai câu đổi thì phiên chính sinh lại clip của câu chính hai ô này (EN, VI).

### Bảng hệ quả (B4)

Ý bé cần mà trước chỉ có ở `examples` của lô 0, và chỗ mới của ý đó. Ý trong `examples` mà không câu nào cần, hoặc chỉ là chữ giải thích, phản hồi (bé nghe sau khi chọn), không ghi.

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| 1 | `explore_bear` (ví dụ 3) | "no penguins live here" | q6 `polar_bears_eat_penguins`; món bẫy chim cánh cụt ở Chơi | Vào `fact` ô Polar bear: "Wild polar bears never meet penguins." Tester xác nhận q6. |
| 1 | `explore_bear` (ví dụ 1) | lông trắng như tuyết | q5 "White fur helps polar bears hide on ice." | Không đổi: ảnh thấy lông trắng trên băng; gợi ý q5 trỏ vào màu lông và màu băng; câu DOK 2 vốn là suy từ điều nhìn thấy. |
| 1 | `explore_fox` (ví dụ 3, 2) | tai nhỏ; lông dưới bàn chân | bài 7 w3 "An Arctic fox has small ears.", bài 7 q5 (so tai hai con cáo); q2 phản hồi | Vào `fact` ô Arctic fox: "Small ears and furry feet keep it warm." |
| 2 | `explore_land` (ví dụ 3) | "no polar bears live here" | q6 `polar_bears_in_antarctic`; món bẫy gấu trắng | Vào `fact` ô Icy land: "Penguins live here, but polar bears do not." |
| 2 | `explore_sea_food` (ví dụ 2), `explore_seal` (ví dụ 3) | hải cẩu bơi dưới lớp băng; thở ở lỗ trên băng | q4 "Which one swims under the ice to eat?" | Vào `fact` ô Seal: "Under the ice, seals breathe at small holes." (VI nói rõ "bơi dưới lớp băng"). |
| 2 | `explore_sea_food` (ví dụ 3) | cá voi tới kiếm ăn | nhóm cá voi ở Chơi | Đã có ở Chơi: `messages.start` "Find a penguin, a seal and a whale.", `balanced` "They all find food in the sea." |
| 3 | `explore_vietnam` (ví dụ 1) | rừng mưa nóng, mưa nhiều | q2, q5; bài 7 q4 | Vào câu chính ô Việt Nam (bảng trên). |
| 3 | `explore_vietnam` (ví dụ 3), `explore_trees` (ví dụ 3) | chim hồng hoàng, vượn sống trên cây cao | q1 (hồng hoàng), q4 (vượn cần cây cao), q6 phản hồi | Đã có ở Chơi: vượn ở nhóm "Climbs trees", hồng hoàng ở nhóm "Flies", `balanced` "Rainforest animals live high and low."; ảnh vượn thấy tay dài, gợi ý q4 trỏ vào tay chân. |
| 3 | `explore_ground` (ví dụ 3) | "only look, never touch" (lời dặn an toàn bắt buộc, `_topic.md` mục An toàn) | không câu hỏi; luật An toàn | Vào `fact` ô On the ground: "Its bright skin says: look, but never touch." |
| 4 | `explore_swamp` (ví dụ 3) | ếch, cá sống ở đầm lầy | q6 `swamps_have_no_life` | Vào `fact` ô Swamp: "At night, frogs here sing very loudly."; thêm ô Fiddler crab, Crane, kệ Chơi (năm món đúng). |
| 4 | `explore_crane` (ví dụ 2) | sếu lội trong đầm lầy | q1 "Which bird finds food in the swamp?" | Vào `fact` ô Crane: "Cranes dance and jump in the swamp!" |
| 4 | `explore_mangrove` (ví dụ 3) | cò đậu trong rừng ngập mặn | món "Egret" ở Chơi | Không cần để đạt: cò thuộc nhóm "Bird" (xếp theo loài), bé đã biết cò ở ruộng, đầm từ chủ đề số một; không lời nhắn nào sai khi bé bỏ qua cò. |
| 5 | `explore_beach` (ví dụ 1) | nắng chiếu tới đáy cát | gợi ý q2, q3; q4 (nông tới sâu) | Vào `fact` ô Shallow water: "Sunlight shines all the way to the sand." |
| 5 | `explore_reef` (ví dụ 3) | rùa biển ở rạn san hô | món rùa biển (nhóm "Coral reef") ở Chơi; bài 8 q3 | Vào `fact` ô Coral reef: "Sea turtles sleep underwater on the reef." |
| 5 | `explore_reef` (ví dụ 2) | cá hề sống ở rạn san hô | món cá hề (nhóm "Coral reef"); q5 phản hồi | Ảnh món thấy cá hề trong hải quỳ, nước sáng; `missing.tray_reef` dẫn bé. Câu hỏi không hỏi cá hề sống ở đâu (Ranh giới). |
| 5 | `explore_reef` (ví dụ 1) | rạn san hô sáng, nhiều màu | q6 giải thích; bài 6 w1 | Ảnh ô Coral reef nhiều màu; gợi ý bài 6 w1 trỏ vào màu trong ảnh. |
| 5 | `explore_open_sea` (ví dụ 2) | cá heo ở biển khơi | món cá heo (nhóm "Open sea") | Vào `fact` ô Open sea: "Whales and dolphins breathe air, just like you." |
| 5 | `explore_deep` (ví dụ 3) | sứa ở biển sâu | q5 "Which animal lives in the dark deep sea?"; món sứa (nhóm "Deep sea") | Vào `fact` ô Deep sea: "Some jellyfish down here glow like lamps." (câu chính không nhắc sứa). |
| 6 | `explore_savanna` (ví dụ 3) | sư tử nằm nghỉ ở đồng cỏ | q6 `lions_live_in_jungle`; giải thích q5 | Vào `fact` ô Savanna: "Lions here sleep most of the day." (VI "Sư tử sống ở đây…"). |
| 6 | `explore_dry` (ví dụ 3), `explore_herd` (ví dụ 3) | có mùa mưa | ý chính hai; bài 7 q4 (giải thích "rainy and dry seasons") | Vào `fact` ô Herd: "They follow the rain to find green grass." |
| 6 | `explore_giraffe` (ví dụ 2) | hươu cao cổ cao hơn voi | q4 xếp thấp tới cao | Vào `fact` ô Giraffe: "A giraffe is even taller than an elephant." |
| 7 | `explore_sahara` (ví dụ 2) | rất khô, ít mưa | q2, q4; bài 8 q4 (gợi ý "how dry the Sahara is") | Vào câu chính ô Sahara (bảng trên). |
| 7 | `explore_sahara` (ví dụ 3) | ban đêm lạnh | ý chính hai (không câu nào hỏi) | Vào `fact` ô Sahara: "At night, the sand can get cold." |
| 7 | `explore_camel` (ví dụ 1) | bướu chứa mỡ | q6 `camel_hump_water`; bài 8 w1 giải thích | Vào `fact` ô Camel: "Its hump stores fat, like a lunchbox." |
| 7 | `explore_fennec` (ví dụ 1, 2) | ngủ trong hang suốt ban ngày | ý chính ba; q5 giải thích | Vào `fact` ô Fennec fox: "It sleeps under the sand all day." |
| 7 | `explore_camel` (ví dụ 3) | phần lớn lạc đà do người nuôi | không câu nào hỏi; bài 8 Chơi dùng thằn lằn thay lạc đà vì lý do này | Không chuyển. Bài vẫn không gọi lạc đà là động vật hoang dã; lý do của bài 8 vẫn đúng. |
| 8 | `explore_cold` (ví dụ 2) | hải mã nằm trên băng | q1 "Which animal lives in a cold place?" | Không đổi: ảnh hải mã trên băng (ba ảnh khác hẳn nhau), câu chính ô Cold nói lớp mỡ, gợi ý q1 nói lớp mỡ và nước lạnh; hải mã học ở bài 1. |
| 8 | `explore_hot_wet` (ví dụ 2) | con lười treo trên cây cao | q2 | Không đổi: câu chính ô Hot and wet "climb tall, leafy trees", câu chính ô Up in the trees bài 3, ảnh q2 là con lười treo trên cành. |
| 8 | `explore_water` (ví dụ 2) | rùa biển nghỉ ở rạn san hô | q3 "Where does a sea turtle live?" | Câu chính ô In the water ("turtles … swim in the sea"), ảnh rạn san hô của ô, `fact` ô Coral reef bài 5. |
| 8 | `explore_hot_dry` (ví dụ 1), `explore_water` (ví dụ 3) | ít nước; nước nhiều vô kể | q4 (ít nước tới nhiều nước) | Câu chính ô Sahara bài 7 ("dry"); `fact` ô In the water: "The sea covers most of the Earth." |
| 8 | `explore_hot_dry` (ví dụ 2) | tai to giúp cáo fennec mát | q5 | Câu chính ô Fennec fox bài 7 (không đổi); gợi ý q5 trỏ vào cỡ tai trong ảnh. |
| 8 | `explore_hot_dry` (ví dụ 3) | quá nóng với bộ lông dày | q6 `animals_live_anywhere` | Vào `fact` ô Hot and dry: "Here, thick fur feels like a winter coat." |

Khởi động của các chủ đề sau trỏ vào lô 0 (`nui-song-va-bien` bài 1, 4; `thoi-tiet-va-cac-mua` bài 1, 4) chỉ dựa vào câu chính hoặc ý chính, không dựa vào `examples`: không ảnh hưởng.

Khởi động của lô 0 trỏ sang `examples` của chủ đề khác (còn đọc `examples` tới khi lô của chủ đề đó làm `fact`): bài 2 w2 (*Gọi tên và nhóm động vật* `chim-va-bo-sat`, "its wings help it swim"), bài 3 w2 (*Sinh vật sống ở đâu?* `noi-song-cua-con-vat`, "tall trees to climb"), bài 4 w2 (*Sinh vật sống ở đâu?* `noi-song-cua-cay`, "the sea comes in and goes out"), bài 6 w2 (*Gọi tên và nhóm động vật* `con-vat-an-gi`, "a crocodile eats fish"). Lô 1 làm hai chủ đề này thì giữ các ý đó ở câu chính hoặc `fact`, hoặc sửa bốn câu Khởi động trên.

### Bảng thời lượng (ước lượng, chưa có clip)

Giọng đầu của trang: tên ô, câu chính, `fact` (ba đoạn). Ước lượng: EN 0,4 s mỗi từ, VI 0,27 s mỗi âm tiết, cộng 0,4 s nghỉ mỗi đoạn. Cột "Mốc an toàn" theo công thức ios-dev ở A7 (0,5 s mỗi từ cộng 1 s mỗi clip, chưa cộng 3 s) để đối chiếu. "Chữ in" là số từ EN câu chính cộng `fact` (không tính tên ô), giữ tối đa mười lăm. Phiên chính đo số thật sau `tts` rồi điền cột cuối.

| Bài · ô | Từ EN (tên + câu + `fact`) | Chữ in | EN ước lượng | Âm tiết VI | VI ước lượng | Mốc an toàn EN | Clip thật EN · VI |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Ice and snow | 3 + 7 + 7 = 17 | 14 | 8,0 s | 25 | 8,0 s | 11,5 s | |
| 1 · Polar bear | 2 + 8 + 6 = 16 | 14 | 7,6 s | 22 | 7,1 s | 11,0 s | |
| 1 · Arctic fox | 2 + 7 + 8 = 17 | 15 | 8,0 s | 25 | 8,0 s | 11,5 s | |
| 1 · Walrus | 1 + 6 + 8 = 15 | 14 | 7,2 s | 20 | 6,6 s | 10,5 s | |
| 2 · Icy land | 2 + 7 + 8 = 17 | 15 | 8,0 s | 25 | 8,0 s | 11,5 s | |
| 2 · Huddle | 1 + 6 + 8 = 15 | 14 | 7,2 s | 24 | 7,7 s | 10,5 s | |
| 2 · Food in the sea | 4 + 7 + 8 = 19 | 15 | 8,8 s | 25 | 8,0 s | 12,5 s | |
| 2 · Seal | 1 + 6 + 8 = 15 | 14 | 7,2 s | 24 | 7,7 s | 10,5 s | |
| 3 · Rainforest in Vietnam | 3 + 8 + 7 = 18 | 15 | 8,4 s | 29 | 9,0 s | 12,0 s | |
| 3 · The Amazon | 2 + 8 + 7 = 17 | 15 | 8,0 s | 26 | 8,2 s | 11,5 s | |
| 3 · Up in the trees | 4 + 7 + 7 = 18 | 14 | 8,4 s | 18 | 6,1 s | 12,0 s | |
| 3 · On the ground | 3 + 7 + 8 = 18 | 15 | 8,4 s | 26 | 8,2 s | 12,0 s | |
| 4 · Mangrove | 1 + 6 + 8 = 15 | 14 | 7,2 s | 27 | 8,5 s | 10,5 s | |
| 4 · Swamp | 1 + 7 + 7 = 15 | 14 | 7,2 s | 19 | 6,3 s | 10,5 s | |
| 4 · Fiddler crab | 2 + 7 + 8 = 17 | 15 | 8,0 s | 18 | 6,1 s | 11,5 s | |
| 4 · Crane | 1 + 6 + 7 = 14 | 13 | 6,8 s | 18 | 6,1 s | 10,0 s | |
| 5 · Shallow water | 2 + 7 + 8 = 17 | 15 | 8,0 s | 19 | 6,3 s | 11,5 s | |
| 5 · Coral reef | 2 + 8 + 7 = 17 | 15 | 8,0 s | 23 | 7,4 s | 11,5 s | |
| 5 · Open sea | 2 + 7 + 8 = 17 | 15 | 8,0 s | 23 | 7,4 s | 11,5 s | |
| 5 · Deep sea | 2 + 7 + 7 = 16 | 14 | 7,6 s | 19 | 6,3 s | 11,0 s | |
| 6 · Savanna | 1 + 8 + 7 = 16 | 15 | 7,6 s | 25 | 8,0 s | 11,0 s | |
| 6 · Dry season | 2 + 8 + 7 = 17 | 15 | 8,0 s | 17 | 5,8 s | 11,5 s | |
| 6 · Herd | 1 + 7 + 8 = 16 | 15 | 7,6 s | 23 | 7,4 s | 11,0 s | |
| 6 · Giraffe | 1 + 6 + 8 = 15 | 14 | 7,2 s | 21 | 6,9 s | 10,5 s | |
| 7 · Sahara | 1 + 8 + 7 = 16 | 15 | 7,6 s | 26 | 8,2 s | 11,0 s | |
| 7 · Oasis | 1 + 7 + 8 = 16 | 15 | 7,6 s | 23 | 7,4 s | 11,0 s | |
| 7 · Camel | 1 + 8 + 7 = 16 | 15 | 7,6 s | 22 | 7,1 s | 11,0 s | |
| 7 · Fennec fox | 2 + 8 + 7 = 17 | 15 | 8,0 s | 22 | 7,1 s | 11,5 s | |
| 8 · Cold | 1 + 8 + 7 = 16 | 15 | 7,6 s | 25 | 8,0 s | 11,0 s | |
| 8 · Hot and dry | 3 + 7 + 8 = 18 | 15 | 8,4 s | 24 | 7,7 s | 12,0 s | |
| 8 · Hot and wet | 3 + 6 + 8 = 17 | 14 | 8,0 s | 28 | 8,8 s | 11,5 s | |
| 8 · In the water | 3 + 8 + 7 = 18 | 15 | 8,4 s | 18 | 6,1 s | 12,0 s | |

Mọi trang ước lượng dưới mười hai giây (dài nhất: EN 8,8 s ở bài 2 ô Food in the sea; VI 9,0 s ở bài 3 ô Rainforest in Vietnam). Chữ dài nhất cho designer thay chữ tạm ở khung D1 (`x70-long`): mẩu `fact` dài nhất EN là bài 2 ô Huddle ("Emperor penguins slide on their tummies over ice.", bốn mươi chín ký tự), VI là bài 3 ô On the ground ("Da sặc sỡ của ếch như muốn nói: chỉ nhìn thôi, đừng chạm vào.", sáu mươi ký tự) và bài 2 ô Seal (năm mươi chín ký tự). Cả trang (câu chính cộng `fact`) dài nhất: bài 8 ô Hot and wet và bài 3 ô Rainforest in Vietnam (VI).

### Còn chưa chắc · câu hỏi mở

1. **`fact` ô Giraffe gần `fact` thẻ hươu cao cổ.** Câu q4 cần ý "cao hơn voi" nên giữ. Đề xuất PM (không chặn): đổi `fact` thẻ `giraffe_card` sang ý khác, ví dụ "Its long tongue is dark blue." · "Lưỡi hươu cao cổ dài và màu xanh thẫm." `[CẦN KIỂM]`. Thẻ thưởng chốt ở `_topic.md`, nên content-editor chưa tự đổi.
2. **Câu `fact` có ý chép từ `examples`** (cột "Từ ví dụ", mười sáu câu): làm theo B4 (ý quiz cần phải có chỗ bé nghe được). TEMPLATE ghi thành ngoại lệ của luật "không chép `examples`". Tester xét từng câu: câu nào chỉ là chép mà không câu hỏi nào cần thì báo để thay bằng ý mới.
3. **Hai câu cần người chuyên môn xem kỹ:** bài 7 ô Oasis (cá ở hồ ốc đảo; có phương án thay ghi dưới ô) và bài 4 ô Fiddler crab (còng bịt hang bằng nắp bùn khi nước lên). Bài 7 ô Camel: cách so "như hộp cơm" chấp nhận được không.
4. **Link nguồn chưa mở** (không có công cụ mạng): tester mở từng link, link hỏng thì báo content-editor đổi sang trang khác của cùng tổ chức.
5. **Giọng VI cần nghe thử:** "A-ma-dôn", "fennec", "xavan", "đước"; dấu hai chấm trong `fact` bài 3 ô On the ground (EN "says:", VI "như muốn nói:").

## Dev (25/11)

**Hợp đồng gói cho ios-dev:**
- Vị trí trong gói: `topics/<topic_id>/<version>/pack.json` › `lessons[].learn[].groups[].fact` (block `type: "explore_groups"`). JSON nguồn (đầu ra `import`/`tts`, fixture): `learn[].groups[].fact` của file bài. Khoá đứng sau `examples`.
- Kiểu: `Spoken` như mọi chuỗi đọc khác: `{ "en": String, "vi": String, "audio": { "en": sha256?, "vi": sha256? } }`. Tuỳ chọn: group không có `fact` thì **không có khoá** `fact` (không phải `null`). Có `fact` thì luôn có `en` và `vi`. `audio.en` có sau `tts` EN, `audio.vi` sau `tts --lang vi`. `build` mặc định bắt buộc `audio.en`; phiên chính build bằng `--require-lang en,vi` thì bắt buộc cả hai.
- Ví dụ (gói thật dựng thử ở scratchpad từ fixture, 25/11):
  ```json
  "fact": { "en": "Some foods give us lots of energy.", "vi": "Có món ăn cho ta rất nhiều năng lượng.",
            "audio": { "en": "acffafab…1161", "vi": "c0de7791…4aba" } }
  ```
- Clip: `assets/<sha256>.m4a`, như clip của `sentence`. Manifest có dòng asset `kind: audio` cho mỗi clip như cũ. Không đổi trường nào khác, không đổi `schema_version`, không đổi định dạng gói.
- Fixture cho unit test decode: `packages/content-schema/fixtures/variants/explore-group-fact.json` (bài mẫu, `groups[0].fact` có `audio`, group 1–3 không có). Không đặt trong `fixtures/valid/` vì app đóng gói nguyên thư mục đó. Fixture không có `fact`: `fixtures/valid/…` như cũ.
- **Ảnh hưởng tới test iOS hiện có** (`ContentModelTests.invalidFixturesNeverCrash` đọc mọi file `fixtures/invalid/`): có thêm 2 file, tổng 23.
  - `explore-fact-missing-vi.json`: CLI báo lỗi ở `/learn/0/groups/0/fact/vi`. Nếu `ExploreGroup` decode `fact` chặt (thiếu `vi` thì throw), ios-dev thêm dòng `"explore-fact-missing-vi.json": "/learn/0/groups/0/fact/vi"` vào `rejectedByApp`. Nếu decode lỏng (bỏ `fact` hỏng) thì không cần.
  - `explore-fact-unknown-key.json`: `fact` có khoá lạ `source`, CLI báo lỗi ở `/learn/0/groups/0/fact/source`. App bỏ qua khoá lạ nên decode được, không cần sửa test.
  - App bản hiện tại (chưa có `fact`) decode được cả hai vì bỏ qua khoá lạ; test vẫn xanh.

**Đã làm**
- `packages/content-schema`:
  - `schema/block.schema.json`, `src/block.ts`: `ExploreGroup.fact` = `Spoken`, tuỳ chọn. Thiếu `en`/`vi` hay có khoá lạ thì Ajv và zod cùng từ chối.
  - `scripts/make-invalid-fixtures.mjs`: thêm 2 đột biến (`explore-fact-missing-vi`, `explore-fact-unknown-key`) và phần sinh `fixtures/variants/` (`explore-group-fact.json`) kèm `test/variant-fixtures.json`. Đã chạy lại script: 21 fixture sai cũ không đổi byte nào.
  - `test/fixtures.test.mjs`: fixture variants hợp lệ với cả Ajv và zod; `--require-assets` thì `fact` có audio không lỗi, bỏ `audio` thì báo đúng `/learn/0/groups/0/fact/audio`. `test/contract.test.mjs`: dòng `ExploreGroup` thêm `fact?`. `README.md`: bảng block và cây thư mục.
- `tools/content-cli`:
  - `src/markdown/convert.ts`: `import`/`validate` đọc `fact.en` / `fact.vi` dưới `#### group` của `explore_groups`. Khoá khác (`fact.source:`) là `md_unknown_field`.
  - `src/validate/age-rules.ts`: 4 mã mới, chạy ở `validate` (markdown và JSON) và `build`:

    | Mã | Mức | Khi nào |
    | --- | --- | --- |
    | `fact_words_en` | lỗi | `fact.en` dài hơn `max_words_en` của nhóm (Explorer 8) |
    | `fact_same_as_sentence` | lỗi | `fact` (EN hoặc VI) trùng `sentence` cùng thứ tiếng của một group trong bài |
    | `fact_same_as_reward` | cảnh báo | `fact` trùng `fact` của thẻ thưởng của bài |
    | `fact_not_explorer` | cảnh báo | có `fact` ở bài không phải Explorer |

    Thiếu `fact.en` hoặc `fact.vi` là lỗi `schema` (như `label`), báo ở dòng nửa còn lại.
  - `tts`, `build`, `check-pack.sh`: không phải sửa code. Ba bước tìm chuỗi đọc theo JSON Schema (`spoken.ts` › `collectSpoken` tìm mọi `$ref` tới `Spoken`), nên thêm `fact` vào schema là đủ: `tts` sinh clip EN (Kokoro) và VI (VieNeu) qua cùng bước chuẩn hoá và cân âm lượng; `build` gắn `audio` và chép clip; `check-pack.sh` kiểm mọi object có `audio`.
  - Test: `test/markdown.test.ts` (9 test SK-070 trên bản chép fixture markdown, đổi `_topic.md` sang `explorer` cho các ca Explorer), `test/build.test.ts` (1 test: `fact` vào gói kèm audio, `check-pack.sh` OK, thiếu audio thì exit 1 ở pointer `fact`), `test/spoken.test.ts` (1 test: `fact` là Spoken, đúng thứ tự), `test/age-rules.test.ts` (bảng mức mã). `README.md`: mục trường `fact` và bảng mã.

**Quyết định (dev, 25/11)**
1. `fact_words_en` đếm từ của **cả** `fact.en` bằng đúng hàm `countWords` của `age_words_en`, không tách câu: luật B2 là một câu, nên hai câu ngắn cũng không lách được giới hạn. `fact` không bị báo thêm `age_words_en` (mỗi vấn đề một dòng).
2. "Trùng" là bằng nhau sau khi bỏ hoa thường, dấu câu và khoảng trắng thừa. So cả EN lẫn VI. `fact_same_as_sentence` so với `sentence` của mọi group trong bài, không chỉ group của chính nó. Không so với `examples` hay ý chính (ticket chỉ yêu cầu `sentence`; tester rà phần còn lại theo B2).
3. Nhóm tuổi hiện `fact` ghi một chỗ: `FACT_AGE_GROUPS = {"explorer"}` trong `age-rules.ts`. Không thêm khoá vào `content/rules.json` (vùng `content/`, và file đó đi vào manifest).
4. `fact` ở bài Discoverer/Scientist chỉ cảnh báo; `build` vẫn đưa vào gói, app bỏ qua.

**Lệnh đã chạy và kết quả (25/11)**
- `cd packages/content-schema && npm test`: 176/176 pass (trước khi sửa 171). `npm run typecheck`: sạch. `npm run validate`: `OK: 2 file hợp lệ (1 topic, 1 lesson)`.
- `cd tools/content-cli && npm test`: 430/430 pass (trước khi sửa 419). `npm run typecheck`: sạch.
- `node tools/content-cli/src/cli.ts validate content`: 163 file (21 topic, 142 bài), **0 lỗi**, 152 cảnh báo (không có dòng `fact_*`). Lúc chạy, lô 0 chưa có `fact` nào (`import` lô 0: 0/32 group có `fact`).
- Thử thật trên fixture variants trong scratchpad (không đụng `content/`): `tts` EN sinh mới 1 clip (`fact`), dùng lại 110; `tts --lang vi --no-self-check` sinh mới 1 clip; `build --require-lang en,vi` OK; `sh tools/content-cli/scripts/check-pack.sh` OK. Gói có `lessons[0].learn[0].groups[0].fact` kèm `audio.en` và `audio.vi`; group không có `fact` thì không có khoá. Hai clip mới nằm trong cache chung `content/.audio` (đã gitignore). Bước này ghi đè `content/.audio/report-an-uong-lanh-manh-01.json` và `…-01-vi.json` (báo cáo của bài 1 Discoverer đã lưu kho, lần chạy sau tự sinh lại).

**Còn lại / cho người khác**
- Phiên chính: khi content-editor xong lô 0, chạy `validate`, rồi `tts` EN và VI, rồi `build --require-lang en,vi`, rồi `check-pack.sh` cho `noi-song-tren-trai-dat`. Clip VI của `fact` vào danh sách "Nghe clip VI".
- content-editor (đề xuất câu cho `content/TEMPLATE.md`, bảng trường `#### group` của `explore_groups`): "`fact.en` / `fact.vi` (tuỳ chọn, Explorer): câu "Bé có biết?", một câu, EN tối đa `max_words_en` (Explorer 8 từ). Thiếu một thứ tiếng là lỗi. Trùng `sentence` của một ô trong bài là lỗi `fact_same_as_sentence`. Trùng `fact` của thẻ thưởng là cảnh báo `fact_same_as_reward`. Viết ở bài không phải Explorer thì có cảnh báo `fact_not_explorer`."
- tester: rà diff `packages/content-schema`, `tools/content-cli` (danh sách file ở trên).

## Designer (25/11)

Canvas (chưa publish): `design/play-ui/options/lesson-less-text/Explorer-A.html` mục "Học · nghe hết mới sang trang · “Bé có biết?” (SK-070)", ngay sau mục Học sách tranh; `Discoverer-A2.html` mục "Học · nút → khoá khi đang nghe (SK-070)". Ảnh mẫu chép từ gói: `img/x70-walrus.jpg` (Hải mã), `img/x70-cold.jpg` (Nơi lạnh). Câu `fact` trong khung là chữ tạm, content-editor viết bản thật.

Khung dựng **393×852 = iPhone 16 thật** (an toàn 59 / 34, PaperFrame lề 18 / 22, BottomBar 8 + 79 + 8): còn **624 pt** cho header, trang, thanh trang (Discoverer 638 vì nút 58 + 7). Mỗi khung tự đo chiều cao ảnh khi mở trang và in dưới chú thích. Chụp: `?shot=<id>`. PNG ở scratchpad phiên designer (`shots70/`).

### Phương án "Bé có biết?" (Cả hai, Hải mã, nút đang khoá)

| Id | Phương án | Ảnh (pt) | Nhận xét |
| --- | --- | --- | --- |
| `x70-p1` | P1 · Bong bóng hai tầng: mẩu là bong bóng thứ hai dưới câu chính, ảnh dưới cùng | 278 | Giữ luật "mọi câu ở bong bóng". Nhưng chữ dồn hết lên trên, ảnh sát nút. Hai bong bóng giống nhau nên khó tách ý chính với chuyện thêm. |
| `x70-p2` | **P2 · Mẩu giấy dưới tranh** | 282 | Thứ tự nhìn khớp thứ tự giọng (tên → câu → tranh → fact). Ảnh không bị che. Chỉ thêm một khối. |
| `x70-p3` | P3 · Ô đề trên tranh: mẩu dán đè chân tranh, nghiêng −1°, như ô chữ trên tranh Đông Hồ | 380 (bị che khoảng 1/4) | Đẹp nhất, nhưng che chi tiết của 260 ảnh đã chọn cho khung đầy. Chữ lớn thì che nhiều hơn. |

**Khuyến nghị P2.** Ảnh không bị che. Câu `fact` thường nói về thứ có trong tranh (cái ngà) nên nằm ngay dưới tranh. Câu chính vẫn ở bong bóng (luật D2). Mẩu là tờ giấy riêng với nhãn than tre, không thêm màu hay icon mới. Vừa màn ở mọi ca thường. ios-dev làm ít nhất.

Khung P2 thêm: `x70-vi` (Tiếng Việt), `x70-long` (chữ dài nhất lô 0, Cả hai), `x70-dt` (xxxLarge), `x70-dt-long` (xxxLarge + chữ dài nhất → cuộn), `x70-open` (nghe xong), `x70-ipad`, `x70-ipad-vi`, bảng trạng thái nút `x70-states`. Discoverer: `d70-lock`, `d70-open`, `d70-states`.

**Số đo trên khung (ảnh / hàng lời / mẩu, pt):**

| Khung | Ảnh | Hàng lời | Mẩu |
| --- | --- | --- | --- |
| iPhone 16 · Cả hai · Hải mã | 282 | 112 | 90 |
| iPhone 16 · Tiếng Việt · Hải mã | 344 | 72 | 68 |
| iPhone 16 · Cả hai · dài nhất lô 0 (bài 8 "Nơi lạnh", fact tạm 2 + 2 dòng) | 263 | 112 | 109 |
| iPhone 16 · Cả hai · xxxLarge · Hải mã | 214 | 133 | 137 |
| iPhone 16 · Cả hai · xxxLarge · dài nhất | 180, cuộn 20 | 187 | 137 |
| iPad · Cả hai / Tiếng Việt | 570 (trần) | 112 / 72 | 70 / 48 |

### Spec cho ios-dev

**1. Hàng lời (mọi trang Học Explorer)**
- *Nên làm, không bắt buộc để vừa màn:* đưa bạn đồng hành ra khỏi hàng lời. Vẽ `ArtMascotTalk` 56 trong ô 72 bên phải `ExplorerStepHeader`, canh đáy, giống Chơi SK-059.
  - Bong bóng rộng `contentWidth − 8 − 72` (270 iPhone, 464 iPad), bo 20, đuôi 4 ở góc **trên phải**, lề 12 / 14.
  - Chữ giữ `item_title` (16/20 đậm) và `body_s` (14/19,6, `text_secondary`).
  - Nếu giữ bạn đồng hành trong hàng thì bong bóng còn 182: câu dài nhất xuống 3 + 3 dòng, ảnh ca dài nhất còn khoảng 230. Vẫn ≥ 180.
- *Bắt buộc:* hàng lời ở chế độ Cả hai cao **112**, không phải 148.
  - Cột gồm loa 72, khe 4, chip VI vẽ 72×36 (`PlayLayout.vi`). Đặt cột `.frame(height: 112, alignment: .top)`.
  - Vùng chạm VI vẫn 72×72; phần thừa tràn xuống khe và mép ảnh (ảnh không nhận chạm).
  - Để cột cao 148 thì ảnh mất 36 pt và ca xxxLarge Hải mã còn 178, dưới `pagePictureMin`.
- Chế độ một thứ tiếng: bong bóng tối thiểu 72, cột chỉ có loa.

**2. Mẩu "Bé có biết?" (P2)**
- **Vị trí và kích thước:** dưới khối ảnh, khe 14 (lớp màu nhóm lệch 8 nằm trong khe). Rộng bằng ảnh: `contentWidth − gridTrailingInset`, tức 345 iPhone, 539 iPad.
- **Giấy:** `surface_paper`, bo `radius.bubble` 16, bóng `shadow.paper_2`. Không viền, không lớp màu nhóm.
- **Lề trong:** trên 16, trái/phải 14, dưới 12.
- **Chữ:** hai dòng cách `space.s2`.
  - Dòng một: `mode.sentence(fact)`, `item_title`, `text_primary`.
  - Dòng hai khi `showsSecondLanguage`: `body_s`, `text_secondary`.
  - Không `lineLimit`, không co chữ.
- **Nhãn:** `PaperTag(.cut(fill: than_tre, text: text_on_accent, eyebrow: true))`, cao ≈ 25. Lệch (14, −13) từ góc trên trái, tức đè nửa lên mép trên. Nghiêng `shape.tilt_tag` −2°.
  - Chuỗi `lesson.learn.fact_tag`: "Bé có biết?" / "Did you know?", theo ngôn ngữ giao diện. Không đọc thành tiếng.
- **Không phải nút** trong SK-070: loa lớn đọc lại cả trang, gồm `fact`.
- **VoiceOver:** một phần tử, nhãn "Bé có biết? " + chữ đang in, `.isStaticText`, id `lesson.learn.fact`, đứng sau ảnh.
- **Hiện ra:** `reveal` (`lay`) ngay sau ảnh; cả màn xong trong 0,5 s. Giảm chuyển động: không có chuyển động.
- **Nhóm không có `fact`:** không vẽ mẩu, ảnh lớn tới trần. Giữ bố cục hàng lời mới để các trang trong bài không nhảy.

**3. Luật vừa màn**
- Chữ không bao giờ cắt hay co. Ảnh nhận phần còn lại, kẹp `[pagePictureMin, pagePictureMax] × illustration` (iPhone 180…380, iPad 270…570).
- Phần còn lại < 180 (iPhone SE ở mọi cỡ chữ; xxxLarge với câu dài):
  - ảnh giữ 180, khối trang (hàng lời, ảnh, mẩu) vào `ScrollView` dọc;
  - header, thanh trang, BottomBar đứng yên;
  - vuốt ngang vẫn lật trang (`simultaneousGesture`, chỉ nhận khi ngang trội hơn dọc).
- Chỉ cuộn khi tổng chiều cao tự nhiên vượt chỗ (`ViewThatFits` hoặc đo trước).
- iPad: chỗ dư (≈ 100 pt) nằm trên thanh trang như hiện nay. Không chia hai cột.

**4. Nút → khoá "đang nghe" (Explorer và Discoverer)**
- **Khung:** cùng khung, vị trí, bề rộng với nút mở. Explorer mặt 72 + lớp dưới 7; Discoverer 58 + 7.
- **Không dùng `.disabled`:** nút phải nhận chạm để lay. Vẽ bằng `TwoLayerButtonFace(isEnabled: false)` trong một `Button` vẫn bật.
- **Màu:** mặt `action_disabled`, lớp dưới `action_disabled_under`.
- **Icon:** loa `speaker` 26 (Discoverer 22), khe 10 (8), `arrowForward` 40 (30), màu `text_on_disabled` (6,6:1 trên giấy lõm). Cụm icon lệch lên 12 (10) để nhường chỗ cho dải.
- **Dải "đang nghe":**
  - Cách mép trái/phải 18 (Discoverer 16), cách đáy 10 (8), cao 8 (6).
  - N ô bằng nhau, khe 3, bo `radius.bar`. N = số clip của lượt đang tính: tên, câu, `fact` = 3; trang còn đọc `examples` = 5.
  - Ô rỗng: `giay_lom_deep` + `shadow.sunken_s`. Phần đầy: `action_primary` (3,3:1 trên ô rỗng).
  - Ô i đầy theo `currentTime / duration` của clip i. Chưa biết thời lượng thì ô đầy khi clip xong.
  - Lượt mới (bé bấm loa, hoặc VI ở Cả hai) thì mọi ô về rỗng trong 160 ms rồi theo lượt mới.
- **Lúc khoá:** không `nudge`; màn không có chuyển động lặp nào. Loa lớn vàng hoè khi đang đọc là trạng thái đã có, không phải chuyển động lặp.
- **Mở** (ô cuối đầy, mốc an toàn, hoặc lối thoát A7):
  - `paperStateAnimation` 160 ms sang đỏ son; loa nhỏ và dải biến mất;
  - mũi tên 48 (Discoverer `DiscovererMetrics.arrowIcon`) `pop` 380 ms một lần;
  - rồi `nudge` như hiện nay (trễ 1,2 s).
- **Chạm hoặc vuốt tới khi khoá:** lay một lần −2°, +2°, −1°, 0° trong 320 ms, đường cong (0.3, 0.7, 0.3, 1), tâm giữa cạnh đáy. Đang lay thì bỏ qua chạm mới. Không chuyển trang, không phát lại, không tiếng, không rung máy. Hằng số đặt trong `ExplorerMetrics`; chưa cần token mới.
- **Giảm chuyển động:**
  - dải chỉ đổi rỗng/đầy theo từng clip;
  - chạm khi khoá: không lay;
  - mở: đổi màu tức thì, không `pop`, không `nudge`.
- **VoiceOver:**
  - nhãn giữ "Trang tiếp" / "Chơi";
  - `accessibilityValue` = `lesson.learn.listening` ("Đang nghe" / "Listening");
  - hint `lesson.learn.locked_hint` ("Nghe hết trang rồi mới sang trang" / "Listen to the page first");
  - VoiceOver bật thì cổng đã mở theo A7.
- **Trang nhóm cuối không có `word_list`:** nút "Chơi" khoá cùng kiểu. Nút ← không bao giờ khoá.

**5. Chuỗi mới (Localizable):** `lesson.learn.fact_tag`, `lesson.learn.listening`, `lesson.learn.locked_hint`. Không cần token mới. Đề xuất sau này: `motion.preset.wobble` nếu chỗ khác cũng cần.

**Cho content-editor (gợi ý bố cục, không phải luật):**
- Mẩu vừa 2 dòng khi `fact.vi` ≤ khoảng 70 ký tự (Tiếng Việt, chữ đậm 16) và EN 8 từ.
- Dài hơn vẫn hiện đủ (3 dòng), ảnh nhỏ đi khoảng 20 pt.

**Còn chưa chắc**
- Bạn đồng hành lên header là đổi bố cục mọi trang Học Explorer. Không bắt buộc cho SK-070, nhưng PM/Duy cần chọn cùng P2.
- Số đo là trình duyệt tính với font web. SwiftUI có thể lệch vài pt; luật kẹp và cuộn ở mục 3 lo phần lệch.
- Chưa dựng khung iPhone SE; luật cuộn áp như ca `x70-dt-long`.

## ios-dev (25/11)

Làm mục A, C' theo spec designer P2 (mục "Designer (25/11)"). Chưa commit.

**Chặn nút → (A)**
- `LearnListenGate` (struct thuần, trong `LessonSession.learnGate`) và `LearnGateDriver` (nối `SpeechPlayer` với cổng, hẹn giờ mốc an toàn). File `Packages/SKKit/Sources/LessonPlayer/LearnListenGate.swift`.
- Cờ theo nhóm tuổi ở một chỗ: `LearnListenGate.onByAgeGroup` = explorer bật, discoverer bật, scientist tắt. `LessonSession.Context` có thêm `ageGroup` (MainFlow truyền `age_group` của chủ đề), vì Scientist chơi bằng màn Discoverer.
- `SpeechPlayer` báo hết lượt qua `observeEnds(by:)`: `finished` hoặc `interrupted(next:)`. Bị cắt bởi lượt khác của chính trang (`learn.explore.<key>` hoặc `.second`) thì không tính. Bị dừng mà không có lượt thay (`stop()`: xuống nền, cuộc gọi làm app inactive, rời bài) thì mở.
- Lối thoát: `off`, `alreadyListened`, `noPlayer`, `emptyUtterance`, `voiceOver`, `finished`, `stoppedOutside`, `safetyTimeout`. Mọi lối mở (trừ `off`) đều ghi trang vào `listened` của lượt chơi. Không lưu xuống máy.
- `LessonPlayerView` không tự đọc bước Học nữa. `ExplorerLearnStep` đặt cổng trước rồi mới `autoplay`, nên không lỡ sự kiện hết lượt.
- **Mốc an toàn (số thật):** `min(thời lượng + 3 s, 25 s)`.
  - Thời lượng = tổng độ dài clip nếu mọi clip của giọng đầu đã đọc trước (`AVAudioPlayer.duration`). Nếu chưa thì 0,5 s mỗi từ + 1 s mỗi clip.
  - Tính lúc mở trang, không đặt lại khi bé bấm loa.
  - Đo trên gói hiện tại (clip thật bằng `afinfo`, giọng đầu):

  | Trang | Ước tính theo từ → mốc | Clip thật → mốc |
  | --- | --- | --- |
  | Bắc Cực · Ice and snow · EN | 19,0 → 22,0 s | 11,2 → 14,2 s |
  | Bắc Cực · Ice and snow · VI | 23,0 → 25,0 s (trần) | 13,7 → 16,7 s |
  | Bắc Cực · Walrus · EN | 14,5 → 17,5 s | 9,4 → 12,4 s |
  | Bắc Cực · Walrus · VI | 17,5 → 20,5 s | 10,3 → 13,3 s |
  | Vì sao ta phải thở · 4 trang · EN | 18,5–24,0 → 21,5–25,0 s | 12,2–14,0 → 15,2–17,0 s |

  Ước tính theo từ dài gần gấp đôi thực tế (giọng đọc khoảng 0,35 s mỗi từ), nên nghiêng về mở muộn. Trang đầu Học thường chưa đọc trước clip nên dùng ước tính; các trang sau dùng clip thật.
- **Nút → khoá** (spec 4): mặt giấy lõm vẽ bằng `TwoLayerButtonFace(isEnabled: false)` trong `Button` vẫn bật, không dùng `.disabled`.
  - Loa nhỏ 26/22 và mũi tên 40/30, nâng lên 12/10.
  - Dải "đang nghe": mỗi clip của lượt đang tính là một ô. Ô đầy theo `currentTime/duration`; Giảm chuyển động thì đổi theo từng clip. Lượt mới làm dải về rỗng trong 160 ms.
  - Không `nudge` khi khoá. Lúc mở: đổi sang đỏ son 160 ms, mũi tên `pop` một lần, rồi `nudge`.
  - Chạm hoặc vuốt khi khoá: lay −2°, +2°, −1°, 0° trong 320 ms, tâm giữa đáy; chạm trong lúc đang lay thì bỏ qua. Giảm chuyển động: không lay, không pop.
  - VoiceOver: value "Đang nghe" / "Listening", hint `lesson.learn.locked_hint`.
- Vuốt tới bị chặn như nút; ← và vuốt lùi luôn được. Trang "Từ mới" không chặn. Trang nhóm cuối của bài không có `word_list` thì nút sang Chơi khoá.
- **Launch argument:** `-SKLearnGateOff YES`, chỉ ở bản Debug (`LaunchOptions.learnGateOff`, environment `learnListenGateOff`).
  - Đã thêm vào mọi UI test chạy qua Học: `SK047FlowUITests`, `LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `SK061SkyRunUITests`, `SK047ShotsUITests`, `SyncUITests`, `OnboardingUITests`. Hằng số `LearnGate.off` ở `PlayDrag.swift`.
  - `GalleryUITests` không vào Học nên không thêm.

**"Bé có biết?" (C')**
- `ExploreGroup.fact: Spoken?` theo hợp đồng dev: thiếu khoá thì `nil`, khoá lạ bị bỏ qua. Thiếu `fact.vi` thì app báo lỗi ở `/learn/0/groups/0/fact/vi`, đã thêm vào `rejectedByApp` của `invalidFixturesNeverCrash`.
- `explorerGroupUtterance`: Explorer có `fact` thì đọc tên, câu chính, `fact`. Không có `fact` thì đọc như cũ. Discoverer không đổi. `spokenShown(.learn)` có thêm `fact` để tải trước clip.
- Vẽ theo P2 (`LearnFactNote`): mẩu giấy dưới tranh, khe 14, rộng bằng tranh, bo `radius.bubble`, `shadow.paper_2`, lề 16/14/12. Chữ `item_title`, dòng hai `body_s` khi `showsSecondLanguage`.
  - Nhãn than tre "BÉ CÓ BIẾT?" lệch (14, −13), nghiêng `tilt_tag`, không đọc thành tiếng.
  - VoiceOver: một phần tử `lesson.learn.fact`, `isStaticText`. Hiện bằng `reveal` (`lay`).
- Hàng lời Học ở chế độ Cả hai cao 112: chip VI vẽ 72×36 (`CompactSecondVoiceButton`), vùng chạm 72×72 tràn xuống. Tranh `allowsHitTesting(false)` để chạm tới được phần chip tràn xuống.
- Luật vừa màn: tranh kẹp trong `[pagePictureMin, pagePictureMax] × illustration`. Không đủ chỗ thì `ViewThatFits` chuyển sang `ScrollView` dọc với tranh 180. Vuốt ngang dùng `simultaneousGesture`.
- **Không làm:** bạn đồng hành lên header (để Duy chọn).

**Test (một lượt, iPhone 16 `3E0435D8`, có hẹn giờ)**
- Lượt 1 (09:09) dừng giữa chừng. Unit báo 1 lỗi ở `invalidFixturesNeverCrash` vì fixture mới `explore-fact-missing-vi.json` của dev. Phiên chính gửi spec designer trong lúc chạy nên tôi dừng phần UI test, sửa lỗi này, khớp spec rồi chạy lại một lần.
- Lượt 2 (09:18–09:26):
  - Unit `TEST SUCCEEDED`: 471 test Swift Testing, 9 bộ test (98, 61, 29, 19, 55, 146, 23, 22, 18). Trong đó có 21 test `LearnListenGateTests`, 3 test AudioKit mới (`SpeechEndTests`, `clipCountersFollowThePlay`), `learnGateOff`, `exploreGroupFactVariant`.
  - UI không có cờ: `SK047FlowUITests/testLearnWaitsForTheVoice` `TEST SUCCEEDED` (110 s). Trang 1 khoá **10,4 s** rồi mở. Chạm và vuốt khi khoá không sang trang. Lùi về trang 1 rồi tới lại sang trang 2 ngay. Trang 1 của *Bắc Cực* (Explorer) cũng khoá.
  - UI có cờ: `testDiscovererGoldenFlowWithHintAndRecap` `TEST SUCCEEDED` (93 s).
  - Đã tắt simulator sau khi chạy.
- Ảnh trong `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-shots/`:
  - `sk070-01-learn-held.png`, `sk070-02-learn-open.png`: Discoverer, khoá rồi mở.
  - `sk070-03-explorer-held.png`: Bắc Cực, khoá, dải 5 ô.
  - `sk070-04-fact-both.png`: tranh ≈ 283 pt; designer đo 282.
  - `sk070-05-fact-vietnamese.png`: tranh ≈ 343 pt; designer đo 344.
  - `sk070-06-fact-both-xxxl.png`: tranh ≈ 225 pt, không phải cuộn.
  - Ảnh 04–06 mở bằng `-SKContentFolder` (bản sao bài Bắc Cực, Hải mã đưa lên trang 1, `fact` lấy câu mẫu trong ticket). Chế độ này không có ảnh thật nên tranh là ô giữ chỗ.

**Chưa kiểm, còn chờ**
- iPad, iPhone 16e và máy nhỏ: chưa chạy (luật một máy). Ca cuộn khi tranh < 180 chưa thấy trên máy, chỉ có trong code.
- Chưa chạy lại AudioUITests, LessonUITests, IPadLayoutUITests, SyncUITests, SK061 sau khi thêm cờ. Chúng chỉ đổi launch argument.
- Gói thật có `fact` (lô 0) chưa có. Mẩu "Bé có biết?" mới thấy với fixture. Cần phiên chính chạy thử *Bắc Cực* trang Hải mã khi đóng gói lô 0.
- Ô của dải đầy dần theo thời gian clip mới kiểm bằng mắt, chưa có test.
- Không có gói nào có clip hỏng để thử trên máy. Ca clip hỏng hoặc thiếu đã có unit test `missingOrBrokenClipsStillEnd`.

**File (apps/ios)**
- Mới: `Packages/SKKit/Sources/LessonPlayer/LearnListenGate.swift`, `Packages/SKKit/Tests/LessonPlayerTests/LearnListenGateTests.swift`.
- Sửa nguồn: `AudioKit/SpeechPlayer.swift`, `AudioKit/ClipBackend.swift`, `ContentModel/Blocks.swift`, `LessonPlayer/LessonSession.swift`, `LessonPlayer/LessonSpeech.swift`, `LessonPlayer/LessonPlayerView.swift`, `LessonPlayer/Views/ExplorerLearnStep.swift`, `LessonPlayer/Views/ExplorerParts.swift`.
- Sửa app: `ScienceKids/App/LaunchOptions.swift`, `ScienceKids/App/ScienceKidsApp.swift`, `ScienceKids/Home/MainFlow.swift`, `ScienceKids/Resources/Localizable.xcstrings` (`lesson.learn.fact_tag`, `lesson.learn.fact_a11y %@`, `lesson.learn.listening`, `lesson.learn.locked_hint`).
- Sửa test: `Tests/AudioKitTests/AudioKitTests.swift`, `Tests/ContentModelTests/ContentModelTests.swift`, `ScienceKidsTests/LaunchOptionsTests.swift`, và các UI test ở trên.

## Phiên chính: đóng gói lô 0, chạy thử (25/11)

**Đóng gói**
- `validate content`: 0 lỗi, không có dòng `fact_*`.
- Script `final070.sh`: `tts` EN và VI cho `noi-song-tren-trai-dat`, `images fetch`, `build`, `check-pack` OK.
  - Ảnh: 2502 file, 0 lỗi.
  - TTS VI tự kiểm: 780 clip, máy còn đánh dấu 79.
- Gói có 32 `fact`, đủ 64 clip (EN và VI), không thiếu file clip nào trong `assets/`.

**Chạy thử một lần trên iPhone 16 `3E0435D8…`**
- App build lại với gói lô 0, mở bài *Bắc Cực*, chế độ Cả hai.
- Mẩu "Did you know?" hiện dưới tranh ở cả 4 trang, giống mẫu P2:
  - Băng và tuyết: "Here, even the sea freezes into ice."
  - Gấu trắng: "Wild polar bears never meet penguins."
  - Cáo Bắc Cực: "Small ears and furry feet keep it warm."
  - Hải mã: "Walruses use their tusks to climb onto ice."
- Tranh không bị nhỏ; trang vừa màn, không phải cuộn.
- Khoá nút →:
  - Mở trang chưa nghe rồi chạm → ngay: app đứng yên ở trang đó.
  - Khi khoá, nút là giấy lõm có loa và mũi tên; dải 3 ô đầy dần theo từng clip.
  - Đọc xong thì nút sang đỏ son. Quay lại trang đã nghe thì nút đỏ ngay, không chờ.
- Trang "Từ mới" không khoá. Nút sang Chơi hiện khi đã mở đủ 4 trang nhóm, đúng luật cũ `complete_when: all_seen`.
- Phiên chính thao tác chậm (mỗi lệnh vài giây), nên chưa thử được ca "lùi giữa lúc đang đọc, rồi tới lại". Ca này UI test `testLearnWaitsForTheVoice` của ios-dev đã kiểm.
- Chưa nghe tiếng thật (simulator không phát ra loa của phiên). Clip VI của `fact` vào danh sách nghe cho Duy.

## Tester (25/11)

Phạm vi phiên này: chữ và gói lô 0 (F1, F2), rà diff dev và ios-dev (F3). **Không chạy simulator, không `xcodebuild`** (phiên chính và ios-dev đã chạy; luật một máy). Mọi số dưới đây là tôi chạy lại, không chép.

Lệnh đã chạy:
- `cd packages/content-schema && npm test` → **176/176 pass**.
- `cd tools/content-cli && npm test` → **430/430 pass** (42 s).
- `node tools/content-cli/src/cli.ts validate content` → 163 file (21 topic, 142 bài), **0 lỗi**, 152 cảnh báo, không có dòng `fact_*` (cảnh báo đều là `md_needs_check`).
- `afinfo` trên 96 clip của 32 trang Học lô 0 (tên ô, câu chính, `fact`; EN và VI).
- `curl` 49 link nguồn trong các dòng `[CẦN KIỂM]` của `fact`, và mở nội dung các trang mở được.
- Bản chép nội dung ở scratchpad để thử 4 mã lỗi `fact_*` (không đụng `content/`).

### Đạt

**Gói**
- `topics/60baa168-…/7aa47d5dd7e2/pack.json`: **32/32 group có `fact`**, đủ `audio.en` và `audio.vi` (64 clip), **mọi file có trong `assets/`** và có dòng `kind: audio` trong `catalog/v1/manifest.json`. 0 thiếu.
- Gói cũ không đổi: 600 group `explore_groups` trong 21 gói, chỉ 32 group (lô 0) có khoá `fact`; group không có `fact` thì **không có khoá** (không phải `null`), đúng hợp đồng dev.
- Hai câu chính đổi (bài 3 `explore_vietnam`, bài 7 `explore_sahara`) đã có clip EN và VI mới trong gói.

**Thời lượng giọng đầu, đo từ clip thật** (`afinfo`; `SpeechPlayer` phát các clip nối nhau, không chèn nghỉ, nên tổng ≈ tổng clip). Mục tiêu ≤ 12 s: **32/32 trang đạt**, cả EN lẫn VI. Dài nhất: EN 8,4 s (bài 8 · Hot and wet), VI 9,9 s (bài 7 · Sahara). Ngắn nhất: EN 6,3 s (bài 6 · Herd), VI 6,8 s (bài 6 · Dry season). Ước lượng của content-editor sát: EN ước lượng lệch −0,9…+1,8 s so với thật, VI luôn thấp hơn thật 0,5…1,7 s. Mốc an toàn thật của lô 0 (`min(thời lượng + 3 s, 25 s)`) nằm trong 9,3–12,9 s, chưa chạm trần 25 s.

| Bài · ô | EN tên+câu+`fact` | EN tổng | VI tên+câu+`fact` | VI tổng |
| --- | --- | --- | --- | --- |
| 1 · Ice and snow | 1,7 + 2,8 + 2,9 | **7,4 s** | 1,4 + 3,6 + 3,5 | **8,5 s** |
| 1 · Polar bear | 1,6 + 2,8 + 2,9 | **7,3 s** | 1,3 + 2,9 + 4,2 | **8,4 s** |
| 1 · Arctic fox | 1,6 + 2,9 + 2,9 | **7,3 s** | 1,3 + 2,8 + 4,7 | **8,8 s** |
| 1 · Walrus | 1,4 + 2,4 + 3,4 | **7,2 s** | 1,3 + 2,9 + 3,7 | **7,9 s** |
| 2 · Icy land | 1,6 + 3,2 + 3,2 | **8,1 s** | 1,4 + 4,0 + 4,3 | **9,7 s** |
| 2 · Huddle | 1,3 + 2,7 + 3,4 | **7,4 s** | 1,5 + 3,3 + 4,3 | **9,1 s** |
| 2 · Food in the sea | 1,6 + 3,0 + 2,8 | **7,4 s** | 1,7 + 3,3 + 3,9 | **8,9 s** |
| 2 · Seal | 1,3 + 2,3 + 3,1 | **6,7 s** | 1,2 + 2,9 + 5,0 | **9,0 s** |
| 3 · Rainforest in Vietnam | 2,1 + 3,6 + 2,5 | **8,2 s** | 1,9 + 4,6 + 3,3 | **9,8 s** |
| 3 · The Amazon | 1,6 + 3,5 + 3,1 | **8,2 s** | 1,9 + 3,8 + 3,5 | **9,2 s** |
| 3 · Up in the trees | 1,6 + 2,5 + 2,5 | **6,6 s** | 1,5 + 2,4 + 3,1 | **6,9 s** |
| 3 · On the ground | 1,6 + 2,9 + 3,2 | **7,8 s** | 1,2 + 2,8 + 5,5 | **9,5 s** |
| 4 · Mangrove | 1,5 + 3,0 + 3,6 | **8,1 s** | 1,5 + 3,8 + 3,9 | **9,2 s** |
| 4 · Swamp | 1,4 + 2,7 + 2,8 | **6,9 s** | 1,1 + 3,4 + 3,1 | **7,7 s** |
| 4 · Fiddler crab | 1,6 + 2,5 + 2,5 | **6,7 s** | 1,2 + 2,3 + 3,9 | **7,4 s** |
| 4 · Crane | 1,4 + 2,7 + 2,5 | **6,6 s** | 1,2 + 2,7 + 3,4 | **7,3 s** |
| 5 · Shallow water | 1,7 + 2,5 + 2,8 | **7,0 s** | 1,1 + 2,4 + 3,6 | **7,1 s** |
| 5 · Coral reef | 1,5 + 2,8 + 3,0 | **7,3 s** | 1,6 + 3,5 + 3,8 | **8,8 s** |
| 5 · Open sea | 1,6 + 2,6 + 3,2 | **7,4 s** | 1,1 + 2,7 + 5,0 | **8,8 s** |
| 5 · Deep sea | 1,5 + 2,4 + 2,9 | **6,8 s** | 1,2 + 2,2 + 4,1 | **7,5 s** |
| 6 · Savanna | 1,5 + 3,0 + 2,6 | **7,1 s** | 1,8 + 3,7 + 3,8 | **9,3 s** |
| 6 · Dry season | 1,6 + 3,2 + 2,8 | **7,6 s** | 1,1 + 3,1 + 2,6 | **6,8 s** |
| 6 · Herd | 0,8 + 2,6 + 2,9 | **6,3 s** | 1,1 + 3,5 + 3,9 | **8,5 s** |
| 6 · Giraffe | 1,4 + 2,7 + 3,0 | **7,1 s** | 1,5 + 3,1 + 3,1 | **7,8 s** |
| 7 · Sahara | 1,5 + 3,2 + 2,3 | **7,0 s** | 1,5 + 4,4 + 4,0 | **9,9 s** |
| 7 · Oasis | 1,6 + 2,8 + 3,1 | **7,4 s** | 1,1 + 2,8 + 4,3 | **8,2 s** |
| 7 · Camel | 1,3 + 2,7 + 2,8 | **6,9 s** | 1,2 + 3,1 + 3,8 | **8,2 s** |
| 7 · Fennec fox | 1,6 + 3,0 + 2,4 | **6,9 s** | 1,3 + 3,0 + 3,7 | **8,1 s** |
| 8 · Cold | 1,4 + 3,3 + 2,9 | **7,7 s** | 1,1 + 5,2 + 2,6 | **8,9 s** |
| 8 · Hot and dry | 1,6 + 2,8 + 2,8 | **7,3 s** | 1,5 + 2,9 + 4,5 | **8,8 s** |
| 8 · Hot and wet | 1,6 + 3,5 + 3,3 | **8,3 s** | 1,4 + 4,6 + 3,3 | **9,3 s** |
| 8 · In the water | 1,6 + 2,9 + 2,4 | **6,9 s** | 1,0 + 3,5 + 2,5 | **7,0 s** |

**Chữ**
- Số từ EN: 32/32 câu ≤ 8 (đúng `max_words_en` của Explorer; dài nhất đúng 8). Không câu nào có con số. Chữ in mỗi trang (câu chính + `fact`, không tính tên ô) 13–15 từ, đúng trần 15. `fact.vi` dài nhất 60 ký tự (bài 3 · On the ground) → mẩu giấy vẫn 2 dòng theo mốc 70 ký tự của designer.
- Không câu `fact` nào trùng `sentence` hay `fact` thẻ thưởng (máy và mắt). Không câu nào có bạo lực, máu, cảnh săn mồi, cái chết, thảm hoạ, biến đổi khí hậu; không so với người theo kiểu gây sợ. G1–G5 đạt: ví dụ chung của thế giới, không có bài an toàn/nghề/dụng cụ, không xoay quanh Việt Nam (ô Việt Nam là nội dung sẵn có của bài 3).
- Mọi `#### group` có đúng một dòng `> [CẦN KIỂM]` ngay sau `fact.vi`, có link (32/32).
- `content/TEMPLATE.md` có đoạn `fact` (8 luật, ví dụ đạt/không đạt), mẫu `explore_groups` và bảng ánh xạ `fact?`.

**Bảng hệ quả B4**
- **q6 bài 1 xác nhận đạt.** Câu "Polar bears eat penguins." (đáp án sai) nay được đỡ bởi `fact` ô Polar bear "Wild polar bears never meet penguins." · "Ngoài tự nhiên, gấu trắng không bao giờ gặp chim cánh cụt." (bé nghe ở Học), món bẫy chim cánh cụt ở Chơi, và `explanation_wrong` "No penguins live in the Arctic.". Ý chính ba chỉ nghe ở Tổng kết (sau Quiz) nên không tính.
- Rà lại từng câu Khởi động, Chơi, Quiz của cả 8 bài: không tìm thấy ý nào bé cần mà nay chỉ còn trong `examples` ngoài các dòng đã ghi trong bảng. Kiểm chéo vài chỗ bảng viện dẫn Chơi: bài 3 có đủ món `tray_gibbon` và `tray_hornbill`; bài 4 có `tray_crane`, `tray_fiddler_crab`, `tray_egret`; bài 2 lời nhắn `start`/`balanced` đúng như bảng ghi.
- Khởi động của lô 0 trỏ sang `examples` của chủ đề khác (bài 2 w2, 3 w2, 4 w2, 6 w2): các chủ đề đó chưa có `fact` nên vẫn đọc `examples` — đúng, chưa hỏng.

**Pipeline (dev)**
- Thử 4 mã trên bản chép ở scratchpad, báo đúng dòng:
  - `fact.en` 10 từ → `01-bac-cuc.md:122 /learn/0/groups/0/fact/en [fact_words_en] fact EN 10 từ, nhóm explorer tối đa 8` (lỗi).
  - xoá `fact.vi` → `01-bac-cuc.md:144 /learn/0/groups/1/fact/vi [schema] #### group explore_bear thiếu fact.vi` (lỗi; dừng ở bước 2 nên các mã khác của bài đó im — hợp lý).
  - `fact.en` = `sentence.en` → `:167 /learn/0/groups/2/fact/en [fact_same_as_sentence]` (lỗi).
  - `fact.en` = `fact.en` thẻ thưởng → `:189 /learn/0/groups/3/fact/en [fact_same_as_reward]` (cảnh báo).
  - `fact` ở bài Discoverer → `[fact_not_explorer]` (cảnh báo), gói vẫn build.
- Đọc diff `packages/content-schema` và `tools/content-cli`: `fact` là `Spoken` tuỳ chọn ở cả JSON Schema lẫn zod; `reader.pair` trả `undefined` khi không có dòng nào, nên bài cũ không sinh khoá `fact`; `checkWords` bỏ qua đúng con trỏ `/learn/<b>/groups/<g>/fact` nên không báo trùng hai mã. Không thấy secret, không hard-code màu, không đổi `schema_version`.

**App (ios-dev), đọc code**
- `explorerGroupUtterance` → `groupSpoken(group, explorer:)`: Explorer có `fact` đọc tên + câu chính + `fact`, không đọc `examples`; không có `fact` hoặc Discoverer/Scientist đọc như cũ. `spokenShown(.learn)` có `fact` để tải trước.
- `ExploreGroup.fact: Spoken?` — gói không có khoá thì `nil`; khoá lạ bị bỏ qua.
- Máy trạng thái cổng đúng các ca của A2, A3, A4, A7 theo code và 21 test `LearnListenGateTests`:
  - bé bấm loa lớn giữa chừng → `interrupt(next: cùng id)` → **không** tính là đã nghe, lượt mới phải chạy hết;
  - nút loa nhỏ VI (`<id>.second`) cũng được tính (đúng A2);
  - lật trang không mở nhầm trang mới: `open()` chạy **trước** `autoplay()`, nên end của trang cũ không thuộc trang đang hiện;
  - app xuống nền → `ScienceKidsApp` gọi `speech.stop()` → `interrupt(next: nil)` → mở (`stoppedOutside`), đúng tiêu chí;
  - VoiceOver, không `speechPlayer`, utterance rỗng → mở ngay;
  - mốc an toàn `min(ước tính + 3 s, 25 s)`; với clip thật của lô 0 là 9,3–12,9 s, chưa chạm trần.
- Không dùng `.disabled` (nút khoá vẫn nhận chạm để lay); dải "đang nghe" `accessibilityHidden`; `accessibilityValue`/`hint` chỉ đặt khi khoá; 4 chuỗi mới (`fact_tag`, `fact_a11y %@`, `listening`, `locked_hint`) có đủ `en` và `vi`.
- `-SKLearnGateOff` nằm trong khối `#if DEBUG` của `LaunchOptions.init`, không có ở bản Release. Đã thêm vào `SK047FlowUITests`, `LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `SK061SkyRunUITests`, `SK047ShotsUITests`, `SyncUITests`, `OnboardingUITests`; `SK047FlowUITests/testLearnWaitsForTheVoice` chạy **không** có cờ.
- Không thấy đường nào lách khoá bằng vuốt: vuốt tới đi qua `forwardOrHold`, vuốt lùi và nút ← không khoá.

### Lỗi chặn

**LC1 · Bảy dòng `[CẦN KIỂM]` có link chết (HTTP 404).** Tiêu chí "mỗi nhóm có `[CẦN KIỂM]` kèm link nguồn" chưa đạt cho bảy câu: người duyệt chuyên môn không mở được gì để kiểm.

| Bài · ô | Link 404 | Ghi chú |
| --- | --- | --- |
| 4 · `explore_crab` | `chesapeakebay.net/discover/field-guide/entry/fiddler-crab` | bản sống là `…/entry/fiddler-crabs` (số nhiều) — **nhưng nội dung không chứng minh câu, xem LC2** |
| 6 · `explore_dry` | `nationalzoo.si.edu/animals/african-elephant` | Vườn thú bỏ trang voi châu Phi; `…/asian-elephant` còn sống nhưng không phải loài của bài |
| 6 · `explore_herd` | `nationalgeographic.com/animals/mammals/facts/wildebeest` | bản sống: `…/facts/blue-wildebeest` |
| 6 · `explore_giraffe` | `nationalzoo.si.edu/animals/giraffe` | không còn trang hươu cao cổ ở nationalzoo |
| 7 · `explore_oasis` | `nps.gov/deva/learn/nature/pupfish.htm` | bản sống: `nps.gov/deva/learn/nature/fish.htm` — **nói cá pupfish ở suối sa mạc Thung lũng Chết, không nói "hồ trong ốc đảo", xem LC2** |
| 7 · `explore_camel` | `nationalzoo.si.edu/animals/dromedary-camel` | không còn trang lạc đà ở nationalzoo |
| 8 · `explore_cold` | `nsidc.org/learn/parts-cryosphere/sea-ice/arctic-vs-antarctic` | NSIDC còn `…/sea-ice/science-sea-ice` và `…/quick-facts-about-sea-ice`, nhưng cả hai **không** nói Nam Cực lạnh hơn Bắc Cực |

Với bốn ô `explore_dry`, `explore_giraffe`, `explore_camel`, `explore_cold`, nguồn còn lại là Britannica — máy không mở được (xem Chưa kiểm), nên hiện **không có nguồn nào kiểm được bằng máy**.

**LC2 · Bảy câu có nguồn mở được nhưng trang nguồn không nói điều đó.** Tôi đọc hết nội dung trang, không tìm thấy câu đỡ. Nội dung khoa học có vẻ đúng (tôi không thấy câu nào sai), nhưng nguồn ghi trong `[CẦN KIỂM]` không dùng để kiểm được:

| Bài · ô | `fact.en` | Nguồn mở được | Trang nói gì |
| --- | --- | --- | --- |
| 2 · `explore_huddle` | Emperor penguins slide on their tummies over ice. | antarctica.gov.au, emperor-penguin | chỉ nói chụm đàn, ăn, ấp trứng; **không** có trượt bụng (tobogganing) |
| 2 · `explore_sea_food` | Penguins jump out of the sea onto ice. | antarctica.gov.au, adelie-penguin | nói lặn sâu, kiếm ăn; **không** có nhảy từ biển lên băng |
| 4 · `explore_crab` | It closes its hole with a mud door. | chesapeakebay (URL đúng) | nói con đực **bịt cửa hang lúc giao phối** và "trú đông"; **không** nói lúc nước lên |
| 5 · `explore_reef` | Sea turtles sleep underwater on the reef. | fisheries.noaa.gov, green-turtle | không có đoạn nào về ngủ, nghỉ trên rạn (ocean.si.edu chặn máy) |
| 5 · `explore_open_sea` | Whales and dolphins breathe air, just like you. | fisheries.noaa.gov, humpback-whale | không có câu về thở không khí (ý đúng hiển nhiên, nhưng nguồn không nói) |
| 6 · `explore_savanna` | Lions here sleep most of the day. | nationalzoo lion, natgeo african-lion | cả hai trang **không** nói sư tử ngủ phần lớn ngày |
| 4 · `explore_crane` | Cranes dance and jump in the swamp! | savingcranes.org, sarus-crane | trang nói tiếng kêu, nơi sống, bảo tồn; **không** có múa, nhảy |

(`explore_crab` trùng với LC1: link cũ 404 **và** bản sống không nói đúng ý.)

Đề nghị: content-editor đổi sang trang có câu đỡ (NOAA/NPS/USGS/Smithsonian/Britannica đều được), hoặc đổi câu `fact` sang điều mà nguồn có nói. Không cần sửa khoa học.

### Nên sửa

1. **EN và VI không cùng nội dung ở ba câu** (bé ở chế độ "English" nghe thiếu ý mà câu hỏi cần):
   - bài 2 · `explore_seal`: EN "Under the ice, seals breathe at small holes." không có ý "**bơi** dưới lớp băng" mà q4 ("Which one swims under the ice to eat?") cần; VI có. Đề xuất EN kiểu "Seals swim under the ice between breathing holes." (8 từ).
   - bài 4 · `explore_crab`: VI thêm "Khi nước lên" mà EN không có, và đúng mệnh đề đó là chỗ nguồn không chứng minh (LC2). Bỏ "khi nước lên" là xong cả hai.
   - bài 6 · `explore_savanna`: VI "Sư tử **sống ở đây** và ngủ gần như suốt ngày", EN chỉ "Lions here…". q6 (`lions_live_in_jungle`) cần ý "sư tử sống ở đồng cỏ"; EN đỡ được nhờ chữ "here" nhưng yếu hơn VI.
2. **Hai câu `fact` lặp ý chính của chính bài** (TEMPLATE luật 4 cấm lặp ý chính): bài 7 · `explore_sahara` ("At night, the sand can get cold." ≈ ý chính hai "Days are hot. Nights can be cold.") và bài 7 · `explore_fennec` ("It sleeps under the sand all day." ≈ ý chính ba "Some animals hide from the sun all day."). Hiểu được vì ý trước nằm ở `examples` và ý chính chỉ đọc ở Tổng kết (sau Quiz), nhưng nên ghi ngoại lệ này vào TEMPLATE như đã ghi ngoại lệ `examples`, hoặc đổi câu.
3. **`fact` ô Giraffe gần `fact` thẻ thưởng** (câu hỏi mở 1): "A giraffe is even taller than an elephant." với thẻ "It is the tallest animal on land." Máy chỉ bắt trùng y hệt nên không cảnh báo. Tôi nghiêng theo đề xuất của content-editor: đổi `fact` của thẻ hươu cao cổ, giữ `fact` ô Học vì q4 cần. Quyết định thuộc PM.
4. **Ghi chú `>` trong bài còn nói `examples` dạy trước câu hỏi**, nay sai thực tế và sẽ dẫn nhầm các lô sau: `08-moi-con-vat-mot-noi-song.md:133` ("Chữ dạy trước cho Quiz: ví dụ hai ô Cold…" liệt kê ví dụ cho q1–q5), `:388`, `:438`; `04-rung-ngap-man-va-dam-lay.md:162`, `:340`.
5. **Code, ios-dev — trang có thể kẹt khoá nếu view biến mất rồi hiện lại.** `ExplorerLearnStep.onAppear` khi `gate` đã có chỉ gọi `gate.attach()` rồi `return` (`ExplorerLearnStep.swift:88–96`), còn `detach()` đã huỷ hẹn giờ mốc an toàn và gỡ observer (`LearnListenGate.swift` `LearnGateDriver.detach`). Nếu lượt phát kết thúc trong lúc rời observer thì `finished` mất, trang vẫn `isLocked`, **không còn hẹn giờ nào** → nút → khoá cho tới khi bé tự lùi một trang rồi tới lại. Hôm nay khó gặp (xuống nền không gọi `onDisappear`), nhưng đây đúng loại "kẹt bé" mà A7 muốn tránh. Đề xuất: trong `attach()`/`onAppear`, nếu `session.learnGate.isLocked` và `speech?.speaking != page.utteranceID` thì mở cổng (hoặc gọi lại `show`).
6. **Code, ios-dev — bất kỳ lượt phát nào khác cũng mở khoá.** `LearnListenGate.handle` xử lý `.interrupted(next:)` với `next` không thuộc trang là `.stoppedOutside` → mở (`LearnListenGate.swift`, nhánh `case .interrupted(let next)`). Hiện trên trang nhóm chỉ có loa lớn và chip VI nên không lách được, nhưng chỉ cần sau này thêm một nút nói gì đó trên màn Học là khoá tự mở. Chặt hơn: chỉ mở khi `next == nil`, còn `next` lạ thì giữ khoá và để mốc an toàn lo.
7. **Code, ios-dev — `.simultaneousGesture` cho vuốt** (`ExplorerLearnStep.swift`, chỗ `DragGesture(minimumDistance: Tokens.Space.s20 * 2)`): kéo ngang bắt đầu **từ trong một nút** (loa lớn, chip VI, thẻ ảnh) nay cũng lật trang, trước đây `.gesture` nhường cho nút. Bé 5–7 hay quẹt tay khi chạm. Nên giới hạn vùng nhận vuốt, hoặc dùng `highPriorityGesture` chỉ trên nền trang.

### Góp ý

- `fact` nói thứ không có trong ảnh ở hai ô: bài 3 · `explore_vietnam` ("Some roots here are taller than you!", ảnh là "Tall trees in a thick forest", không thấy rễ) và bài 7 · `explore_oasis` (cá, ảnh là "Palm trees in the desert"). Không trái ảnh nên không phạm luật, nhưng mất nửa cái hay của P2 (mẩu nằm ngay dưới tranh, thường nói về thứ trong tranh).
- Câu hỏi mở 2 của content-editor (16 câu "từ ví dụ"): tôi soát từng câu, **14 câu có câu hỏi hoặc luật An toàn cần ý đó**. Hai câu chỉ chép ý mà không câu nào hỏi: bài 7 · `explore_sahara` (đêm lạnh) và bài 8 · `explore_cold` (Nam Cực lạnh hơn Bắc Cực). Cả hai vẫn là ý chính của bài nên giữ được; nếu muốn đúng tinh thần "bất ngờ" thì đây là hai chỗ đổi trước.
- Bài 7 · `explore_camel` "như một hộp cơm mang theo": hợp bé 5–7, không gây hiểu sai (q6 cần ý "mỡ, không phải nước"). Tôi thấy đạt; chỉ lưu ý mỡ là "đồ ăn để dành" chứ không phải cơm — bản VI đang nói đúng mức.
- Bài 3 · `explore_ground` có dấu hai chấm giữa câu ("như muốn nói:"): clip VI dài nhất của lô 0 (5,5 s) nhưng cả trang vẫn 9,5 s. Nghe thử rồi quyết.
- `fact` ô Hot and wet bài 8 ("Rainforests have the most kinds of land animals.") so với nguồn National Geographic Education ("hơn một nửa số loài thực vật và động vật của thế giới") là **khớp một phần** — nguồn không tách riêng "trên cạn". Câu vẫn đúng; thêm một nguồn nói rõ "land animals" thì chắc hơn.
- `fact` ô Shallow water bài 5: NOAA "How far does light travel in the ocean?" nói vùng có ánh sáng tới 200 m, không nói "tới lớp cát" — khớp một phần, suy ra được. Chấp nhận.

### Chưa kiểm

- **21 link trả 403 với máy** (Cloudflare chặn bot, nhiều khả năng mở được bằng trình duyệt): 17 trang Britannica, `ocean.si.edu`, `fws.gov` (hải mã), `worldwildlife.org` (cá heo sông), `polarbearsinternational.org` (lỗi giao thức). Chín câu `fact` **chỉ** có nguồn loại này nên tôi chưa đối chiếu được: bài 1 · Polar bear, Arctic fox, Walrus; bài 2 · Icy land; bài 3 · Rainforest in Vietnam, The Amazon; bài 4 · Swamp (USGS NAAMP trả 405); bài 7 · Sahara; bài 8 · Hot and dry. Người duyệt mở bằng trình duyệt.
- **Nghe clip VI**: phiên này không có loa. Máy tự kiểm (TTS) còn đánh dấu **5 clip `fact`** và **1 câu chính mới**; tôi cắt sẵn chúng cùng 5 clip content-editor muốn nghe (A-ma-dôn, đước, xavan, dấu hai chấm, câu chính bài 3) vào `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-nghe-vi/` (11 file + `README.txt` ghi câu chữ):

  | File | Câu | Máy nghe ra |
  | --- | --- | --- |
  | `01-bai1-explore_fox-fact.m4a` | Đôi tai nhỏ và bàn chân đầy lông cũng giúp cáo giữ ấm. | "đôi **tay** nhỏ…" |
  | `02-bai2-explore_seal-fact.m4a` | Hải cẩu bơi dưới lớp băng, rồi ngoi lên thở ở những lỗ nhỏ. | "**hải cậu**… **ngồi** lên thở…" |
  | `03-bai6-explore_giraffe-fact.m4a` | Hươu cao cổ còn cao hơn cả con voi. | "**hưu / hư** cao cổ…" |
  | `04-bai7-explore_camel-fact.m4a` | Bướu lạc đà chứa mỡ, như một hộp cơm mang theo. | "**bú** lạc đà chứa mỡ…" |
  | `05-bai7-explore_fennec-fact.m4a` | Cả ngày, cáo fennec ngủ trong hang dưới cát. | "cáo **phê nét**…" |
  | `06-bai7-explore_sahara-sentence.m4a` | Sa mạc Xa-ha-ra rất rộng, rất nóng và rất khô. | "sa mạc **saha ra**…" (câu chính mới) |
  | `07`…`11` | A-ma-dôn · dấu hai chấm ô On the ground · đước · xavan · câu chính mới bài 3 | máy không đánh dấu, content-editor xin nghe |

  Lưu ý: "cáo phê nét" và "sa ha ra" là cách đọc **đúng** của tiếng Việt cho `fennec` và `Xa-ha-ra`; ASR nghe lệch chữ viết chứ chưa chắc giọng sai. Hai chỗ đáng ngờ thật là "hải cậu" (bài 2) và "bú lạc đà" (bài 7).
- **Mọi ca cần máy**: bố cục trang *Hải mã* trên iPhone 16 và iPad, Dynamic Type xxxLarge, ca cuộn khi tranh < 180, VoiceOver, Giảm chuyển động, gói có clip hỏng, "lùi giữa lúc đang đọc rồi tới lại". Phiên này không bật simulator (luật một máy, ios-dev và phiên chính đã chạy một lượt).
- **Cân âm lượng** clip `fact` so với clip câu chính: chưa đo (cần LUFS, không có trong phiên).
- Ảnh của lô 0 (2502 file) và `alt` của ảnh: ngoài phạm vi SK-070.

### ios-dev sửa theo tester (25/11)

Sửa mục 5, 6, 7 của "Nên sửa". Chỉ đổi `apps/ios/`.

**#5: trang kẹt khoá khi màn đi rồi hiện lại.** Thêm `LearnListenGate.resume(speaking:)`, gọi trong `LearnGateDriver.attach()`. `onAppear` của `ExplorerLearnStep` vẫn gọi `attach()` như cũ. Khi trang còn khoá:
- giọng **của trang** (`<id>` hoặc `<id>.second`) vẫn đang phát → giữ khoá và **dựng lại mốc an toàn** (đủ `safetyDelay` tính từ lúc hiện lại), vì `detach()` đã huỷ hẹn giờ cũ. Sự kiện kết thúc sẽ tới qua observer vừa gắn lại;
- bất kỳ trạng thái nào khác (lặng, hoặc đang phát lời khác) → mở khoá với lý do mới `Opening.endedWhileAway`. Không biết lượt phát đã kết thúc hay chưa, nên nghiêng về mở, đúng tinh thần A7.

Quyết định: chọn mở hoặc dựng lại mốc, **không phát lại** trang. Lý do: `onAppear` lần hai cố ý không đọc lại trang; phát lại sẽ đè giọng lên màn vừa quay về (ví dụ sau sheet).

**#6: chỉ mở khoá khi dừng mà không có gì thay chỗ.** Trong `handle`:
- `.interrupted(next: nil)` (`stop()`: app xuống nền, cuộc gọi) → mở (`stoppedOutside`), như cũ;
- `next` là lời của chính trang → để lượt mới quyết định, như cũ;
- `next` là lời khác, kể cả lời của trang khác → **giữ khoá**. Lượt lạ chạy hết cũng không mở (sự kiện không thuộc trang). Chỉ giọng của trang, `stop()` hoặc mốc an toàn mới mở.

Khi lật trang, `open()` chạy trước `autoplay()`, nên sự kiện ngắt của trang cũ không thuộc trang mới và bị bỏ qua như trước.

**#7: vuốt.** Code đã dùng `.simultaneousGesture` từ lượt trước (để trang cuộn khi chữ lớn vẫn lật được), nên kéo ngang bắt đầu trong nút (bong bóng, loa lớn, chip VI) đã lật trang. Tôi giữ nguyên và sửa thêm hai chỗ:
- Logic vuốt tách thành hàm thuần `ExplorerLearnStep.swipeDirection(_:)` và `swipeAction(_:current:pageCount:held:)` để test được:
  - vuốt tới khi khoá → `.hold` (rung, không sang trang), kể cả ở trang cuối;
  - vuốt lùi không bao giờ bị khoá;
  - kéo dọc là cuộn, không phải vuốt.
- Lật trang do vuốt được **hoãn sang lượt main actor kế** (`Task { @MainActor in … }`). Lý do: nếu ngón tay bắt đầu và nhả trong cùng bong bóng rộng, nút có thể vẫn nhận chạm và đọc lại trang **cũ**. Hoãn lại thì lật trang luôn đến sau, giọng trang mới thay giọng cũ, và gate không bị lời của trang cũ giữ khoá (vì #6). Thứ tự chạm nút với vuốt chưa kiểm bằng tay trên máy, xem "Chưa kiểm".

**File đổi**
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/LearnListenGate.swift`: `handle` (#6), `resume(speaking:)` và `Opening.endedWhileAway` (#5), `LearnGateDriver.attach()` dựng lại mốc an toàn, `arm(_:)` tách từ `show`.
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerLearnStep.swift`: `swipeDirection`, `swipeAction`, `swipe`, `shakeHeld`; vuốt hoãn sang lượt kế; chú thích `onAppear`.
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/LearnListenGateTests.swift`: 8 test mới và helper `TimerGate` (hẹn giờ do test bấm nổ).
  - #6: `anotherPlayInThePagesPlaceKeepsItHeld`, `anotherPlayThroughThePlayerLeavesItToTheSafetyDelay`.
  - #5: `resumeKeepsWaitingOnlyForThePagesOwnVoice`, `endMissedWhileAwayOpensOnReturn` (giọng hết lúc màn vắng → quay lại thì mở), `returnWhileStillReadingKeepsWaiting`, `returnRearmsTheSafetyTimer` (hẹn giờ cũ đã huỷ không mở, hẹn giờ mới mở).
  - #7: `swipeDirection`, `swipeForwardWaitsBackNever`.

**Test (iPhone 16 `3E0435D8`, có hẹn giờ tự dừng)**
- Lượt unit đầu **không chạy tới test**: `BUILD FAILED` ở file test mới (`NSLock.lock()` không dùng được trong ngữ cảnh async, Swift 6). Tôi đổi sang `withLock`, kiểm biên dịch bằng `build-for-testing` trên `generic/platform=iOS Simulator` (không cần máy), rồi chạy unit **một lần**.
- Unit (`-skip-testing:ScienceKidsUITests`): `** TEST SUCCEEDED **`, 479 test Swift Testing trong 9 bộ (98, 61, 29, 19, 55, **154**, 23, 22, 18). Bộ LessonPlayer tăng từ 146 lên 154 test, 8 test mới đều pass.
- UI `SK047FlowUITests/testLearnWaitsForTheVoice` (không có cờ): `** TEST SUCCEEDED **`, 103 s.
  - Trang 1 khoá **10,4 s** rồi mở.
  - Chạm và vuốt khi đang khoá không sang trang.
  - Lùi rồi tới sang trang 2 ngay.
- Đã tắt simulator.

**Chưa kiểm**
- Trên máy, ca màn Học đi rồi hiện lại (#5): app hiện không có đường nào gọi `onDisappear` giữa Học, nên ca này chỉ kiểm bằng unit test.
- Vuốt bắt đầu trong bong bóng hoặc loa rồi nhả trong nút: chưa thử bằng tay xem nút có còn nhận chạm không. Dù nút có nhận thì thứ tự đã được hoãn như trên. UI test hiện chỉ vuốt từ giữa màn (`app.swipeLeft()`).

**Cho tester:** chạy lại `LearnListenGateTests`. Trên máy, thử vuốt trái bắt đầu từ bong bóng, từ loa 72 và từ chip VI, cả khi đang khoá lẫn khi đã mở:
- đang khoá: không sang trang, nút → rung;
- đã mở: sang trang và nghe giọng trang mới, không nghe lại trang cũ.

### Content-editor sửa theo tester (25/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Chỉ sửa trong `content/`. Không chạy lệnh: phiên chính chạy `validate`, TTS, build. Nguồn mới lấy từ file nguồn của agent có web (mỗi link đã mở bằng WebFetch). Phiên này không có công cụ mạng nên không tự mở lại link.

**Câu đổi** (đếm từ EN theo cách đếm của `sentence`)

| Bài · chỗ | Trước (EN · VI) | Sau (EN · VI) | Lý do |
| --- | --- | --- | --- |
| 2 · `explore_seal` `fact` | Under the ice, seals breathe at small holes. · Hải cẩu bơi dưới lớp băng, rồi ngoi lên thở ở những lỗ nhỏ. | Seals swim under ice, then breathe at holes. (8) · Hải cẩu bơi dưới lớp băng, rồi tìm lỗ trên băng để thở. | Nên sửa 1: EN thiếu ý "bơi dưới băng" mà q4 cần. VI bỏ "ngoi" (máy nghe thành "ngồi"). |
| 3 · `explore_vietnam` `fact` | Some roots here are taller than you! · Ở đây có cây mọc rễ cao hơn cả em. | Gibbons here sing loud songs in the morning. (8) · Vượn ở đây hát vang vào buổi sáng sớm. | Quyết định 2: không có nguồn mở ưu tiên cho rễ bạnh. Viết "in the morning" thay "every morning" vì vượn không hát mọi ngày (ngày mưa có thể không hát). |
| 4 · `explore_crab` `fact` | It closes its hole with a mud door. · Khi nước lên, còng lấy bùn đóng kín cửa hang. | At high tide, it shuts its hole. (7) · Khi nước triều lên, còng đóng kín cửa hang. | Quyết định 3: EN và VI cùng ý triều, đúng trang NPS. Bỏ "bùn" ở cả hai để EN giữ ≤ 8 từ. "Tide" không phải khái niệm mới: câu w2 cùng bài vừa ôn "The sea comes into the mangrove forest." |
| 6 · `explore_savanna` `fact.vi` | Sư tử sống ở đây và ngủ gần như suốt ngày. | Sư tử ở đây ngủ gần như cả ngày. (EN giữ "Lions here sleep most of the day.") | Nên sửa 1: bỏ "sống ở đây" mà EN không có. q6 vẫn đỡ được nhờ "here" · "ở đây" (đồng cỏ xavan của ô). |
| 6 · thẻ `giraffe_card` `fact` (bài 6 và bảng Thẻ thưởng ở `_topic.md`) | It is the tallest animal on land. · Hươu cao cổ là con vật cao nhất trên cạn. | Its long tongue grabs leaves like a hand. (8) · Cái lưỡi dài của hươu cao cổ cuốn lá như một bàn tay. | Nên sửa 3: không còn gần trùng `fact` ô Giraffe ("taller than an elephant", ô giữ vì q4 cần). Câu so với bàn tay em, nối với `tag` "Eats from the treetops". |
| 7 · `explore_oasis` `fact` | Tiny fish can live in some oasis ponds. · Ở vài hồ nước trong ốc đảo có cả những chú cá nhỏ. | Its water comes from deep under the ground. (8) · Nước ở ốc đảo đến từ sâu dưới lòng đất. | Quyết định 2. Viết "Its water" ("Its" là ốc đảo của ô) thay "Oasis water", cho tự nhiên và hợp kiểu các `fact` khác ("It sleeps…", "Its hump…"). |

Không đổi `sentence`, ý chính, Khởi động, Chơi hay Quiz.

**Clip cần sinh lại: 11 clip (5 EN, 6 VI)**
- EN và VI: bài 2 `explore_seal` `fact`; bài 3 `explore_vietnam` `fact`; bài 4 `explore_crab` `fact`; bài 6 `giraffe_card` `fact`; bài 7 `explore_oasis` `fact`.
- Chỉ VI: bài 6 `explore_savanna` `fact.vi`.
- Clip cũ của 6 câu trước không còn dùng. Clip VI "hưu cao cổ… cao nhất trên cạn" mà máy đánh dấu nay bỏ. Tên "hải cẩu" vẫn có ở clip mới của bài 2 (ASR từng nghe thành "hải cậu"), nên cần nghe lại.
- Thời lượng ước lượng (chưa đo): bài 3 · Rainforest in Vietnam EN thêm một từ, khoảng 8,6 s, VI ngắn hơn. Các trang khác bằng hoặc ngắn hơn bản cũ. Mọi trang vẫn dưới 12 s; phiên chính đo lại sau `tts`.

**Bảng hệ quả cho các câu đổi** (đã rà Khởi động, Chơi, Quiz của 8 bài, và các dòng `>` nhắc tới câu cũ)
- Cá ở hồ ốc đảo: không câu nào dùng. q3 bài 7 dựa vào câu chính ("water") và gợi ý "cây cần nước".
- Rễ bạnh: không câu nào dùng. Ý rễ chỉ còn ở `image.brief` và ghi chú designer (ảnh Cát Tiên), không phải chữ bé nghe.
- Vượn hát: không lộ đáp án q4 bài 3 ("cần cây cao để sống"), vì câu không nói vượn sống trên cao. Gần câu ví dụ của từ `gibbon` ("A gibbon calls loudly in the morning."), nhưng từ vựng đến sau, nên chỉ nhắc lại ý, không làm mất bất ngờ. Bé nay gặp tên con vượn ngay ở Học, trước kệ Chơi và q4.
- Còng: không câu nào dựa vào "nắp bùn". Hải cẩu: q4 bài 2 nay có đủ ý ở cả EN. Sư tử: q6 bài 6 vẫn đạt. Thẻ hươu cao cổ: không câu nào dựa vào `fact` thẻ.

**Nguồn: 22 dòng `[CẦN KIỂM]` đã thay** (LC1 7, LC2 7, 9 câu chưa kiểm; ô `explore_crab` có ở cả LC1 và LC2 nên tính một lần)
- Mỗi dòng ghi "Nguồn (đã mở 25/11)", rồi tổ chức, tên trang, link, và một câu ngắn trang nói gì.
- Bỏ link hỏng, link chặn máy (Britannica, WWF, USFWS, Polar Bears International), và trang không nói đúng ý.
- Ngoại lệ: ô `explore_seal` không thuộc 22 câu, giữ trang Úc (tester mở được), Britannica ghi "máy không mở được".
- Năm câu ghi **"Nguồn đỡ một phần: …"** theo Quyết định 8: bài 1 Arctic fox, bài 2 Food in the sea, bài 5 Coral reef, bài 6 Giraffe, bài 8 Hot and dry.
- Ở câu bài 2 Food in the sea, dòng "đỡ một phần" ghi thêm: trang SeaWorld là của thuỷ cung, không phải cơ quan khoa học, và nói riêng chim Adélie.
- Thêm một câu ngoài năm câu trên cũng ghi "đỡ một phần": bài 3 Vietnam (câu vượn mới). Trang nói về vượn má trắng, còn ảnh chụp ở Cát Tiên, nơi có vượn đen má vàng cùng chi.
- `fact` mới của thẻ `giraffe_card` **chưa có nguồn đã mở**. Tôi đề xuất hai trang (San Diego Zoo và National Geographic "Giraffe"), đã mở được nhưng chỉ cho ý "cao nhất", chưa ai tìm đoạn về lưỡi. Tester hoặc người duyệt cần mở; trang không nói thì báo tôi đổi câu.

**Nên sửa 2 (bài 7 Sahara, Fennec fox): giữ, ghi ngoại lệ.**
- Lý do: ý chính chỉ đọc ở Tổng kết, sau Quiz. Ô Học không còn chỗ nào khác nói "ban đêm lạnh" (ý chính hai) và "trốn nắng cả ngày" (ý chính ba).
- Câu chính Sahara đã đủ 8 từ. Câu chính Fennec phải giữ cho bài 8 q5.
- Đổi sang ý khác thì bé không nghe hai ý chính này trước Tổng kết. File nguồn cũng không có ý thay nào có nguồn.
- Đã ghi ngoại lệ thứ hai vào `content/TEMPLATE.md` luật 4 (lấy hai ô này làm ví dụ) và một dòng `> **Ngoại lệ…**` dưới mỗi ô.
- Nguồn Sahara đổi sang NASA Earth Observatory. Nguồn Fennec (Smithsonian) tester không báo lỗi, giữ.

**Nên sửa 4: ghi chú `>` cũ đã sửa**
- `08-moi-con-vat-mot-noi-song.md`: dòng "Chữ dạy trước cho Quiz" (trước :133) trỏ sang dòng SK-070 và ghi bản cũ không dùng làm mẫu. Sửa ghi chú q1 (trước :388), q2 (trước :438), và thêm q3, q4, q5, ô "In the water" vì cùng lỗi.
- `04-rung-ngap-man-va-dam-lay.md`: ghi chú ô Swamp (trước :162), món Egret (trước :340), và thêm ô Crane, q5 vì cùng lỗi.
- `02-nam-cuc.md`: thêm ghi chú ô Food in the sea (ví dụ hai cho q4), cùng lỗi.

**TEMPLATE** (`content/TEMPLATE.md`, đoạn `fact`)
- Luật 1: VI cùng nội dung với EN. Bỏ câu cũ "VI được thêm vài chữ (khi nước lên)".
- Luật 3: link phải mở được và trang phải nói đúng ý; ghi "đã mở <ngày>"; trang chặn máy chỉ làm nguồn phụ; cách ghi "Nguồn đỡ một phần".
- Luật 4: ngoại lệ thứ hai (ý chính chỉ có ở `examples`).
- Luật 5: đổi ví dụ "rễ cao hơn em" sang ví dụ thẻ sếu. Ví dụ "Đạt" dùng nguồn Alaska Department of Fish and Game.

**File đã sửa:** `content/explorer/noi-song-tren-trai-dat/01-bac-cuc.md`, `02-nam-cuc.md`, `03-rung-mua-nhiet-doi.md`, `04-rung-ngap-man-va-dam-lay.md`, `05-bien-va-dai-duong.md`, `06-dong-co-xavan.md`, `07-sa-mac.md`, `08-moi-con-vat-mot-noi-song.md`, `_topic.md` (ghi chú 25/11, dòng "Chữ cần dạy trước", bảng Thẻ thưởng), `content/TEMPLATE.md`.

**Còn chưa chắc**
- Nguồn cho `fact` mới của thẻ hươu cao cổ (xem trên).
- "Lưỡi … như một bàn tay": người chuyên môn xác nhận cách so này chấp nhận được (lưỡi cầm nắm được).
- Chữ "here" ở câu vượn đúng cho cả vượn má trắng lẫn vượn đen má vàng không (người chuyên môn).
- Bảng "Ba mươi hai câu `fact`" ở mục Content-editor phía trên còn chữ cũ của 5 câu. Tôi không sửa bảng đó (giữ làm lịch sử); bản đúng là bảng "Câu đổi" ở đây.

## Tester vòng 2 (25/11)

Chỉ soi lại chỗ đã sửa theo báo cáo vòng 1. Không chạy simulator, không `xcodebuild`, không sửa `content/` hay code, không commit.

Đã chạy: `curl` **40 link** trong các dòng `[CẦN KIỂM]` của `fact` + link thẻ hươu cao cổ, và **đọc nội dung từng trang mở được** (không chỉ xem mã trạng thái); `node tools/content-cli/src/cli.ts validate content`; `afinfo` trên gói mới; đối chiếu log `tts-sk070b.log`; đọc diff `LearnListenGate.swift`, `ExplorerLearnStep.swift`, `LearnListenGateTests.swift`.

### Đạt

**Nguồn (LC1, LC2, 9 câu chưa kiểm vòng 1) — hết link chết.**
- 40 link: **38 trả 200**, 2 còn lại là Britannica (403) và cả hai chỉ là **nguồn phụ** đã ghi rõ "máy không mở được" (bài 2 ô Seal, bài 8 ô Hot and wet), mỗi câu đều có một nguồn mở được đi kèm. Không còn 404 nào.
- Tôi mở nội dung và tìm được câu đỡ cho **tất cả** các câu vòng 1 báo thiếu. Trích đúng chỗ:

  | Bài · ô | Trang | Câu trong trang | Kết |
  | --- | --- | --- | --- |
  | 1 · Polar bear, 2 · Icy land | WHOI Polar Discovery | "polar bears are only found in the Arctic and penguins only in the Antarctic" (AAD: "Penguins are only found in the Southern Hemisphere") | khớp |
  | 1 · Arctic fox | Columbus Zoo | "small ears that are heavily lined with fur and a short nose, both of which help keep heat inside its body"; "Its paws are covered in dense fur during winter" (NGK: "These foxes have small ears. That reduces heat loss") | khớp (xem Nên sửa 4) |
  | 1 · Walrus | Alaska Dept. of Fish and Game | "Walruses use their tusks to help pull themselves onto rocks or ice" | khớp |
  | 2 · Huddle | WHOI | "Emperor penguins slide around on their bellies or 'toboggan'" | khớp |
  | 2 · Food in the sea | SeaWorld | "an Adélie penguin can accelerate enough to leap as high as 3 m out of the water onto an ice floe" | khớp, nguồn thương mại (đã ghi "đỡ một phần") |
  | 2 · Seal | AAD Weddell seal | "Because Weddell seals breath air and live under the fast-ice, they must breath through cracks and holes" — đỡ cả hai ý của câu mới (bơi dưới băng + thở ở lỗ) | khớp |
  | 3 · Rainforest in Vietnam | Wisconsin PIN | "The morning duet occurs at dawn and is a long, loud … song"; "northwestern Vietnam" | khớp (loài: đã ghi "đỡ một phần") |
  | 3 · The Amazon | National Geographic | "The pink river dolphins of the Amazon…"; "males can be pink" | khớp |
  | 4 · Swamp | NPS Everglades | "routinely serenade the landscape with a loud and unusual chorus"; cóc "belting out a loud trill in the night" | khớp |
  | 4 · Fiddler crab | NPS Fort Matanzas | "Even when high tides inundate the crab colony, the crabs retreat to their burrows and plug them up with mud" | khớp |
  | 4 · Crane | ICF "Field Guide to Crane Behavior" (PDF, đọc bằng `pdftotext`) | "Dancing: Elaborate series of displays including bowing, arching, stick-tossing, and jumping" | khớp |
  | 5 · Coral reef | NOAA Fisheries + NOAA Sanctuaries | "They even sleep underwater." + "forage around coral reefs … occasionally resting under ledges or in holes" | khớp khi ghép hai trang (đã ghi "đỡ một phần") |
  | 5 · Open sea | NOAA Fisheries | "Whales and dolphins still need to breathe air" | khớp |
  | 6 · Savanna | San Diego Zoo | "Much of a lion's life is spent sleeping and resting… long bouts of lying around that total up to 21 hours!" | khớp |
  | 6 · Dry season | NatGeo + ElephantVoices | "During the dry season, elephants are also able to dig into the soil to expose underground springs" + "dig a well to access water beneath the surface of **sandy riverbeds**" | khớp, gồm cả chữ "sand" · "cát" |
  | 6 · Herd | NASA Earth Observatory | "following the rains and the lush grasses they help sprout" | khớp |
  | 6 · Giraffe | NatGeo + SDZ | "Giraffes are the world's tallest mammals" / "the tallest land animals" | suy ra (voi cũng là con vật trên cạn); đã ghi "đỡ một phần" — chấp nhận được |
  | 7 · Sahara | NASA Earth Observatory | "from freezing temperatures at night to more than 54.4°C (130°F) during the day" | khớp |
  | 7 · Oasis | NatGeo Education | "irrigated by natural springs or other underground water sources"; "aquifers supply most oases" | khớp |
  | 7 · Camel | San Diego Zoo | "They store fat, not water. The fat becomes an energy source for the camel." | khớp |
  | 8 · Cold | NASA Science for Kids + WHOI | "The South Pole is a lot colder than the North Pole." | khớp |
  | 8 · Hot and dry | San Diego Zoo polar bear | lông hai lớp giữ ấm, gấu "sometimes overheat" ngay ở Bắc Cực | suy ra, đã ghi "đỡ một phần" — chấp nhận được |
  | thẻ 6 · `giraffe_card` | Giraffe Conservation Foundation | "a prehensile tongue that works like a hand — reaching between the spikes, wrapping a branch, and stripping precisely the leaves it wants" | **khớp**, không còn là "chưa có nguồn đã mở" |

- Sáu câu ghi "**Nguồn đỡ một phần**" đều ghi đúng phần nào là suy ra; tôi chấp nhận cả sáu. Không câu nào sai khoa học.

**Câu đổi (5 `fact` + 1 VI + thẻ)**
- Số từ EN: Seal 8 · Vietnam 8 · Crab 7 · Savanna 7 (không đổi) · Oasis 8 · thẻ Giraffe 8 — tất cả ≤ 8. Không câu nào có con số.
- EN và VI nay cùng nội dung ở cả ba chỗ vòng 1 báo lệch: Seal (EN có "swim under ice"), Crab (EN có "At high tide"), Savanna (VI bỏ "sống ở đây").
- Không trùng `sentence` (máy và mắt), không trùng `fact` thẻ thưởng, không trùng `fact` ô khác. `fact` ô Giraffe và `fact` thẻ hươu cao cổ nay là hai ý khác hẳn (cao hơn voi · cái lưỡi).
- Không lộ đáp án quiz: q3 bài 7 (oasis) và q4 bài 3 (vượn cần cây cao) vẫn phải suy — câu vượn không nói vượn sống trên cao. q4 bài 2 nay nói thẳng "Seals swim under ice", đúng chủ ý B4 (xem Nên sửa 3).
- `validate content`: **0 lỗi**, 152 cảnh báo (toàn `md_needs_check`) — tôi chạy lại.

**Gói mới `508bbcebd470`**
- 32/32 group có `fact`; **toàn gói 2195 tham chiếu asset (audio + ảnh), 0 thiếu file, 0 thiếu dòng manifest**. Clip mới của 5 `fact` + VI Savanna + thẻ hươu cao cổ đều có đủ EN/VI.
- Thời lượng giọng đầu đo bằng `afinfo`, **32/32 trang vẫn ≤ 12 s**:

  | Trang đổi | EN (tên + câu + `fact`) | VI |
  | --- | --- | --- |
  | 2 · Seal | 1,3 + 2,3 + 3,2 = **6,8 s** (trước 6,7) | 1,2 + 2,9 + 4,8 = **8,8 s** (trước 9,0) |
  | 3 · Rainforest in Vietnam | 2,1 + 3,6 + 3,0 = **8,7 s** (trước 8,2) | 1,9 + 4,6 + 3,1 = **9,5 s** (trước 9,8) |
  | 4 · Fiddler crab | 1,6 + 2,5 + 2,5 = **6,7 s** | 1,2 + 2,3 + 3,7 = **7,1 s** (trước 7,4) |
  | 6 · Savanna | 1,5 + 3,0 + 2,6 = **7,1 s** | 1,8 + 3,7 + 3,0 = **8,4 s** (trước 9,3) |
  | 7 · Oasis | 1,6 + 2,8 + 2,8 = **7,1 s** | 1,1 + 2,8 + 3,2 = **7,1 s** (trước 8,2) |
  | thẻ 6 · hươu cao cổ | 3,0 s | 4,5 s |

  Dài nhất cả lô: EN 8,7 s (bài 3 · Rainforest in Vietnam, trang vừa đổi), VI 9,9 s (bài 7 · Sahara, không đổi). Mốc an toàn thật 9,3–12,9 s, chưa chạm trần 25 s.

**Code (ios-dev)**
- **#6 đúng:** `handle` nay chỉ mở khi `.interrupted(next: .none)`; `next` lạ (lời khác, hay lời trang khác) thì `break`, giữ khoá; mốc an toàn lo phần còn lại. Lật trang vẫn không mở nhầm vì `open()` chạy trước `autoplay()` và `guard page.owns(end.id)`.
- **#5 đúng:** `resume(speaking:)` + `arm(page)` trong `attach()`. Giọng của trang còn phát → giữ khoá và dựng lại hẹn giờ; lặng hoặc đang phát lời khác → mở `endedWhileAway`. Không phát lại trang (đúng quyết định đã ghi). Ca "màn đi rồi về nhiều lần" chỉ dời mốc an toàn, không kẹt, vì observer đã gắn lại và `finished` vẫn mở được.
- **#7 đủ dùng:** `swipeDirection` / `swipeAction` là hàm thuần, vuốt tới khi khoá → `.hold` (rung, không sang trang) kể cả ở trang cuối; vuốt lùi không bao giờ khoá; kéo dọc không lật. Hoãn lật trang sang lượt main actor kế là cách xử lý hợp lý cho ca "vuốt bắt đầu trong nút".
- 8 test mới phủ đúng ba ca (`anotherPlayInThePagesPlaceKeepsItHeld` có cả ca "lượt lạ chạy hết cũng không mở"; `endMissedWhileAwayOpensOnReturn`; `returnRearmsTheSafetyTimer` kiểm hẹn giờ cũ đã huỷ). `LearnListenGateTests` nay 29 `@Test`.

**Ghi chú `>` (Nên sửa 4 vòng 1): 5 dòng tôi nêu đã sạch** — `08:133` nay trỏ sang dòng SK-070 và nói rõ bản cũ không dùng làm mẫu; `08:388`, `08:438`, `04` (ô Swamp, món Egret) đều ghi thêm "từ SK-070 app không đọc `examples`". `TEMPLATE.md` đã có luật 1 (EN và VI cùng nội dung), luật 3 (link phải mở được và nói đúng ý; cách ghi "đỡ một phần"), luật 4 ngoại lệ hai, luật 7 (câu nói điều ảnh không thấy thì ghi một dòng `>`). Hai ô Sahara, Fennec fox có dòng `> **Ngoại lệ ghi ở TEMPLATE**`.

### Lỗi chặn

Không có.

### Nên sửa

1. **Bài 3 ô Rainforest in Vietnam vượt ngân sách chữ in 15 từ** (TEMPLATE luật 8, chính luật content-editor vừa viết): câu chính 8 từ ("Vietnam has rainforests. They are hot and rainy.") + `fact` 8 từ ("Gibbons here sing loud songs in the morning.") = **16 từ**, trang duy nhất của lô vượt; cũng là trang EN dài nhất (8,7 s). Chữ không bị cắt (luật vừa màn co ảnh rồi cuộn), nên không chặn. Sửa một từ là xong, ví dụ "Gibbons here sing loudly in the morning." (7 từ → 15). Bản đề xuất trong file nguồn là "…every morning." (7 từ); bản vào bài thành "in the morning" (8 từ).
2. **Câu `fact` vượn gần trùng câu ví dụ của từ `gibbon` trong cùng bài**: `fact` "Gibbons here sing loud songs in the morning." · "Vượn ở đây hát vang vào buổi sáng sớm." và ví dụ từ vựng "A gibbon calls loudly in the morning." Bé nghe hai câu gần như cùng một ý trong một bài (Học trang 1 và trang "Từ mới"). Content-editor đã cân nhắc và ghi lại, nhưng đổi ví dụ từ vựng sang ý khác (ví dụ đu cành) thì bài đỡ lặp. Ưu tiên thấp.
3. **q4 bài 2 nay gần như nhắc lại `fact`**: câu hỏi "Which one swims under the ice to eat?" (DOK 2) với `fact` "Seals swim under ice, then breathe at holes." ở cả EN lẫn VI. Đúng chủ ý B4 (bé phải nghe được ý), nhưng câu DOK 2 thành nhớ lại. Nếu muốn giữ độ khó: đổi gợi ý hoặc đổi câu hỏi sang so thân hình. Ưu tiên thấp, PM quyết.
4. **Hai dòng "Nguồn đỡ một phần" chặt hơn cần thiết**: bài 1 ô Arctic fox — trang Columbus Zoo **nói thẳng** "small ears that are heavily lined with fur and a short nose, both of which help keep heat inside its body", nên ý "tai nhỏ, chân lông giữ ấm" không còn là suy ra; có thể bỏ chữ "đỡ một phần" (hoặc giữ cho phần bàn chân). Không ảnh hưởng bé.
5. **Ghi chú `>` cũ còn sót** (không phải chữ bé nghe, nhưng sẽ dẫn nhầm lô sau — cùng loại với Nên sửa 4 vòng 1):
   - dòng mở bài còn ghi misconception được sửa "ở ví dụ ba/một ô Học": `01-bac-cuc.md:23`, `02-nam-cuc.md:24`, `04-rung-ngap-man-va-dam-lay.md:24`, `06-dong-co-xavan.md:23`, `07-sa-mac.md:23` (nay ý đó nằm ở `fact`);
   - `06-dong-co-xavan.md:150` "Mùa mưa chỉ nói bằng lời ở ví dụ ba" (ý mùa mưa nay ở `fact` ô Herd);
   - `06-dong-co-xavan.md:516` "Giải thích đúng nhắc lại ví dụ ba ô Savanna";
   - `07-sa-mac.md:571` "ví dụ một của ô là phán quyết" (nay là `fact`).
6. **Luật 7 (ảnh) chưa ghi `>` cho hai câu nói điều ảnh không thấy**: bài 3 ô Rainforest in Vietnam (ảnh không có vượn; dòng `>` hiện chỉ nói về loài vượn ở Cát Tiên) và bài 4 ô Fiddler crab (ảnh không thấy nước triều). Ô Savanna và Oasis đã ghi đúng kiểu.

### Chưa kiểm

- **Nghe clip VI.** Phiên này không có loa. Đã dựng lại `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-nghe-vi/` theo gói mới (15 clip + `README.txt`; đã bỏ clip của câu đã đổi). Trong 6 clip VI mới, máy tự kiểm **còn đánh dấu 2**:
  - `01-bai4-explore_crab-fact.m4a` "Khi nước triều lên, còng đóng kín cửa hang." → máy nghe "khi nước **chiều** lên **cọng** đóng **kính** cửa hang";
  - `02-bai6-reward_card-fact.m4a` "Cái lưỡi dài của hươu cao cổ cuốn lá như một bàn tay." → "**hư** cao cổ" (cùng kiểu lệch "hươu" đã biết).
  - `03-bai3-explore_vietnam-fact.m4a` máy cho là sạch nhưng ASR nghe "**vượng**" — nên nghe cùng lượt.
  - Tin tốt: clip VI mới của bài 2 ô Seal **hết lỗi "hải cậu"** (máy nghe đúng "hải cẩu" cả hai lượt) — vẫn nên nghe xác nhận (`04-…`).
  - Các clip cũ còn đánh dấu không đổi: ô Arctic fox ("đôi tay"), ô Giraffe và câu chính ô Giraffe ("hưu"), ô Camel ("bú lạc đà"), ô Fennec fox và thẻ fennec ("cáo phê nét" — đọc đúng, ASR lệch chữ viết), câu chính ô Sahara ("saha ra").
- **Chạy lại `LearnListenGateTests`** như ios-dev đề nghị: không chạy, vì luật một máy và yêu cầu "không chạy simulator". Tôi chỉ đọc test và code. Số của ios-dev (479 test, `TEST SUCCEEDED`, một lượt) chưa được tôi kiểm chứng lại.
- **Vuốt trái bắt đầu từ bong bóng, loa 72, chip VI** (ca ios-dev để lại): cần máy. Đọc code thì ca xấu nhất là lời trang cũ phát đè rồi trang mới im tới mốc an toàn (~10 s) — không kẹt, nhưng bé có thể thấy trang mới "câm". Nên thử tay khi có máy.
- **Bố cục trang bài 3 ô Rainforest in Vietnam với 16 từ** (xem Nên sửa 1) trên iPhone 16 và ở cỡ chữ lớn: chưa xem trên máy.
- Cân âm lượng clip mới so với clip cũ: chưa đo (cần LUFS).
- Hai link Britannica còn lại (nguồn phụ): người duyệt mở bằng trình duyệt.

## Phiên chính sau tester vòng 2 (25/11, PM ghi hộ)

- **Nên sửa 1 đã sửa:** bài 3 ô `explore_vietnam`, `fact.en` thành "Gibbons here sing loudly in the morning." (7 từ; chữ in câu chính + `fact` = 15 từ, đạt luật 8). `fact.vi` giữ nguyên. `validate`: 0 lỗi.
- Đang đóng gói lại (lượt `final070c`, chạy nền) để sinh clip EN cho câu này. Clip VI không đổi, nên danh sách nghe `sk070-nghe-vi/` vẫn đúng.
- Thẻ hươu cao cổ: phiên chính đã ghi nguồn Giraffe Conservation Foundation vào bài; tester vòng 2 xác nhận khớp.
- Chạy thử trên iPhone 16 một lần, với gói lô 0 đầu tiên (mục "Phiên chính: đóng gói lô 0, chạy thử"). Sau lượt đó chỉ đổi chữ và clip của 7 câu, cộng 3 sửa code (#5, #6, #7 của tester vòng 1) đã có unit test và UI test xanh (479 unit, `testLearnWaitsForTheVoice`). Không chạy thử lại, theo luật "chạy một lần".

## Nghiệm thu PM lô 0 (25/11)

Chế độ auto (Duy 17/11, 22/11): PM chốt theo khuyến nghị, ghi vào "Quyết định đã ghi" (15–20); việc thuộc Duy ở "Câu hỏi còn mở" (6), không chặn.

**Kết luận: lô 0 done (chờ Duy commit / Duy xem).** Ticket vẫn `in_progress` cho lô 1–4. Điều kiện: lượt `final070c` báo `check-pack` OK. Nếu lỗi, lô 0 quay về `review` và phiên chính ghi lỗi vào đây.

### 1. Tiêu chí (lô 0: 29 tiêu chí, không tính dòng "Các lô 1–4")

**23/29 đạt.** 6 chưa tick: không cái nào là lỗi đã thấy. Chúng cần máy thật hoặc thao tác tay mà lượt chạy thử lô 0 chưa làm. Lô 1 không phải chờ 6 tiêu chí này.

| # | Tiêu chí (rút gọn) | Kết | Bằng chứng |
| --- | --- | --- | --- |
| 1 | *Bắc Cực* trang 1 khoá, chạm/vuốt không sang, nghe xong thì mở | đạt | Phiên chính trên iPhone 16 (chạm → khi chưa nghe: đứng yên; dải 3 ô; xong thì đỏ son). UI test `testLearnWaitsForTheVoice`: khoá 10,4 s, chạm và vuốt không sang; *Bắc Cực* trang 1 cũng khoá |
| 2 | ← về trang 1 được; tới lại sang ngay | đạt | UI test (lùi rồi tới sang trang 2 ngay); phiên chính (trang đã nghe thì đỏ ngay) |
| 3 | Bấm loa giữa chừng thì vẫn khoá tới khi lượt mới hết | đạt (unit) | `replayRestartsTheWait`; tester đọc code `interrupt(next: cùng id)` |
| 4 | Cả hai chờ EN; Tiếng Việt chờ VI | đạt | Cả hai trên iPhone 16; `bothWaitsForEnglishOnly`, `vietnameseWaitsForVietnamese` |
| 5 | VoiceOver: nút bấm được ngay | **chưa tick** | Unit `voiceOverOpensAtOnce` đúng, nhưng chưa thử trên máy, và không có launch argument ép VoiceOver. Duy kiểm trên máy thật |
| 6 | Clip hỏng không kẹt; mốc an toàn ≤ 25 s | đạt | `missingOrBrokenClipsStillEnd`, `safetyDelayOpensAHangingPage`, `safetyDelayNumbers`; mốc thật lô 0 9,3–12,9 s |
| 7 | Xuống nền rồi mở lại: nút bấm được | **chưa tick** | `stoppedFromOutsideOpens` và đường `ScienceKidsApp` → `speech.stop()` đúng (tester đọc code). Chưa thao tác trên máy. Chuyển lượt chạy thử lô 1 |
| 8 | Discoverer chặn; "Từ mới" không chặn; nút Chơi luật cũ | đạt | UI test Discoverer (ảnh `sk070-01`, `-02`); `wordsPageIsNotHeld`; phiên chính thấy "Từ mới" không khoá ở *Bắc Cực*. Chưa mở đúng #10 bài 6, nhưng dùng chung view |
| 9 | Không `word_list`: nút Chơi khoá | đạt (unit) | `lastGroupPageWithoutWordsIsHeld` |
| 10 | Giảm chuyển động: không lắc | **chưa tick** | Code `HeldShake(trigger:reduced:)` bỏ lay khi `reduced` (PM đọc). Chưa có test, chưa thử máy. Chuyển lượt chạy thử lô 1 |
| 11 | Unit máy trạng thái phủ A2, A3, A4, A7 | đạt | 29 `@Test` trong `LearnListenGateTests`; 479 unit `TEST SUCCEEDED` (iPhone 16, một lượt) |
| 12 | Cờ `-SKLearnGateOff` + UI test không cờ, cả hai xanh | đạt | Cờ ở 8 file UI test; `testLearnWaitsForTheVoice` (103 s) và `testDiscovererGoldenFlowWithHintAndRecap` (93 s) xanh |
| 13 | Schema `fact`, fixture, test | đạt | content-schema 176/176, content-cli 430/430 (tester chạy lại) |
| 14 | `validate` báo đúng 4 ca | đạt | Tester thử trên bản chép: `fact_words_en` (dùng 10 từ), thiếu `fact.vi`, `fact_same_as_sentence` báo lỗi đúng dòng; `fact_same_as_reward` chỉ cảnh báo |
| 15 | `tts`, `build`, `check-pack` lô 0 | đạt | Gói `508bbcebd470`: 32/32 `fact`, 2195 tham chiếu asset, 0 thiếu. Câu vượn mới chờ `final070c` (điều kiện ở trên) |
| 16 | Gói cũ, bài không `fact` vẫn chạy | đạt | 600 group, chỉ 32 có khoá `fact`; `factDecodesAndOldContentStillDoes` |
| 17 | *Hải mã* vừa iPhone 16 (Cả hai, Tiếng Việt), iPad | **chưa tick** | Cả hai với gói thật: vừa màn, tranh không nhỏ (phiên chính). Tiếng Việt và xxxLarge mới thấy với fixture (tranh 343, 225 pt ≥ 180). iPad chưa chạy (luật một máy). Tiếng Việt: lượt chạy thử lô 1. iPad: Duy |
| 18 | Utterance đọc `fact`, bỏ `examples` | đạt | `explorerReadsTheFactInsteadOfTheExamples`, `gateWaitsForTheFact` |
| 19 | 32 `fact` + `[CẦN KIỂM]` có link | đạt | Tester vòng 2: 40 link, 38 trả 200. Hai link 403 là nguồn phụ Britannica, đã ghi rõ |
| 20 | `validate` 0 lỗi | đạt | Tester vòng 2; phiên chính sau khi sửa câu vượn |
| 21 | Bảng hệ quả B4; *Bắc Cực* q6 | đạt | Bảng ở mục Content-editor; tester vòng 1 xác nhận q6 |
| 22 | `TEMPLATE.md` có `fact.*` và luật B2 | đạt | Tester vòng 1–2 (luật 1–8, hai ngoại lệ luật 4) |
| 23 | Tester 0 lỗi chặn | đạt | Vòng 1 có LC1, LC2, đã sửa. Vòng 2: không có lỗi chặn |
| 24 | Bảng thời lượng từ clip thật, ≤ 12 s | đạt | 32/32 trang. Dài nhất EN 8,7 s (nay ngắn hơn vì bớt một từ), VI 9,9 s |
| 25 | Canvas D1, D2, spec; PM chọn phương án | đạt | Mục Designer; PM chọn P2 (Quyết định 15) |
| 26 | Unit và UI liên quan, một lượt có hẹn giờ | đạt | 479 unit; `testLearnWaitsForTheVoice` 103 s |
| 27 | Chạy thử đủ kịch bản, có ảnh chụp | **chưa tick** | Đạt phần Cả hai, chặn và mẩu `fact` ở 4 trang. Thiếu: đổi sang Tiếng Việt, mở bài Discoverer, ảnh chụp. Nghe tiếng thật để Duy (simulator không ra loa). Phần thiếu chuyển lượt chạy thử lô 1 |
| 28 | Bản Release lô 0 trên iPhone của Duy | **chưa tick** | Chờ `final070c` và máy của Duy (câu hỏi 6) |
| 29 | PM sửa `technical-plan.md` B4.1, B4.2 | đạt | PM 25/11 (mục 3 dưới) |

Chưa ai kiểm (không phải tiêu chí, ghi để khỏi quên): cân âm lượng clip `fact` (LUFS). Các UI test khác vừa thêm cờ chưa chạy lại (`AudioUITests`, `LessonUITests`, `IPadLayoutUITests`, `SyncUITests`, `SK061SkyRunUITests`); gộp vào lượt "chạy lại cả bộ UI một lần" của SK-060.

### 2. "Nên sửa" còn lại của tester vòng 2 (mục 2–6)

PM chốt theo khuyến nghị phiên chính (Quyết định 19). Cả năm mục làm ở **lượt sửa đầu lô 1** (content-editor), **không đóng gói lại lô 0** vì chúng. Mục 2, 3 đổi chữ đọc nên cần clip mới. Gói #4 đóng lại cùng lượt đóng gói lô 1.

| Mục | Chốt | Cách làm | Clip |
| --- | --- | --- | --- |
| 2 · `fact` vượn gần câu ví dụ từ `gibbon` | Sửa, ưu tiên thấp | Giữ `fact`. Đổi `example` của từ `gibbon` (bài 3) sang ý nhìn thấy trong ảnh, ví dụ "A gibbon has very long arms." · "Con vượn có đôi tay rất dài." Content-editor kiểm câu mới không nói vượn sống trên cây cao, để q4 vẫn phải suy | EN, VI |
| 3 · q4 bài 2 thành câu nhớ lại | Sửa, ưu tiên thấp | Giữ `fact` ô Seal (q4 cần ý này, B4). Viết lại q4 thành câu DOK 2 dựa vào điều thấy trong ảnh, ví dụ chọn con có thân thuôn và chân chèo để bơi, giữ 3 lựa chọn có hình. Không có ảnh hợp thì giữ câu cũ và ghi ngoại lệ bằng dòng `>` | EN, VI (nếu đổi) |
| 4 · dòng nguồn Arctic fox chặt quá | Sửa | Ý "tai nhỏ giữ ấm": ghi khớp (Columbus Zoo nói thẳng). Giữ "đỡ một phần" cho ý "bàn chân lông giữ ấm" | không |
| 5 · ghi chú `>` cũ còn sót | Sửa | 8 chỗ tester liệt kê: `01:23`, `02:24`, `04:24`, `06:23`, `07:23`, `06:150`, `06:516`, `07:571`. Đổi chữ "ví dụ … ô Học" thành chỗ ý đó nay nằm (`fact` hay câu chính). Grep thêm chữ "ví dụ" trong dòng `>` của 8 bài | không |
| 6 · dòng "ảnh không thấy" (luật 7) | Sửa | Thêm dòng `>` cho bài 3 ô `explore_vietnam` (ảnh không có vượn) và bài 4 ô `explore_crab` (ảnh không thấy nước triều) | không |

Không chọn "làm ngay, đóng gói lại lô 0": không mục nào sai khoa học hay làm bé kẹt, mà đóng gói lại thì tốn thêm một lượt TTS và tester.

### 3. Tài liệu PM đã sửa (25/11)

- `technical-plan.md`:
  - B4.1: thêm đoạn "Tự đọc ở Học: nghe hết mới sang trang" (phạm vi theo nhóm tuổi, "nghe xong", `both`, các lối thoát, mốc an toàn, trang "Từ mới", bỏ đọc `examples` khi có `fact`, cờ UI test).
  - B4.2: dòng `explore_groups` trong bảng block; JSON mẫu có `"fact"`; đoạn luật `fact`.
  - Dòng trạng thái đầu file.
- `syllabus.md` mục 1: một dòng *(25/11, SK-070)* tả màn Học. `prd.md` không tả màn Học, nên không sửa.
- `docs/tasks.md`: SK-070 chuyển từ "Todo" sang "Đang làm dở", ghi lô 0 done. Thêm SK-070 vào "Nghe clip VI", `[CẦN KIỂM]`, "Kiểm trên máy thật".
- `docs/backlog/README.md`: trạng thái SK-070.
- `docs/backlog/SK-071-…md` mục Phụ thuộc: không sửa song song file #1; rà lại bảng hệ quả lô 0 khi SK-071 bước 2 đổi Chơi #4.

### 4. Kế hoạch lô 1 (#1 *Gọi tên và nhóm động vật* 8 bài, #2 *Sinh vật sống ở đâu?* 7 bài)

**Thứ tự** (mỗi bước xong mới sang bước sau, trừ chỗ ghi song song):
1. **content-editor, lượt sửa đầu:** 5 mục ở bảng 2 (bài #4).
2. **content-editor soạn `fact`:** #2 trước (`content/explorer/sinh-vat-song-o-dau/`, 7 bài), rồi #1 (`goi-ten-va-nhom-dong-vat/`, 8 bài) khi không có phiên SK-071 đang sửa file #1 (Quyết định 20).
3. **Mở link (song song với 2):** content-editor không có công cụ mạng. Mỗi câu nháp kèm 1–2 link đề xuất, ghi vào một file nguồn. Phiên chính giao một agent có WebFetch mở từng link và chép câu trong trang đỡ ý đó. Content-editor chốt dòng `[CẦN KIỂM]` từ kết quả này. Câu không có trang đỡ thì đổi câu, không giữ link chưa mở.
4. **Phiên chính:** `validate` → `tts` EN, VI → `build --require-lang en,vi` → `check-pack` cho #1, #2 và #4. Đo thời lượng giọng đầu từng trang.
5. **Tester:** F1–F2 như lô 0, gồm mở mọi link và soát gần trùng (máy chỉ bắt trùng y hệt). Kiểm 5 mục bảng 2 đã xong. Ghi clip VI cần nghe.
6. **Phiên chính, một lượt chạy thử trên iPhone 16** (luật G):
   - mở một bài lô 1 (đề xuất #2 bài 4 hoặc #1 bài 1);
   - phần mang sang từ lô 0: đổi sang Tiếng Việt rồi mở *Bắc Cực* trang Hải mã; mở một bài Discoverer kiểm chặn; đang đọc thì đưa app xuống nền rồi mở lại; bật Giảm chuyển động rồi chạm nút đang khoá; vuốt trái bắt đầu từ bong bóng, loa 72, chip VI (khi khoá và khi đã mở); trang bài 3 ô Rainforest in Vietnam;
   - chụp ảnh, ghi vào ticket.
7. **PM nghiệm thu lô 1.**

**Việc mang sang từ lô 0**
- 4 câu Khởi động của lô 0 dựa vào `examples` của #1, #2 (mục Content-editor, cuối bảng hệ quả):
  - bài 2 w2 → `goi-ten-va-nhom-dong-vat/03-chim-va-bo-sat` ("its wings help it swim");
  - bài 3 w2 → `sinh-vat-song-o-dau/04-noi-song-cua-con-vat` ("tall trees to climb");
  - bài 4 w2 → `sinh-vat-song-o-dau/05-noi-song-cua-cay` ("the sea comes in and goes out");
  - bài 6 w2 → `goi-ten-va-nhom-dong-vat/06-con-vat-an-gi` ("a crocodile eats fish").

  Cách xử lý từng câu: nếu ý đó là một điều hay và đúng luật `fact`, đưa vào `fact` (hoặc câu chính) của ô được trỏ tới. Nếu không, sửa câu w2 ở bài #4 cho dựa vào câu chính. Ghi vào bảng hệ quả lô 1.
- Grep mọi câu Khởi động của Explorer #3, #5–#10 trỏ sang `examples` của #1, #2, xử lý cùng cách.
- Bảng hệ quả lô 1 **không dựa vào món bẫy hay lời nhắn của khay Chơi cũ**, vì SK-071 bỏ bẫy ở mọi bài Explorer và đổi khay #1 trước. Ý bé cần thì đưa vào Học.

**Bài học từ lô 0** (đưa vào brief)
1. Link phải mở được và trang phải nói đúng ý. Lô 0 có 7 link chết và 7 trang không nói điều câu viết. Nguồn chính lấy từ tổ chức mở cho máy đọc (NOAA, NASA, USGS, NPS, Smithsonian, AAD, WHOI, vườn thú lớn, National Geographic). Britannica, WWF, USFWS, Polar Bears International chặn máy, chỉ làm nguồn phụ.
2. EN và VI cùng nội dung; VI không thêm vế (lô 0: Seal, Crab, Savanna).
3. EN ≤ 8 từ, **câu chính + `fact` ≤ 15 từ**.
4. Đưa ý quiz cần vào `fact` thì đừng chép nguyên vế câu hỏi, để câu DOK 2 không thành nhớ lại (lô 0: q4 bài 2).
5. Tự soát gần trùng với `fact` thẻ thưởng, câu ví dụ từ vựng và ý chính. Máy chỉ bắt trùng y hệt (lô 0: hươu cao cổ, vượn).
6. Câu nói điều ảnh không thấy thì ghi một dòng `>` (luật 7).
7. Khi app thôi đọc `examples`, sửa luôn các dòng `>` nói "ví dụ … ô Học", kể cả dòng mở bài về misconception.
8. Tránh chữ VieNeu hay đọc sai (lô 0: "ngoi" thành "ngồi", "hươu" thành "hưu", "bướu" thành "bú", "còng"). Có từ thay thì dùng từ thay; không thì ghi vào danh sách nghe.

**Brief cho content-editor (lô 1)**

> **SK-070 lô 1, Explorer #2 rồi #1, 15 bài.** Đọc: `content/TEMPLATE.md` đoạn `fact` (luật 1–8, hai ngoại lệ luật 4); 8 bài `content/explorer/noi-song-tren-trai-dat/` làm mẫu; `content/rules.json`; memory G1–G5; ticket SK-070 mục B, mục "Nghiệm thu PM lô 0" (bảng 2, mục 4); SK-071 mục Phụ thuộc.
> 1. **Lượt sửa đầu ở #4:** làm 5 mục bảng 2.
> 2. **Soạn `fact`:** mỗi `#### group` của block `explore_groups` ở `sinh-vat-song-o-dau/` (7 bài), rồi `goi-ten-va-nhom-dong-vat/` (8 bài), có `fact.en` / `fact.vi` theo luật TEMPLATE. Mỗi câu kèm 1–2 link đề xuất; ghi danh sách câu + link vào một file nguồn để agent có web mở. Chỉ chốt `[CẦN KIỂM]` sau khi có kết quả mở link.
>    - Bài *Đang sống, đã chết, chưa từng sống*: `fact` không nói về cái chết.
>    - Ô chưa có ảnh (ví dụ bản đồ `explore_vietnam` #1 bài 2): `fact` không dựa vào ảnh.
> 3. **Bảng hệ quả B4 cho 15 bài:** gồm 4 câu Khởi động của #4 và mọi câu Khởi động của Explorer #3, #5–#10 trỏ sang `examples` của #1, #2. Không dựa vào món bẫy hay lời nhắn khay Chơi.
> 4. **Không sửa song song** file #1 với phiên SK-071. Trước khi sửa #1, xem SK-071 đã soạn xong khay #1 chưa.
> 5. **Bàn giao:** bảng `fact` (bài · ô · EN số từ · VI · nguồn · "từ ví dụ"); bảng hệ quả; bảng nháp số từ và chữ in mỗi trang; danh sách chữ VI nên nghe. Ghi vào ticket mục "Content-editor lô 1". Không chạy lệnh; phiên chính chạy `validate`.

### 5. Câu cho Duy (không chặn lô 1)

1. **Xem lô 0 trên máy.** Cài bản Release lên iPhone của anh sau khi `final070c` xong; anh cắm máy thì phiên chính cài. Nên xem: *Bắc Cực* trang Hải mã ở Cả hai và Tiếng Việt; bé có chịu chờ nút → không; VoiceOver bật thì nút mở ngay.
2. **Nghe 15 clip VI** ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-nghe-vi/` (có `README.txt`). Đáng chú ý:
   - bài 4 "còng" và "nước triều": máy nghe thành "cọng", "chiều";
   - "hươu" ở thẻ hươu cao cổ và ô Giraffe: máy nghe "hưu";
   - "vượn" bài 3: máy nghe "vượng";
   - cũ: "đôi tai" bài 1, "bướu lạc đà" bài 7, "hải cẩu" bài 2 (clip mới máy nghe đúng).

   Clip nào sai thì content-editor đổi chữ ở lượt sửa đầu lô 1. Thư mục nằm trong scratchpad, có thể mất khi máy dọn; nếu mất, phiên chính dựng lại từ gói.
3. **Bạn đồng hành lên header** (designer đề xuất: mascot 56 bên phải header, bong bóng rộng hơn, đổi bố cục mọi trang Học Explorer). **PM đề xuất: chưa làm.** Trang đã vừa màn mà không cần đổi. Anh xem lô 0 trên máy rồi quyết; nếu làm thì mở ticket riêng.
4. **Discoverer có thêm "Bé có biết?" không.** **PM đề xuất: chưa.** Xem phản hồi lô 0 Explorer trước. Discoverer đang khoá nút → mà không làm trang dài thêm; thêm `fact` thì phải soạn và kiểm nguồn cho mọi nhóm Học của 67 bài.
5. **Commit.** **PM đề xuất:** khi `final070c` báo `check-pack` OK, commit SK-070 lô 0 thành một commit: code `apps/ios`, `packages/content-schema`, `tools/content-cli`, nội dung `content/explorer/noi-song-tren-trai-dat/`, `content/TEMPLATE.md`, canvas, tài liệu. Tách riêng commit SK-068 (cũng đang chờ). Canvas chưa publish tới khi anh chốt P2.

## Content-editor lô 1 (25/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, làm theo "Brief cho content-editor (lô 1)" và "Bài học từ lô 0" ở mục 4, cộng bảng 2 (5 mục sửa ở #4). Chưa chạy `validate` (phiên này không chạy lệnh; số từ đếm tay theo cách đếm của `sentence`). **Chưa mở link nào:** mọi dòng `[CẦN KIỂM]` của `fact` lô 1 ghi "Nguồn đề xuất (chưa mở)"; danh sách link ở `docs/backlog/SK-070-lo1-nguon.md` cho agent có web. Không sửa khối `### tray` hay `#### group/item` của khay Chơi (SK-072). Không commit.

**Thứ tự đã làm:** lượt sửa đầu ở #4 → #2 (7 bài) → #1 (8 bài; không có phiên SK-071 nào đang chạy, đã ghi một dòng vào SK-071 mục Phụ thuộc).

**File đã sửa** (chỉ `content/`, cộng hai file `docs/backlog/` phiên chính giao):
- `content/explorer/sinh-vat-song-o-dau/01`…`07` (`fact`, dòng `>`), `_topic.md` (note `habitat_is_a_home`, mục An toàn trinh nữ).
- `content/explorer/goi-ten-va-nhom-dong-vat/01`…`08` (`fact`, dòng `>`; bài 07 thêm gợi ý câu q2), `_topic.md` (note hai misconception).
- `content/explorer/noi-song-tren-trai-dat/01`, `02`, `03`, `04`, `06`, `07`, `_topic.md` (5 mục bảng 2; dòng `>` của 4 câu Khởi động).
- Dòng `>` trỏ sang ví dụ của #1, #2 ở chủ đề sau: `cay-quanh-em/01`, `cay-quanh-em/03`, `lon-len/04`.
- `docs/backlog/SK-070-lo1-nguon.md` (mới), `docs/backlog/SK-071-…md` (một dòng ở Phụ thuộc).

### 1. Lượt sửa đầu ở #4 (bảng 2, mục 2–6)

| Mục | Đã làm | Clip mới |
| --- | --- | --- |
| 2 · vượn | `03-rung-mua-nhiet-doi.md`, từ `gibbon`: câu ví dụ "A gibbon calls loudly in the morning." → "A gibbon has very long arms." · "Con vượn có đôi tay rất dài." Câu nói điều thấy trong ảnh `tray_gibbon`, không nói vượn sống trên cây cao (câu q4 vẫn phải suy). `[CẦN KIỂM]` trỏ trang Primate Info Net (chưa mở). | EN, VI |
| 3 · câu q4 bài 2 | `02-nam-cuc.md` q4: "Which one swims under the ice to eat?" → "Which body is best for swimming?" · "Con nào có thân hình hợp nhất để bơi?" (DOK 2, so thân hình trong ảnh; giữ ba lựa chọn có hình và gợi ý). Đổi giải thích ("A seal swims with its flippers." / "The answer is the seal. It has flippers.") và phản hồi hai lựa chọn sai ("A reindeer walks on cold, snowy land." → "Long legs help a reindeer walk on snow."; "A snowy owl flies over the snow." → "A snowy owl uses its wings to fly."). Giữ `fact` ô Seal. Sửa dòng q4 ở Khung Quiz `_topic.md`. | 10 clip (prompt, 2 giải thích, 2 phản hồi; EN, VI) |
| 4 · nguồn Arctic fox | `01-bac-cuc.md`: dòng nguồn ghi "Ý tai nhỏ giữ ấm: khớp" (trích Columbus Zoo), "Nguồn đỡ một phần" chỉ cho ý bàn chân. | không |
| 5 · ghi chú `>` cũ | Đủ 8 chỗ tester liệt kê (`01:23`, `02:24`, `04:24`, `06:23`, `07:23`, `06:150`, `06:516`, `07:571`), cộng thêm chỗ cùng lỗi khi grep "ví dụ": `01:104`, `02:106–107`, `03:109`, `_topic.md` (note ba misconception, dòng voọc bài 3, dòng rùa biển bài 5). Dòng `>` mô tả dữ liệu `examples` (không nói bé nghe) giữ nguyên. | không |
| 6 · luật 7 | Thêm dòng `>` dưới ô `explore_vietnam` bài 3 (ảnh không có vượn) và `explore_crab` bài 4 (ảnh không thấy nước triều). | không |

### 2. Sáu mươi câu `fact`

Số từ đếm như câu chính. "Chữ in" = câu chính + `fact` (tối đa mười lăm). Cột "Từ ví dụ": `fact` mang ý của `examples` (ngoại lệ một của luật 4) hay ý chính (ngoại lệ hai), lý do ghi trong dòng `>` dưới ô. Nguồn: xem `SK-070-lo1-nguon.md`. Không câu nào có con số trừ "three hearts" (ba) và "two claws" (hai; từ 25/11 câu cua đổi thành "eight legs", tám, xem "Chốt nguồn 25/11"). Không câu nào trùng `fact` thẻ thưởng, câu ví dụ từ vựng hay câu chính (đã soát tay).

*Sinh vật sống ở đâu?*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Từ ví dụ |
| --- | --- | --- | --- | --- |
| 1 · People | You breathe air, even when you sleep. (7) | Em hít thở không khí, cả khi em đang ngủ. | 14 | ví dụ 2, ý chính 2 |
| 1 · Animals | Chicks walk and peck on their first day. (8) | Ngay ngày đầu tiên, gà con đã biết đi và biết mổ. | 15 | |
| 1 · Plants | A thirsty plant droops until it gets water. (8) | Cây khát nước sẽ rũ xuống, cho tới khi được tưới. | 14 | ví dụ 1 |
| 1 · Non-living things | A ball bounces, but it never eats. (7) | Quả bóng nảy được, nhưng không bao giờ biết ăn. | 15 | |
| 2 · Animals move | Egrets can walk in water and fly. (7) | Cò vừa biết lội nước, vừa biết bay. | 14 | ý chính 1 |
| 2 · Plants move slowly | Vine tips circle slowly to find sticks. (7) | Ngọn dây leo xoay vòng thật chậm, tìm thanh tre để bám. | 13 | |
| 2 · Sensitive plant | Its stem hides tiny, sharp thorns. (6) | Thân cây trinh nữ giấu những chiếc gai nhỏ và nhọn. | 12 | ví dụ 3 (lời dặn an toàn) |
| 2 · Not alive | Rivers move too, but are not alive. (7) | Dòng sông cũng chuyển động, nhưng sông không phải vật sống. | 15 | |
| 3 · Alive | Leaves turn to face the light. (6) | Lá cây xoay mình về phía ánh sáng. | 15 | |
| 3 · Dead | Worms pull dry leaves underground. (5) | Giun đất kéo lá khô xuống dưới đất. | 14 | |
| 3 · Never alive | Stones get smooth as water rolls them. (7) | Hòn đá nhẵn dần khi nước cuốn nó lăn đi lăn lại. | 15 | |
| 4 · Pond | Pond plants give frogs a place to hide. (8) | Cây cỏ dưới ao cho ếch chỗ để trốn. | 15 | ví dụ 2 |
| 4 · Forest | Doucs climb tall trees to eat leaves. (7) | Voọc leo lên cây cao để ăn lá. | 14 | ví dụ 1, 2 |
| 4 · Sea | Sea turtles swim up to breathe air. (7) | Rùa biển bơi lên mặt nước để hít thở không khí. | 15 | |
| 4 · Mangrove | Mudskippers can climb up mangrove roots. (6) | Cá thòi lòi leo được lên rễ cây đước. | 12 | |
| 5 · In a pond | A lotus flower opens in the morning sun. (8) | Hoa sen nở ra trong nắng buổi sáng. | 15 | |
| 5 · On sand hills | A cactus keeps water inside, like a bottle. (8) | Xương rồng giữ nước bên trong, như một cái chai. | 15 | ví dụ 1 |
| 5 · In salty mud | The sea flows in and out every day. (8) | Mỗi ngày, nước biển tràn vào rồi lại rút ra. | 14 | ví dụ 1 |
| 5 · In the shade | Ferns are older than the dinosaurs. (6) | Dương xỉ còn có từ trước cả khủng long. | 11 | |
| 6 · Under a stone | Earthworms have no eyes, but they feel light. (8) | Giun đất không có mắt, nhưng vẫn cảm nhận được ánh sáng. | 15 | |
| 6 · In dry leaves | Millipedes curl up tight to stay safe. (7) | Cuốn chiếu cuộn tròn mình thật chặt để tự bảo vệ. | 14 | |
| 6 · On a tree trunk | Ants follow a smell trail to find food. (8) | Kiến đi theo vệt mùi để tìm thức ăn. | 15 | |
| 6 · On an old wall | Spiders and geckos hide in wall cracks. (7) | Nhện và thạch sùng trốn trong các khe tường. | 15 | ví dụ 2, 3 |
| 7 · Rubbish | A plastic bag lasts many, many years. (7) | Một chiếc túi ni lông tồn tại được rất, rất nhiều năm. | 14 | |
| 7 · Look gently | Worms breathe through their damp skin. (6) | Giun thở qua lớp da ẩm của mình. | 14 | ví dụ 3 (nói bằng lý do) |
| 7 · Wild corner | Some little bees make nests in bamboo tubes. (8) | Có loài ong nhỏ làm tổ trong ống tre. | 15 | ví dụ 3 |
| 7 · Flowers and water | Butterflies taste with their feet! (5) | Bướm nếm vị bằng chân đấy! | 11 | |

*Gọi tên và nhóm động vật*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Từ ví dụ |
| --- | --- | --- | --- | --- |
| 1 · Animals | A hen clucks to call chicks to food. (8) | Gà mẹ kêu cục cục để gọi gà con tới ăn. | 13 | |
| 1 · Pets | We feed pet fish and birds, too. (7) | Mình cũng cho cá cảnh và chim cảnh ăn nữa. | 14 | ví dụ 2, 3, 4 |
| 1 · Farm animals | Buffaloes love to cool off in mud. (7) | Trâu rất thích đầm mình trong bùn cho mát. | 15 | |
| 1 · Wild animals | A douc finds all its food by itself. (8) | Voọc tự tìm lấy mọi thức ăn của mình. | 15 | ví dụ 3, ý chính 2 |
| 2 · Hair or fur | Whiskers help a rabbit feel in the dark. (8) | Bộ ria giúp thỏ dò đường trong bóng tối. | 13 | |
| 2 · Milk | Most mammals have babies, not eggs. (6) | Phần lớn động vật có vú đẻ con, không đẻ trứng. | 13 | ví dụ 3 |
| 2 · Big and small | Baby dolphins drink milk under the water. (7) | Cá heo con bú sữa mẹ ngay dưới nước. | 13 | ví dụ 4 |
| 2 · People | Tiny hairs cover almost all of your body. (8) | Những sợi lông tơ nhỏ phủ gần khắp người em. | 12 | |
| 3 · Birds | Ducks spread oil on feathers to stay dry. (8) | Vịt chải dầu lên lông để giữ mình khô ráo. | 15 | |
| 3 · Some birds cannot fly | Its wings work like paddles in water. (7) | Đôi cánh của chim cánh cụt như mái chèo khi ở dưới nước. | 14 | ví dụ 2 |
| 3 · Reptiles | Crocodiles are reptiles with big, tough scales. (7) | Cá sấu là bò sát, có lớp vảy to và cứng. | 13 | ví dụ 4 |
| 3 · Eggs | Chicks peck their way out of eggs. (7) | Gà con tự mổ vỏ trứng để chui ra. | 14 | ví dụ 3 |
| 4 · Fish | Most fish sleep with their eyes open. (7) | Phần lớn loài cá ngủ mà mắt vẫn mở. | 14 | |
| 4 · Gills | Water goes in its mouth, out its gills. (8) | Nước đi vào miệng cá, rồi ra qua mang. | 14 | |
| 4 · Amphibians | Frogs lay soft, jelly-like eggs in water. (7) | Ếch đẻ những quả trứng mềm, trông như thạch, ở dưới nước. | 14 | ví dụ 4 |
| 4 · Baby frogs | Tadpoles grow legs, then lose their tails. (7) | Nòng nọc mọc chân, rồi mất cái đuôi. | 13 | |
| 5 · Legs | Snakes slide along with no legs at all. (8) | Rắn trườn đi mà không có cái chân nào. | 15 | ví dụ 3 |
| 5 · Wings | A bat flies with its hands! (6) | Dơi bay bằng đôi bàn tay của nó! | 12 | |
| 5 · Fins and tail | Dolphins have fins, too, but they are mammals. (8) | Cá heo cũng có vây, nhưng cá heo là động vật có vú. | 15 | ví dụ 3 |
| 5 · Special parts | An elephant's trunk smells and grabs food. (7) | Vòi voi vừa để ngửi, vừa để lấy thức ăn. | 15 | ví dụ 1 |
| 6 · Different food | Hens even swallow tiny stones to grind food. (8) | Gà còn nuốt cả sỏi nhỏ để nghiền thức ăn. | 12 | |
| 6 · Plant-eaters | Rabbits and elephants eat only plants, too. (7) | Thỏ và voi cũng chỉ ăn thực vật. | 11 | ví dụ 2, 3 |
| 6 · Meat-eaters | Crocodiles and egrets both like to eat fish. (8) | Cá sấu và cò đều thích ăn cá. | 12 | ví dụ 1, 2 |
| 6 · Eat both | Bears eat both berries and fish. (6) | Gấu ăn cả quả mọng lẫn cá. | 10 | |
| 7 · Backbone | A snake's backbone has so many bones! (7) | Xương sống của rắn có rất, rất nhiều đốt xương! | 13 | |
| 7 · Insects | Grasshoppers hear with ears on their tummies. (7) | Châu chấu nghe bằng đôi tai nằm ở bụng. | 14 | |
| 7 · Spiders | Its silk web says: look, but never touch. (8) | Mạng tơ của nhện như muốn nói: chỉ nhìn thôi, đừng chạm vào. | 13 | ví dụ 4 (lời dặn an toàn) |
| 7 · Crabs and shrimps | A crab's two claws are legs, too! (7) | Hai cái càng của cua cũng là chân đấy! | 14 | ví dụ 3 |
| 7 · Lots of legs | Centipedes can bite, so never touch one. (7) | Rết có thể cắn, nên em đừng bao giờ chạm vào rết. | 14 | ví dụ 3 (lời dặn an toàn) |
| 8 · Soft bodies | An octopus has three hearts. (5) | Bạch tuộc có ba quả tim. | 11 | |
| 8 · Spiny skin | Like starfish, sea urchins walk on tiny feet. (8) | Giống sao biển, nhím biển đi bằng những bàn chân nhỏ xíu. | 15 | ví dụ 2 |
| 8 · Full of holes | Sponges have no mouth, eyes or brain. (7) | Bọt biển không có miệng, không có mắt, cũng không có não. | 15 | |
| 8 · Jellyfish | On the beach, look but never touch. (7) | Thấy sứa trên bãi biển, em chỉ nhìn, đừng bao giờ chạm vào. | 15 | ví dụ 3 (lời dặn an toàn) |

**Thời lượng (ước lượng, chưa có clip; EN 0,4 s/từ, VI 0,27 s/âm tiết, cộng 0,4 s mỗi đoạn):** mọi trang dưới mười giây. Dài nhất EN khoảng 8,4 s (#1 bài 3 "Some birds cannot fly": 4 + 7 + 7 từ); VI khoảng 9,0 s (#2 bài 1 "Non-living things" và #2 bài 2 "Not alive", khoảng hai mươi chín âm tiết). Phiên chính đo số thật sau `tts`.

### 3. Bảng hệ quả B4 (lô 1)

Ý bé cần mà trước chỉ ở `examples`, và chỗ mới. Không dựa vào món bẫy hay lời nhắn khay Chơi (SK-071 sẽ đổi khay). Ý chỉ là giải thích, phản hồi (bé nghe sau khi chọn) không ghi.

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| #2 · 1 | People (2) | vật sống cần không khí | ý chính 2 | `fact` People |
| #2 · 1 | Plants (1) | cây cần nước | q3, gợi ý q6; #2/2 w1; #2/3 w2; *Cây quanh em* 2 w1 | `fact` Plants |
| #2 · 1 | Plants (3) | cây lúa lớn cao | *Cây quanh em* 1 w1 (gợi ý lúa) | Không chuyển: câu chính "They grow."; lúa ngoài đồng là cảnh bé quen. Sửa dòng `>` ở bài đó |
| #2 · 2 | Animals move (1–4) | đi, bơi, bay, nhảy | ý chính 1 (Chơi SK-072 đã bỏ "đủ nhóm") | `fact` (cò lội nước và bay); q1 bé nhìn vây trên ảnh |
| #2 · 2 | Slow plants (1) | dây leo leo thanh tre | q3; #2/3 w1 | `fact` (ngọn dây xoay tìm thanh tre) + ảnh tua cuốn |
| #2 · 2 | Sensitive (3) | thân có gai (an toàn) | `_topic.md` An toàn | `fact` |
| #2 · 2 | Not alive (1) | bóng bay bay lên mà không sống | #2/4 w2 | Không chuyển: ý chính 3 qua câu chính (ô tô) và `fact` (dòng sông); bóng bay có ở q6 bài này (lựa chọn sai, có phản hồi) |
| #2 · 3 | Dead (2) | cành khô đã chết | q5 (DOK 2); #2/5 w2 | Không chuyển (brief: `fact` không nói cái chết). q5 suy từ câu chính ô Dead và gợi ý "grew once, but not now"; giải thích q5 dạy lại; #2/5 w2 có gợi ý "Where did the stick grow?" |
| #2 · 3 | Never (3) | chai nhựa chưa từng sống | q3 (DOK 1); #2/7 w2 | Không chuyển: q3 loại trừ (ốc sên sống, lá khô từng sống) + câu chính hòn đá + quả bóng bài 1 |
| #2 · 4 | Pond (1–3) | ao cho nước, chỗ trốn, thức ăn | ý chính 2; q6 `habitat_is_a_home` (DOK 2) | `fact` Pond (chỗ trốn). Không nói thức ăn ở ao, để q6 phải suy từ `fact` Forest |
| #2 · 4 | Forest (1, 2) | cây cao để leo; lá để ăn | ý chính 2; #2/5 w1; #4/3 w2 | `fact` Forest |
| #2 · 4 | Sea (1) | nước mặn | không câu nào cần (q3 dựa vào câu chính) | Không chuyển |
| #2 · 5 | In a pond (2) | lá nổi | gợi ý q1 | Ảnh thấy lá sen trên mặt nước |
| #2 · 5 | On sand hills (1) | xương rồng giữ nước | q2; #2/6 w1 | `fact` (như cái chai) |
| #2 · 5 | In salty mud (1) | nước biển lên rồi rút | #4/4 w2; `fact` Fiddler crab #4/4 | `fact` |
| #2 · 6 | On an old wall (2, 3) | nhện, thạch sùng ở khe tường | q2 (DOK 1) | `fact` |
| #2 · 6 | Under a stone (1) | dưới đá tối, ẩm | #2/7 w1 | Câu ví dụ từ `earthworm` ("damp, dark soil") trên trang "Từ mới"; gợi ý w1 nói "need soil" |
| #2 · 6 | On a tree trunk (3) | thằn lằn phơi nắng | #2/7 q6 (DOK 2) | Không chuyển: gợi ý "dry, scaly skin"; giải thích dạy lại |
| #2 · 7 | Look gently (3) | giun cần chỗ tối, ẩm | q5 (DOK 2); ý chính 3 | `fact` (giun thở qua da ẩm), không chép chữ "dark, damp place" của q5 |
| #2 · 7 | Wild corner (3) | ống tre cho ong | món đúng "bó ống tre" ở Chơi | `fact` |
| #2 · 7 | Rubbish (2) | nhặt rác cùng người lớn | An toàn | Không chuyển: không còn lời mời nhặt rác ở chữ bé nghe nên không cần lời dặn |
| #1 · 1 | Pets (2–4) | cá vàng, vẹt là thú cưng; mình cho ăn | q6 `pets_have_four_legs`; q3; #1/2 w1; *Chuỗi thức ăn* 1 w2 | `fact` ("pet fish and birds"; không nói "cá vàng" để q6 vẫn phải nối) |
| #1 · 1 | Wild (3) | tự tìm thức ăn | ý chính 2; q5; #2/1 w2; #4/1 w2 | `fact` (voọc) |
| #1 · 1 | Wild (2) | cò ngoài đồng | q5 (DOK 2) | Không chuyển: bé loại hai thú cưng (vẹt là "pet bird" trong `fact` Pets) |
| #1 · 2 | Milk (3) | đẻ con, không đẻ trứng | q3; *Cơ thể của em* 1 w1 | `fact` |
| #1 · 2 | Big and small (4) | cá heo | #1/4 q6 (nền); #4/5 w2 | `fact` (cá heo con bú sữa); không nói "không phải cá" |
| #1 · 2 | Big and small (3) | dơi | q5 (DOK 2, nhìn lông); #1/7 w2 | Không chuyển: q5 nhìn lông; #1/5 câu chính Wings "birds and bats fly" và `fact` "A bat flies with its hands!" |
| #1 · 2 | People (1–3) | có tóc, bú sữa | q6 (DOK 2); #1/6 w3 | `fact` People (lông tơ khắp người) + câu chính ô Milk |
| #1 · 3 | Some birds cannot fly (2) | cánh giúp bơi | #4/2 w2; *Thời tiết và các mùa* 1 w2 | `fact` (như mái chèo) |
| #1 · 3 | Reptiles (4) | cá sấu là bò sát | q2; #1/6 w2 | `fact` |
| #1 · 3 | Reptiles (3) | rùa có mai | q5 (DOK 2) | Không chuyển: bé nhìn vảy, mai |
| #1 · 3 | Eggs (3) | gà con chui ra từ trứng | q4 (DOK 2) | `fact`, không nói thứ tự |
| #1 · 4 | Amphibians (4) | đẻ trứng dưới nước | q4; #1/7 w3; *Lớn lên* 4 w1 | `fact` (trứng như thạch). Cóc (ví dụ 2) không chuyển, để q5 vẫn là DOK 2 |
| #1 · 5 | Legs (2, 3) | gà hai chân, rắn không chân | q4, q6 (DOK 2, đếm chân); #1/6 w1 | `fact` (rắn) + ảnh gà thấy hai chân |
| #1 · 5 | Special parts (1) | vòi voi lấy thức ăn | *Cơ thể của em* 1 w2 | `fact` (vòi để ngửi và lấy thức ăn) |
| #1 · 5 | Special parts (2) | mai rùa | q3 (DOK 1) | Ảnh lựa chọn rùa thấy mai; gợi ý "Look at each animal's back" |
| #1 · 6 | Plant-eaters (2, 3) | thỏ, voi ăn thực vật | q2; *Chuỗi thức ăn* 1 w1; phản hồi voi q3 | `fact` |
| #1 · 6 | Meat-eaters (1, 2) | cò, cá sấu ăn cá | #4/6 w2; vế đầu q5 | `fact` |
| #1 · 6 | Meat-eaters (4) | cá cũng là thịt | q5 (DOK 2) | Không chuyển: q5 thành suy luận thật, gợi ý "Is a fish an animal?" |
| #1 · 6 | Eat both (2) | gà ăn thóc và giun | q4 (DOK 2) | Không chuyển: hiểu biết đời thường (gà mổ giun ngoài sân); không đưa vào `fact` để q4 không thành nhớ lại |
| #1 · 7 | Backbone (1) | cá có xương sống | q2 (DOK 1) | **Đổi gợi ý q2**: "Remember the Backbone picture." → "Think of the bones in fish you eat." · "Em nghĩ tới xương trong con cá em ăn nhé." (cần hai clip) |
| #1 · 7 | Backbone (3) | em có xương sống (ý chính 1) | Tổng kết | Câu ví dụ từ `backbone` ("You have a backbone, too.") trên trang "Từ mới" |
| #1 · 7 | Spiders (3) | nhện không phải côn trùng | q3; #2/7 w3; *Chuỗi thức ăn* 1 w3 | Câu chính tám chân so với ô Insects sáu chân |
| #1 · 7 | Spiders (4), Lots of legs (3) | lời dặn an toàn | An toàn | `fact` hai ô |
| #1 · 8 | Spiny skin (2) | nhím biển | q4 (DOK 2) | `fact` (cạnh sao biển; không nói "không xương sống") |
| #1 · 8 | Jellyfish (3) | sứa dạt bờ vẫn châm | An toàn | `fact` |
| #1 · 8 | Soft bodies (1, 4) | ốc thân mềm | q2 (DOK 1) | Câu chính "Snails and octopuses have soft bodies." |

**Câu Khởi động của các chủ đề khác trỏ sang #1, #2** (grep `recall_from.lesson`, 31 câu ngoài #1, #2): chỉ 4 câu của #4 và 3 câu của chủ đề khác dưới đây dựa vào ý chỉ có ở `examples`; các câu còn lại dựa vào câu chính hoặc ảnh, không đổi.

| Câu | Trỏ tới | Ý | Xử lý |
| --- | --- | --- | --- |
| #4 bài 2 w2 | #1/3 | cánh giúp chim cánh cụt bơi | `fact` ô Some birds cannot fly; sửa dòng `>` |
| #4 bài 3 w2 | #2/4 | rừng có cây cao để leo | `fact` ô Forest; sửa hai dòng `>` |
| #4 bài 4 w2 | #2/5 | nước biển tràn vào rồi rút | `fact` ô In salty mud; sửa dòng `>` |
| #4 bài 6 w2 | #1/6 | cá sấu ăn cá | `fact` ô Meat-eaters; sửa dòng `>` |
| *Lớn lên* 4 w1 | #1/4 | ếch đẻ trứng dưới nước | `fact` ô Amphibians; sửa dòng `>` |
| *Cơ thể của em* 1 w2 | #1/5 | voi dùng vòi lấy thức ăn | `fact` ô Special parts |
| *Chuỗi thức ăn* 1 w1 | #1/6 | thỏ chỉ ăn thực vật | `fact` ô Plant-eaters |

Cũng sửa dòng `>` (không đổi câu): *Cây quanh em* 1 w1 (gợi ý lúa), *Cây quanh em* 3 w2 (giải thích dùng ví dụ hai). Không câu Khởi động nào cần viết lại.

### 4. Clip cần sinh

- 60 `fact` × EN, VI = 120 clip.
- Ngoài `fact`: #4 bài 3 câu ví dụ `gibbon` (2); #4 bài 2 q4 (10); #1 bài 7 gợi ý q2 (2). Tổng 14 clip.
- Gói #4 đóng lại cùng lượt lô 1 (Quyết định 19).

### 5. Chữ VI nên nghe

- Có thể đọc sai: "voọc" (#1/1, #2/4), "vượn" (#4/3 câu ví dụ mới), "cục cục" (#1/1), "cuốn chiếu", "thạch sùng", "trinh nữ", "thòi lòi", "đước", "rết", "nhím biển", "bọt biển", "nòng nọc", "dương xỉ", "quả mọng", "rũ xuống", "lăn đi lăn lại", "ni lông", "chân chèo" (#4/2 q4), "tuần lộc", "cú tuyết".
- Câu có dấu hai chấm: #1/7 Spiders ("như muốn nói:").
- EN nên nghe (Kokoro): "doucs", "droops", "whiskers", "urchins", "centipedes", "mudskippers", "jelly-like", "egrets", "tummies".
- Đã tránh "ngoi" (lô 0: máy đọc "ngồi"), "hươu", "bướu".

### 6. Còn chưa chắc

1. **Nguồn:** chưa mở link nào; nhiều link là đường dẫn đoán. Câu có nguồn dễ yếu: #1/1 gà mẹ gọi con (có câu thay), #1/2 ria thỏ (có câu thay), #1/3 vịt chải dầu (dầu chỉ là một phần lý do lông không thấm nước), #2/2 dòng sông, #2/1 quả bóng, #1/1 cho cá cảnh ăn (việc chăm sóc), #2/6 nhện và thạch sùng (ghép hai trang), #2/5 hoa sen nở buổi sáng (tập tính của loài).
2. **Chuyên môn xem:** "Most fish sleep with their eyes open"; "A bat flies with its hands!" (cách nói); "Earthworms … feel light"; "Leaves turn to face the light" (không phải cây nào cũng rõ); "Chicks walk and peck on their first day"; "Ferns are older than the dinosaurs".
3. **#4 bài 2 q4 mới:** cần ảnh `explore_seal` thấy chân chèo đủ rõ để bé so thân hình (brief tả thân dài tròn, nằm trên băng). Designer hoặc tester xem ảnh; nếu chân chèo khó thấy, gợi ý "Look at each animal's body and feet." vẫn dẫn được, nhưng có thể phải đổi ảnh lựa chọn.
4. **Câu DOK 2 nay suy luận thật hơn** (vì ví dụ không còn được đọc): #2/3 q5 (cành khô), #1/6 q4 (gà ăn tạp), #1/6 q5 (cá là thịt), #1/8 q4 (nhím biển). Tester xét có quá khó cho bé 5–7 không.
5. Ảnh gà mẹ và gà con (`explore_animals`) có ba `fact` khác nhau ở ba ô (#1/1, #1/6, #2/1): không lặp chữ, nhưng bé gặp cùng một ảnh ba lần.
6. Hai ý gần nhau ở hai chủ đề: #1/1 Wild ("A douc finds all its food by itself.") và #2/4 Forest ("Doucs climb tall trees to eat leaves."). Không trùng chữ; tester xem có nên đổi một câu.
7. `validate`: chưa chạy. Phiên chính chạy cho #1, #2, #4.

### Chốt nguồn 25/11

Agent có web đã mở mọi link (kết quả ở scratchpad phiên chính: `sk070-lo1-nguon-1.md`, `sk070-lo1-nguon-2.md`). Content-editor đã chốt **62 dòng `[CẦN KIỂM]`** (60 `fact`, câu ví dụ `gibbon` #4/3, giải thích q4 #4/2):
- Mỗi dòng ghi "Nguồn (đã mở 25/11)", tên trang, link đã mở, câu chép nguyên văn.
- Link hỏng hay bị chặn đã thay bằng link agent mở được.
- Không còn dòng "chưa mở".
- `docs/backlog/SK-070-lo1-nguon.md` viết lại thành bảng chốt (kết quả, link đã mở, danh sách link hỏng).

Kết quả: 55 khớp không đổi câu, 1 đỡ một phần không đổi câu (#1/1 Pets: phần chim suy từ mục thức ăn của RSPCA), 6 câu đổi. Bảng "Sáu mươi câu `fact`" ở trên giữ làm lịch sử; sáu dòng dưới đây thay sáu dòng tương ứng.

**Câu đổi** (đếm từ như câu chính; VI cùng nội dung EN)

| Bài · ô | Cũ (EN · VI) | Mới (EN · VI) | Chữ in | Lý do |
| --- | --- | --- | --- | --- |
| #1/2 · `explore_fur` | Whiskers help a rabbit feel in the dark. · Bộ ria giúp thỏ dò đường trong bóng tối. | A rabbit has thick fur under its feet. (8) · Thỏ có một lớp lông dày ngay dưới bàn chân. | 13 | Không có trang tổ chức nào nói riêng về ria thỏ. House Rabbit Society: lòng bàn chân thỏ không có đệm thịt, chỉ có lớp lông dày. |
| #1/4 · `explore_fish` | Most fish sleep with their eyes open. · Phần lớn loài cá ngủ mà mắt vẫn mở. | Most fish have no eyelids to close. (7) · Phần lớn loài cá không có mí mắt để nhắm lại. | 14 | NOAA nói cá "nghỉ", không ngủ như thú; câu mới sát nguyên văn NOAA Fisheries ("Most fish don't have eyelids"). |
| #1/7 · `explore_crabs` | A crab's two claws are legs, too! · Hai cái càng của cua cũng là chân đấy! | It walks on eight legs, not its claws. (8) · Cua bò bằng tám cái chân, không bò bằng càng. | 15 | Animal Diversity Web nói càng không gọi là chân. Không dùng câu đề xuất "A crab has two claws and eight legs.": có hai con số (luật 2 cho một), và nghe trái câu chính "Crabs have ten legs" (bé nghe mười rồi tám). Câu mới một con số, không trái câu chính (mười chân thì tám chân bò, hai càng không dùng để bò). Câu chính không đổi vì khay Chơi xếp cua vào nhóm "More than eight legs". Vẫn ghi **đỡ một phần**: đúng với cua bò như cua đồng trong ảnh; cua bơi dùng đôi chân sau để bơi. |
| #1/8 · `explore_sponge` | Sponges have no mouth, eyes or brain. · Bọt biển không có miệng, không có mắt, cũng không có não. | Sponges have no mouth and no brain. (7) · Bọt biển không có miệng, cũng không có não. | 15 | Vế "mắt" không trang nào nói thẳng; NOAA (không miệng) và National Geographic (không não) đỡ câu mới. |
| #2/4 · `explore_pond` | Pond plants give frogs a place to hide. · Cây cỏ dưới ao cho ếch chỗ để trốn. | Pond plants give tadpoles a place to hide. (8) · Cây cỏ dưới ao cho nòng nọc chỗ để trốn. | 15 | Sát nguồn mạnh nhất (RHS: cây ao cho nòng nọc chỗ trú). Nòng nọc bé đã học ở #1 bài bốn. Câu q6 (ếch tìm thức ăn ở ao) vẫn là DOK 2. |
| #2/7 · `explore_rubbish` | A plastic bag lasts many, many years. · Một chiếc túi ni lông tồn tại được rất, rất nhiều năm. | Plastic can last a very, very long time. (8) · Đồ nhựa có thể tồn tại rất, rất lâu. | 15 | NOAA không nói riêng túi ni lông, không nêu số năm; câu mới sát hai trang NOAA ("persistent and long lasting", "may never fully go away"). |

**Chỉnh nhẹ, không đổi chữ bé nghe**
- #2/5 ô Dương xỉ: mốc năm trong dòng `[CẦN KIỂM]` đổi từ khoảng ba trăm sáu mươi thành khoảng ba trăm năm mươi triệu năm (Geoscience Australia). Chữ bé nghe không có số.
- #2/1 ô Quả bóng: giữ câu. Thêm dòng `>`: thẻ nguồn nói vật không sống "không tự di chuyển"; câu chỉ nói bóng nảy (khi bị ném, đập). Đã soát q1, q2, q5: không câu nào nói bóng tự chạy hay tự nảy.
- Các dòng "đỡ một phần" hay lưu ý chuyên môn còn lại (ghi trong bài, không đổi câu):
  - #1/3 vịt chải dầu: cấu tạo lông mới là lý do chính lông không thấm nước;
  - #1/2 cá heo con bú dưới nước: vế "dưới nước" chỉ ở trang SeaWorld;
  - #2/5 xương rồng, #1/4 trứng ếch: nguồn là một loài ở Mỹ.

**Clip:** sáu câu đổi, mỗi câu sinh một clip EN và một clip VI. Câu cũ chưa sinh clip, nên tổng clip `fact` lô 1 vẫn là 120. Chữ VI nên nghe thêm: "mí mắt", "nhắm lại", "nòng nọc" (ô Ao #2/4), "đồ nhựa".

## Phiên chính: đóng gói và chạy thử lô 1 (25/11)

- `validate content`: 0 lỗi, 152 cảnh báo cũ, không có mã `fact_*`.
- TTS lại `sinh-vat-song-o-dau`, `goi-ten-va-nhom-dong-vat`, `noi-song-tren-trai-dat` (q4 bài 2, câu ví dụ vượn): exit 0. Build gói exit 0, `check-pack` OK. Gói có **92 `fact`** (32 lô 0 + 60 lô 1), cả 92 có audio en và vi. Bản Release build OK (chưa cài máy thật).
- Chạy thử một lần trên iPhone 16 (bản Debug, gói mới; ảnh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l1-shots/`):
  - #2 bài 4 *Nơi sống của con vật*, Cả hai: trang Ao hiện mẩu "Did you know?" với câu mới "Pond plants give tadpoles a place to hide.", nút → khoá, thanh đoạn chạy (`01-pond-fact-locked.png`). Các trang Rừng, Biển, Rừng ngập mặn hiện `fact` đúng chữ.
  - #1 bài 1, chế độ chỉ Tiếng Việt: trang Con vật hiện `fact` "Gà mẹ kêu cục cục để gọi gà con tới ăn."; **vuốt trái bắt đầu từ bong bóng ngay khi trang vừa mở: app đứng yên ở trang 1/5, nút vẫn khoá** (`02-vi-held-after-swipe.png`). Đạt tiêu chí "vuốt từ bong bóng khi khoá" (mang từ lô 0). Vuốt từ loa 72 và chip VI: chưa thử riêng.
  - Đang đọc thì đưa app xuống nền (HOME) rồi mở lại: nút → đã mở (`03-after-background.png`). Đạt tiêu chí 7 lô 0.
  - Discoverer `khung-long/02`, trang 1/4: chạm nút → khi đang đọc, app đứng yên (`04-discoverer-held.png`). Đạt phần "mở một bài Discoverer kiểm chặn".
  - Chưa kiểm: Giảm chuyển động (lắc nút khoá không thấy được qua ảnh chụp tĩnh), VoiceOver, iPad. Trang Bắc Cực ô Hải mã ở Tiếng Việt: không mở lại (đã thấy `fact` VI hiện đúng ở #1 bài 1).
  - Ghi nhận ngoài phạm vi: ở chế độ chỉ Tiếng Việt, chữ khung của app ("Did you know?", "True? Tap the nod…") vẫn là tiếng Anh vì simulator đặt ngôn ngữ máy là tiếng Anh; chữ khung theo ngôn ngữ máy, không theo chế độ học. Đề xuất PM xem có cần theo chế độ học không.

## Tester lô 1 (25/11)

Phạm vi: F1, F2 cho 60 `fact` của #2 *Sinh vật sống ở đâu?* (27) và #1 *Gọi tên và nhóm động vật* (33), cộng 5 mục sửa ở #4 (bảng 2 của Nghiệm thu PM lô 0), bảng hệ quả lô 1 và gói đã build. **Không chạy simulator, không `xcodebuild`** (phiên chính đang chạy; luật một máy). Không sửa `content/`, không commit. Mọi số dưới đây là tôi chạy lại, không chép.

Lệnh đã chạy:
- `node tools/content-cli/src/cli.ts validate content` → 163 file (21 topic, 142 bài), **0 lỗi**, 152 cảnh báo, không có mã `fact_*` (cảnh báo đều `md_needs_check`).
- Đọc gói `content/.build/pack` bằng script riêng: đếm `fact`, đối chiếu chữ gói với markdown, kiểm hash audio có file thật.
- `afinfo` trên 360 clip (60 trang × tên ô, câu chính, `fact`; EN và VI) để đo giọng đầu.
- `curl -sL -A Mozilla/5.0` **88 link** trong 60 dòng `[CẦN KIỂM]` của `fact`, rồi **đọc nội dung từng trang mở được** và tìm đúng câu được trích (HTML lọc thẻ, PDF qua `pdftotext`).
- Soát gần trùng bằng máy (Jaccard trên từ) giữa 92 `fact` của gói, và giữa mỗi `fact` với câu chính, `examples`, `fact` thẻ thưởng, câu ví dụ từ vựng của chính bài; rồi soát lại bằng mắt.
- Grep 31 câu Khởi động của chủ đề khác trỏ sang #1, #2 (`recall_from.lesson`) và đọc từng câu.
- Đọc log `pipeline/tts-l1.log` (Whisper tự kiểm) và cắt clip VI cần nghe.

### Đạt

**Chữ (60 `fact`)**
- 60/60 `#### group` của 15 bài có `fact.en` / `fact.vi` và **đúng một dòng `> [CẦN KIỂM]` ngay dưới `fact.vi`** (không bài nào lệch dòng).
- Số từ EN: 60/60 ≤ 8 (đếm như `countWords` của `age-rules.ts`); dài nhất đúng 8. Chữ in mỗi trang (câu chính + `fact`) 10–15 từ, **không trang nào vượt 15** (luật 8).
- Con số: chỉ 2 câu có số (`explore_soft` "three hearts", `explore_crabs` "eight legs"), mỗi câu một số, đều ≤ 10 (luật 2). "first day", "touch one" không phải con số.
- EN và VI cùng nội dung ở 60/60 (luật 1). Chỗ VI nói rõ tên con vật mà EN dùng "Its" (#1/3 `explore_no_fly`, #2/2 `explore_sensitive`, #1/8 `explore_jelly`) là cố ý và không thêm ý.
- Không câu nào có bạo lực, máu, cảnh săn mồi, cái chết, thảm hoạ; bài *Đang sống, đã chết, chưa từng sống* không có `fact` nào nói về cái chết (đúng brief). Lời dặn an toàn bắt buộc có ở `fact` 4 ô (trinh nữ, nhện, rết, sứa).
- `validate`: 0 lỗi, không có `fact_words_en`, `fact_same_as_sentence`, `fact_same_as_reward`, `fact_not_explorer`.

**Nguồn**
- 88 link: **84 trả 200**. Tôi đọc nội dung từng trang và tìm được câu trích của hầu hết các dòng; chỗ máy báo lệch chỉ là tên trang trong ngoặc kép hay dấu nháy khác kiểu. Các câu khoa học đáng ngờ nhất đều có câu đỡ đúng chữ: Cornell (gà con đi, mổ "within hours of hatching"), nparks (héo vì mất nước), Hamburg (tua cuốn "circumnutation"), NYBG (lá xoay về phía sáng), Illinois Extension (giun "cells … sensitive to light", "breathe through my skin"), Carleton (bướm nếm bằng chân), NC State (châu chấu có màng nhĩ ở bụng), Florida Museum (python 338 đốt), NPS (nước vào miệng ra mang; dơi "hand wing"; gấu nâu ăn tạp), Geoscience Australia (dương xỉ ~350 triệu năm), UK Extension (gà nuốt sỏi, mề), MDC (vịt phết dầu; cuốn chiếu cuộn tròn), ADW (trâu đầm bùn; voọc ăn lá; cua bò bằng bốn đôi chân sau).
- 6 câu đổi 25/11 theo kết quả mở link (thỏ, cá, cua, nhựa, bọt biển, ao) đã vào bài đúng như bảng "Chốt nguồn 25/11", và đều sát hơn nguồn.

**Gói đã build (`content/.build/pack`)**
- **92/92 `fact`** (32 lô 0 + 27 #2 + 33 #1) có đủ `fact.en`, `fact.vi`, `audio.en`, `audio.vi`; **184/184 file clip có thật trong `assets/`**, 0 thiếu.
- Chữ `fact` trong gói **khớp 60/60** với markdown (gói đúng bản chữ mới nhất).
- Thời lượng giọng đầu (tên ô + câu chính + `fact`, đo bằng `afinfo`): **60/60 trang ≤ 12 s**. Dài nhất EN 7,9 s (#1/8 `explore_spiny`), VI **11,2 s** (#1/3 `explore_no_fly`: 2,0 + 4,6 + 4,5). Ước lượng của content-editor (max VI 9,0 s) thấp hơn thật 2,2 s.

**Năm mục sửa ở #4 (bảng 2)**
- Mục 2 (vượn): `03-rung-mua-nhiet-doi.md:622–623` câu ví dụ từ `gibbon` nay "A gibbon has very long arms." · "Con vượn có đôi tay rất dài."; dòng nguồn PIN mở được (200), trang có câu "proportionately long arms and hands with fingers that act like hooks". Không còn gần trùng `fact` ô Việt Nam.
- Mục 3 (q4 bài 2): `02-nam-cuc.md:462–…` prompt, giải thích, hai phản hồi đã đổi, giữ `dok: 2`, ba lựa chọn có hình, gợi ý cũ. Nguồn NOAA "Seals and sea lions" mở được, có câu về chân chèo. Câu mới không còn nhắc lại `fact` ô Seal.
- Mục 4 (cáo Bắc Cực): `01-bac-cuc.md:169` nay ghi "Ý tai nhỏ giữ ấm: **khớp**" kèm trích Columbus Zoo, "đỡ một phần" chỉ còn cho ý bàn chân. Đúng đề nghị.
- Mục 5 (ghi chú `>` cũ): 8 chỗ tester vòng 2 liệt kê đều đã sửa, cộng các chỗ grep thêm. Còn sót 3 chỗ, xem "Nên sửa 6".
- Mục 6 (luật 7): đã thêm dòng `>` cho `explore_vietnam` bài 3 (`03-rung-mua-nhiet-doi.md:132`) và `explore_crab` bài 4.

**Bảng hệ quả lô 1**
- 31 câu Khởi động của chủ đề khác trỏ sang #1, #2 (`recall_from.lesson`): tôi đọc cả 31. **30 câu vẫn đúng** khi app thôi đọc `examples` — hoặc ý nằm ở câu chính (hen/beak, lizard/scales, sparrow/eggs, lotus/pond, leaf/alive, mouse/fur, owl/feathers…), hoặc đã chuyển vào `fact` đúng như bảng (chim cánh cụt bơi, rừng có cây cao, nước biển lên xuống, cá sấu ăn cá, ếch đẻ trứng dưới nước, vòi voi, thỏ ăn thực vật, cá vàng là thú cưng, chó đẻ con). Câu thứ 31 xem "Nên sửa 7".
- Kiểm chéo bốn câu Khởi động của #4 (bài 2 w2, 3 w2, 4 w2, 6 w2): dòng `>` đã sửa và `fact` được trỏ tới có đúng ý.

### Lỗi chặn

**LC1 · `fact` ô "Crabs and shrimps" đẩy bé xếp sai ngay ở Chơi cùng bài.**
`content/explorer/goi-ten-va-nhom-dong-vat/07-con-trung-va-con-vat-nhieu-chan.md:217–218`
`fact.en: It walks on eight legs, not its claws.` · `fact.vi: Cua bò bằng tám cái chân, không bò bằng càng.`
- Bước tái hiện: mở #1 bài 7, Học ô "Crabs and shrimps" → nghe "Crabs have ten legs and hard shells." rồi `fact` "…eight legs…" (câu cuối, cũng là câu in trong mẩu "Bé có biết?") → sang Chơi, kéo món `tray_crab`.
- Mong đợi: bé xếp con cua vào nhóm **"More than eight legs"** (`tray_crab` → `group: tray_lots`, dòng `:338`; nhóm `tray_lots` ở `:301`).
- Thực tế dễ xảy ra: điều cuối bé nghe và điều duy nhất bé **đọc thấy** là "tám chân", mà khay có sẵn nhóm **"Eight legs"** (`tray_eight`, `:295`, dành cho con nhện); cùng bài còn có câu chính ô "Spiders" "A spider has eight legs." và ví dụ "a scorpion has eight legs, too". Theo SK-072 món sai bị từ chối, nên bé thử sai rồi loay hoay ở chính bài này.
- Đề nghị: đổi `fact` sang ý khác của cua (ví dụ đi ngang, mắt trên cuống, vỏ lột) và giữ ý "càng không phải chân để bò" cho ví dụ hay giải thích; hoặc nếu giữ ý này thì bỏ con số ("Its claws are not for walking." 6 từ).

**LC2 · Hai dòng `[CẦN KIỂM]` không có nguồn nào máy mở được** (TEMPLATE luật 3 đòi "link phải mở được"; trang chặn máy chỉ được làm nguồn phụ và phải có thêm một nguồn mở được). Người duyệt chuyên môn hiện không mở được gì để kiểm:

| Bài · ô | Dòng | Link duy nhất | Kết quả hôm nay |
| --- | --- | --- | --- |
| #1 bài 2 · `explore_fur` | `02-dong-vat-co-vu.md:133` | `https://rabbit.org/treating-sore-hocks/` | 301 → `https://rabbit.org/health/treating-sore-hocks/`, rồi hết giờ / 504 (thử hai lần, có `--http1.1`, 90 s) |
| #1 bài 8 · `explore_spiny` | `08-oc-bach-tuoc-va-con-vat-bien.md:169` | `https://www.montereybayaquarium.org/animals/animals-a-to-z/purple-sea-urchin` | **405** (trang chặn máy, như Britannica ở lô 0) |

- Hai câu này đều là câu content-editor **đổi hoặc chọn theo chính nguồn đó**, nên không đối chiếu được là rủi ro thật, không chỉ hình thức.
- Đề nghị: `explore_fur` ghi link đã chuyển hướng (`…/health/treating-sore-hocks/`) và thêm một nguồn mở được; `explore_spiny` thêm một trang NOAA/NPS/Smithsonian nói chân ống của nhím biển (ô `explore_soft` cùng bài đã có NOAA làm mẫu).
- Ghi thêm, không chặn: `explore_rubbish` (`sinh-vat-song-o-dau/07:143`) có một link NOAA hết giờ (`blog.marinedebris.noaa.gov/node/372`, 504), nhưng link NOAA thứ hai mở được và **có** câu "may never fully go away" → câu vẫn có nguồn.

### Nên sửa

1. **Dòng nguồn trích câu không có trên trang** — `goi-ten-va-nhom-dong-vat/05-co-the-cac-con-vat.md:193`, ô `explore_special`. Dòng ghi NatGeo Kids nói `"pick up and squash food"`; tôi đọc hết trang `kids.nationalgeographic.com/animals/mammals/facts/african-elephant` (200): **không có chuỗi "squash"**. Trang có "Like most noses, trunks are for smelling." và "picking a berry from the ground or plucking a single leaf off a tree". Câu `fact` vẫn đúng; chỉ cần sửa câu trích. (Trích sai này có sẵn trong kết quả của agent web, `sk070-lo1-nguon-1.md` dòng 30.)
2. **`fact` chép nguyên văn `examples`** — `goi-ten-va-nhom-dong-vat/02-dong-vat-co-vu.md:153`, ô `explore_milk`: `fact.en` "Most mammals have babies, not eggs." trùng **từng chữ** `examples.3.en` "most mammals have babies, not eggs". Ngoại lệ một của luật 4 cho phép mang *ý* của ví dụ, nhưng các ô khác đều viết lại ("tall trees to climb" → "Doucs climb tall trees to eat leaves."). Câu hiện cũng không "bất ngờ" (luật 2): nó chỉ nhắc lại điều ô Milk vừa dạy. Đề nghị viết lại, vẫn giữ ý q3 cần (ví dụ "A baby buffalo drinks milk, it never hatches." — cần đếm lại từ).
3. **Hai ô cạnh nhau của #1 bài 6 dùng cùng khuôn "both … fish"** — `06-con-vat-an-gi.md:187` ô Meat-eaters "Crocodiles and egrets **both** like to eat fish." và `:211` ô Eat both "Bears eat **both** berries and fish." Bé nghe hai câu này liền nhau ở trang 3 và trang 4, mà chữ "both" ở ô "Eat both" chính là chữ dạy khái niệm ăn tạp. EN dễ rối (VI không rối vì dùng "đều" / "cả … lẫn"). Đề nghị bỏ "both" ở câu ô Meat-eaters ("Crocodiles and egrets like to eat fish." 7 từ).
4. **Công thức "look, but never touch" dùng ba lần** (máy đo Jaccard 0,43–0,50): `07-con-trung-va-con-vat-nhieu-chan.md:193` "Its silk web says: look, but never touch." · `08-oc-bach-tuoc-va-con-vat-bien.md:216` "On the beach, look but never touch." (hai bài liền nhau) · lô 0 `noi-song-tren-trai-dat/03-rung-mua-nhiet-doi.md:201` "Its bright skin says: look, but never touch.". Câu nhện và câu ếch độc chỉ khác hai từ. Lặp lời dặn an toàn là tốt, nhưng ba lần cùng một khuôn thì mất cái "bất ngờ" của mẩu "Bé có biết?". Đề nghị đổi khuôn một trong hai câu của #1 (ví dụ ô Jellyfish nói lý do: "A jellyfish on sand can still sting.").
5. **Gần trùng câu ví dụ từ vựng cùng bài** (đúng loại lỗi lô 0 với từ `gibbon`) — `sinh-vat-song-o-dau/02-vat-song-nao-cung-cu-dong.md:152` `fact` "Vine tips circle slowly to find sticks." với câu ví dụ của từ `vine` "A vine climbs up a stick." trong chính bài. Bé nghe hai câu cùng ý (dây leo + thanh) ở Học trang 2 và trang "Từ mới". Ưu tiên thấp.
6. **Ghi chú `>` cũ còn sót** (không phải chữ bé nghe, nhưng sẽ dẫn nhầm lô sau — cùng loại với mục 5 bảng 2):
   - `noi-song-tren-trai-dat/08-moi-con-vat-mot-noi-song.md:24`: "Sửa `animals_live_anywhere` ở ý chính hai và ba, **ví dụ ba của ô "Hot and dry"**…" — ý này nay ở `fact` ô Hot and dry (lô 0). Đây là bài #4 duy nhất chưa sửa dòng mở bài.
   - `noi-song-tren-trai-dat/03-rung-mua-nhiet-doi.md:369`: "đáp án là ảnh bé vừa gặp ở kệ Chơi (và **nghe tên ở ví dụ ô Việt Nam**)" — tên con vượn nay ở `fact`, không ở ví dụ.
   - `noi-song-tren-trai-dat/_topic.md:577`: dòng SK-070 vẫn ghi "bài 2 q4 → `fact` ô `explore_seal`", trong khi q4 đã đổi 25/11 và không còn cần ý đó.
7. **Bảng hệ quả lô 1 thiếu một ý** — `goi-ten-va-nhom-dong-vat/06-con-vat-an-gi.md`, ô `explore_plants`, `examples.1` "a buffalo eats grass" · "trâu ăn cỏ". Hai câu dựa vào ý này: **q1 cùng bài** ("What does a buffalo eat?", DOK 1) và **câu Khởi động w3 của *Thời tiết và các mùa* bài 6** ("A buffalo eats small fish.", Sai; giải thích "A buffalo eats grass."). `fact` của ô nói thỏ và voi, không nói trâu. Thực tế **ảnh của ô là "A buffalo eating grass"** và dòng `>` trong bài ghi rõ ảnh là bằng chứng của q1, nên bé vẫn trả lời được — nhưng theo luật 6 thì phải ghi dòng này vào bảng ("ý đã có ở ảnh"), để lô sau không bỏ sót.
8. **Câu DOK 2 thành gần như nhớ lại** — `sinh-vat-song-o-dau/07-bao-ve-nhung-noi-song-nho.md:472` q5 "Which one needs a dark, damp place?" (đáp án con giun) với `fact` ô "Look gently" (`:162`) "Worms breathe through their **damp** skin." · "Giun thở qua lớp **da ẩm** của mình." Bài đã cố ý sửa `alt` ảnh để VoiceOver không đọc chữ "damp", nay chính lời Học ghép "giun" với "ẩm". Cùng loại với "Nên sửa 3" của tester vòng 2 (q4 bài 2 lô 0) mà PM đã cho sửa. Đề nghị: đổi gợi ý/câu hỏi q5, hoặc bỏ chữ "damp" khỏi `fact` (ý "da ẩm" còn ở giải thích).

### Góp ý

- `07-con-trung-va-con-vat-nhieu-chan.md:239` ô "Lots of legs": EN "Centipedes can bite, so never touch **one**." đọc cùng lúc bé nhìn **ảnh con cuốn chiếu** (vô hại, cố ý không có ảnh rết). VI gọi tên "rết" hai lần nên rõ; EN thì "one" dễ bị hiểu là con trong ảnh. Cân nhắc "A centipede can bite, so never touch it." hoặc để tên con ở đầu câu.
- `sinh-vat-song-o-dau/04-noi-song-cua-con-vat.md` q6 (`habitat_is_a_home`) có gợi ý "Remember what the pond gives **a frog**.", nhưng `fact` ô Pond nay nói **nòng nọc** (đổi 25/11). Gợi ý nên đổi theo ("…gives a frog and its tadpoles").
- VI thêm chi tiết EN không có (nhỏ, không ảnh hưởng câu hỏi): `#2/1 explore_plants` "cho tới khi **được tưới**" (EN "until it gets water" — mưa cũng được); `#2/2 explore_slow_plants` "tìm **thanh tre** để bám" (EN "sticks").
- Hai `fact` lặp lại gần hết câu chính nên ít bất ngờ: `#1/6 explore_plants` "Rabbits and elephants **eat only plants**, too." (câu chính "Herbivores eat only plants.") và `#1/3 explore_reptiles` "**Crocodiles are reptiles** with big, tough **scales**." (câu chính "Reptiles have dry skin with scales."). Cả hai đều có lý do ở bảng hệ quả, nhưng là hai ô "nhạt" nhất của lô.
- Trang VI dài nhất là **11,2 s** (#1 bài 3 ô "Some birds cannot fly": câu chính 4,6 s + `fact` 4,5 s). Dưới trần 12 s nhưng bé phải chờ 11 s mới bấm được →, dài hơn mọi trang lô 0 (max 9,9 s). Nếu muốn an toàn thì rút `fact.vi` ("Đôi cánh của chim cánh cụt như mái chèo khi ở dưới nước." → "Cánh chim cánh cụt như mái chèo dưới nước.").
- `sinh-vat-song-o-dau/01-vat-song-hay-khong-song.md:181` ô Non-living things là ô duy nhất của lô không có dòng `>` cho luật 7: ảnh là quả bóng nằm yên, câu nói "bounces". Không trái ảnh, chỉ thiếu dòng ghi.
- Ngoài phạm vi SK-070 (có từ trước, không do lô 1): `noi-song-tren-trai-dat/02-nam-cuc.md:462–464` — hình câu hỏi của q4 bài Nam Cực là `w1` của #1 bài 1, `alt` "A bamboo fence in a garden" · "Hàng rào tre trước khu vườn". Hàng rào tre vườn Việt Nam cho câu hỏi về Nam Cực trông như chép nhầm; app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình, nên bé không thấy, nhưng `alt` vẫn vào VoiceOver. PM xem có mở ticket riêng không.
- `#1 bài 4` thẻ thưởng "Frogs call loudly after the rain." gần ý `fact` ô Swamp của lô 0 ("At night, frogs here sing very loudly.") — khác chủ đề, khác mốc thời gian, chấp nhận được; ghi để lô sau không thêm câu "ếch kêu to" thứ ba.

### Chưa kiểm

- **Nghe clip VI**: phiên này không có loa. Máy tự kiểm (Whisper, `pipeline/tts-l1.log`) đánh dấu **6 clip `fact` VI mới** và **1 clip mới của #4** (phản hồi tuần lộc ở q4 bài 2). Tôi cắt 7 clip đó cộng 12 clip content-editor và tôi muốn nghe (chữ khó, câu đổi 25/11) vào `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l1-nghe-vi/` (19 file + `README.txt` ghi câu chữ và lý do).

  | Clip bị máy đánh dấu | Câu | Máy nghe ra |
  | --- | --- | --- |
  | `01` #2/1 `explore_animals` | Ngay ngày đầu tiên, gà con đã biết đi và biết mổ. | "**già** con" |
  | `02` #2/3 `explore_dead` | Giun đất kéo lá khô xuống dưới đất. | "**dùng** đất" |
  | `03` #2/4 `explore_forest` | Voọc leo lên cây cao để ăn lá. | "**vọt**" |
  | `04` #1/1 `explore_wild` | Voọc tự tìm lấy mọi thức ăn của mình. | "**vọc**" |
  | `05` #1/3 `explore_reptiles` | Cá sấu là bò sát, có lớp vảy to và cứng. | "lớp **vẫy**" |
  | `06` #1/8 `explore_spiny` | Giống sao biển, nhím biển đi bằng những bàn chân nhỏ xíu. | "**nhiếm** biển" |
  | `07` #4/2 `q4_reindeer` | Đôi chân dài giúp tuần lộc đi trên tuyết. | "tuần **lọc**" |

  "voọc" bị đánh dấu ở **12 clip khác** của lô 1 (câu chính, giải thích, phản hồi, từ vựng), không riêng `fact` — nếu nghe thấy sai thật thì phải đổi cách viết ở cả chủ đề, không chỉ ở `fact`.
- **Hai trang chặn máy** (LC2): người duyệt mở bằng trình duyệt để xác nhận, hoặc content-editor đổi nguồn.
- **Cân âm lượng** (LUFS) clip `fact` so với clip câu chính: chưa đo.
- **Mọi ca cần máy**: bố cục mẩu "Bé có biết?" với 15 bài mới, Dynamic Type, iPad, VoiceOver, Giảm chuyển động. Phiên này không bật simulator theo yêu cầu; phiên chính đã chạy một lượt (mục trên).
- **Ảnh thật của 15 bài**: tôi chỉ đọc `image.brief` và `alt` để kiểm luật 7, chưa mở file ảnh.

### Sửa theo tester lô 1 (content-editor, 25/11)

Nháp AI, chế độ auto, làm theo khuyến nghị của tester. Chỉ sửa `content/` và `docs/backlog/SK-070-lo1-nguon.md`. Chưa chạy `validate`; số từ đếm tay theo `countWords`. Không commit.

**Câu đổi (cần TTS; EN và VI cùng nội dung)**

| # | Bài · chỗ | Cũ | Mới (EN · VI) | Chữ in | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 | #1/7 `explore_crabs` `fact` | It walks on eight legs, not its claws. · Cua bò bằng tám cái chân, không bò bằng càng. | A crab's claws are not for walking. (7) · Cua không dùng càng để bò. | 14 | LC1: "tám chân" đẩy bé xếp cua vào nhóm "Eight legs" ở Chơi. Câu mới không có con số, không trái câu chính "ten legs". Nguồn ADW cua tuyết (đã mở) |
| 2 | #1/2 `explore_milk` `fact` | Most mammals have babies, not eggs. · Phần lớn động vật có vú đẻ con, không đẻ trứng. | Only a few mammals lay eggs. (6) · Chỉ có rất ít động vật có vú đẻ trứng. | 13 | Nên sửa 2: bản cũ chép từng chữ ví dụ ba. Nguồn San Diego Zoo (đã mở) |
| 3 | #1/6 `explore_meat` `fact` | Crocodiles and egrets both like to eat fish. · Cá sấu và cò đều thích ăn cá. | Crocodiles and egrets like to eat fish. (7) · Cá sấu và cò thích ăn cá. | 11 | Nên sửa 3: bỏ "both", vì ô kế bên tên "Eat both" |
| 4 | #1/8 `explore_jelly` `fact` | On the beach, look but never touch. · Thấy sứa trên bãi biển, em chỉ nhìn, đừng bao giờ chạm vào. | Keep away from jellyfish on the sand. (7) · Tránh xa những con sứa nằm trên cát nhé. | 15 | Nên sửa 4: lô 1 chỉ giữ khuôn "look, but never touch" ở ô nhện #1/7. Câu mới sát NPS ("Stay away from jellyfish washed up on the shore") |
| 5 | #2/2 `explore_slow_plants` `fact` | Vine tips circle slowly to find sticks. · Ngọn dây leo xoay vòng thật chậm, tìm thanh tre để bám. | Vine tips circle slowly to grab something. (7) · Ngọn dây leo xoay vòng thật chậm, tìm thứ gì đó để bám. | 13 | Nên sửa 5: gần trùng câu ví dụ từ `vine`; VI thừa "thanh tre" |
| 6 | #2/7 `explore_look` `fact` | Worms breathe through their damp skin. · Giun thở qua lớp da ẩm của mình. | Worms breathe through their skin. (5) · Giun thở qua lớp da của mình. | 13 | Nên sửa 8: chữ "damp" làm câu q5 ("dark, damp place") thành nhớ lại. Ý "ẩm" còn ở giải thích q5 |
| 7 | #1/7 `explore_millipedes` `fact.en` | Centipedes can bite, so never touch one. | A centipede can bite, so never touch it. (8) · VI giữ | 15 | Góp ý: chữ "one" dễ hiểu là con cuốn chiếu trong ảnh |
| 8 | #1/3 `explore_no_fly` `fact.vi` | Đôi cánh của chim cánh cụt như mái chèo khi ở dưới nước. | Cánh chim cánh cụt như mái chèo dưới nước. · EN giữ | 14 | Góp ý: trang VI dài nhất lô (11,2 s) |
| 9 | #2/1 `explore_plants` `fact.vi` | Cây khát nước sẽ rũ xuống, cho tới khi được tưới. | Cây khát nước sẽ rũ xuống, cho tới khi có nước. · EN giữ | 14 | Góp ý: VI thêm "được tưới" mà EN không có |
| 10 | #2/1 `explore_animals` `fact.vi` | Ngay ngày đầu tiên, gà con đã biết đi và biết mổ. | Những chú gà con mới nở một ngày đã biết đi và biết mổ. · EN giữ | 15 | Whisper nghe "già con"; thêm ngữ cảnh trước "gà con". Vẫn nên nghe |
| 11 | #2/3 `explore_dead` `fact.vi` | Giun đất kéo lá khô xuống dưới đất. | Giun đất kéo lá khô xuống hang của mình. · EN giữ | 14 | Whisper nghe "dùng đất"; câu mới sát nguồn MDC ("into its burrows") |
| 12 | #2/4 q6 `hint` | Remember what the pond gives a frog. · Em nhớ lại cái ao cho ếch những gì nhé. | Remember what the pond gives tadpoles. (6) · Em nhớ lại cái ao cho nòng nọc những gì nhé. | — | Góp ý: `fact` ô Pond nay nói nòng nọc |

Clip cần sinh lại: 6 `fact` đủ EN và VI (dòng 1–6), 1 `fact.en` (dòng 7), 4 `fact.vi` (dòng 8–11), 2 `hint` (dòng 12). Tổng 19 clip.

**Không đổi chữ, chỉ sửa nguồn hay ghi chú**
- LC2:
  - #1/2 `explore_fur`: nguồn chính đổi thành chương "Rabbits" trên PubMed Central (https://pmc.ncbi.nlm.nih.gov/articles/PMC7152457, "their feet are covered with thick coarse fur…"); rabbit.org là nguồn phụ.
  - #1/8 `explore_spiny`: nguồn chính ASU Ask A Biologist (https://askabiologist.asu.edu/explore/sea-urchins-do-research), phụ Two Oceans Aquarium; bỏ Monterey Bay Aquarium (405).
  - Hai câu giữ nguyên (theo `sk070-l1-nguon-3.md` của phiên chính).
- Nên sửa 1: #1/5 `explore_special` sửa câu trích NatGeo Kids. Trang không có "squash"; câu trích mới là "picking a berry from the ground or plucking a single leaf off a tree".
- Nên sửa 6, ba dòng `>` cũ:
  - `noi-song-tren-trai-dat/08:24` nay trỏ `fact` ô Hot and dry;
  - `03:369` nay trỏ `fact` ô Việt Nam;
  - `_topic.md:577` ghi q4 bài 2 đã đổi.
- Góp ý: thêm dòng `>` luật 7 cho #2/1 `explore_things`.
- `explore_rubbish`: link NOAA tutorial (mở được) đặt lên trước link blog (có lúc 504).

**Bảng hệ quả lô 1, thêm một dòng** (Nên sửa 7)

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| #1 · 6 | Plant-eaters (1) | trâu ăn cỏ | q1 (DOK 1); *Thời tiết và các mùa* 6 w3 | Không chuyển: ảnh của ô là "A buffalo eating grass" (ý đã có ở ảnh), câu chính "Herbivores eat only plants." |

**Chữ VI nên nghe** (Whisper đánh dấu; không có từ thay tự nhiên nên giữ):
- "voọc": #2/4 Forest, #1/1 Wild và 12 clip khác. Duy nghe; nếu sai thật thì đổi cách viết cả chủ đề.
- "vảy": #1/3 Reptiles, "lớp vảy" bị nghe thành "lớp vẫy".
- "nhím biển": #1/8 Spiny; "cầu gai" là tên khác nhưng nhãn Chơi và câu q4 dùng "nhím biển".
- "tuần lộc": #4/2 q4.
- Câu VI mới cũng nên nghe:
  - "gà con" (dòng 10), "hang" (dòng 11);
  - "Cua không dùng càng để bò.";
  - "Tránh xa những con sứa nằm trên cát nhé.";
  - "Chỉ có rất ít động vật có vú đẻ trứng.".

**Không làm:** góp ý "hai `fact` nhạt" (#1/6 Plant-eaters, #1/3 Reptiles). Cả hai có lý do ở bảng hệ quả (q2, q3; q2, w2); đổi thì phải tìm nguồn mới. Ghi lại để PM quyết.

## Phiên chính sau sửa theo tester lô 1 (25/11)

- `validate content`: 0 lỗi, 152 cảnh báo cũ. TTS lại 3 chủ đề (19 clip đổi): exit 0. Build gói exit 0, `check-pack` OK. Gói vẫn 92 `fact`, đủ audio en/vi; câu cua mới "Cua không dùng càng để bò." có trong gói. Bản Release build OK (chưa cài máy thật).
- Không chạy lại simulator: lượt này chỉ đổi chữ và nguồn, không đổi code (giống quyết định PM ở SK-072).

## Nghiệm thu PM lô 1 (25/11)

Chế độ auto (Duy 17/11, 22/11). PM chốt theo khuyến nghị và ghi vào "Quyết định đã ghi" (21–24). Việc thuộc Duy ghi ở "Câu hỏi còn mở" (7, 8), không chặn lô 2.

**Kết luận: lô 1 done (chờ Duy commit / nghe clip VI).** Ticket vẫn `in_progress` cho lô 2–4. Lô 0 đã vào commit `935e278`.

Lô 1 đạt đủ điều kiện ở dòng "Các lô 1–4":
- 60/60 nhóm có `fact` và một dòng `[CẦN KIỂM]` đã mở nguồn;
- `validate` 0 lỗi (phiên chính, sau lượt sửa tester);
- có bảng hệ quả, thêm một dòng theo "Nên sửa 7";
- tester 0 lỗi chặn còn mở (LC1, LC2 đã sửa, bảng 1);
- gói `check-pack` OK: 92 `fact`, đủ audio en/vi;
- đã mở #2 bài 4 và #1 bài 1 trên iPhone 16.

### 1. Lỗi chặn và "Nên sửa" của tester lô 1

PM đối chiếu từng mục với bài bằng grep ngày 25/11. Không mục nào còn mở.

| Mục | Kết | Bằng chứng (PM grep) |
| --- | --- | --- |
| LC1 · `fact` cua "eight legs" đẩy bé xếp vào nhóm "Eight legs" | đã sửa | `goi-ten-va-nhom-dong-vat/07…:217–218` "A crab's claws are not for walking." · "Cua không dùng càng để bò.": không con số, không trái câu chính "ten legs" và nhóm `tray_lots` |
| LC2 · hai nguồn không mở được (thỏ, nhím biển) | đã sửa | `02-dong-vat-co-vu.md:133` nguồn chính PubMed Central PMC7152457; `08-oc-bach-tuoc…:169` nguồn chính ASU Ask A Biologist, đã bỏ Monterey Bay (405). Link do phiên chính mở (`sk070-l1-nguon-3.md`). Tester lô 2 mở lại hai link này (mục 7) |
| NS1 · trích "squash" không có trên trang | đã sửa | grep "squash" trong `goi-ten-va-nhom-dong-vat/`: 0 chỗ; câu trích mới đúng chữ tester tìm thấy |
| NS2 · `fact` ô Milk chép nguyên ví dụ ba | đã sửa | `02…:153–154` "Only a few mammals lay eggs." · "Chỉ có rất ít động vật có vú đẻ trứng." Vẫn giữ ý q3 cần |
| NS3 · "both" ở ô Meat-eaters cạnh ô "Eat both" | đã sửa | `06-con-vat-an-gi.md:187` "Crocodiles and egrets like to eat fish." |
| NS4 · khuôn "look, but never touch" ba lần | đã sửa | Ô sứa `08…:216` "Keep away from jellyfish on the sand.". Còn hai lần (ếch độc #4/3, nhện #1/7): giữ, Quyết định 22 |
| NS5 · `fact` dây leo gần trùng câu ví dụ từ `vine` | đã sửa | `sinh-vat-song-o-dau/02…:152–153` "…to grab something." · "…tìm thứ gì đó để bám." |
| NS6 · ba dòng `>` cũ ở #4 | đã sửa | `08-moi-con-vat…:24` trỏ `fact` ô Hot and dry; `03-rung-mua…:369` trỏ `fact` ô Việt Nam; `_topic.md:577` ghi q4 đã đổi. PM thấy thêm một chỗ sót cùng loại ở `02-nam-cuc.md:109`, đưa vào lượt sửa đầu lô 2 (Quyết định 24) |
| NS7 · bảng hệ quả thiếu ý "trâu ăn cỏ" | đã sửa | Dòng thêm ở "Sửa theo tester lô 1": ý đã có ở ảnh ô Plant-eaters |
| NS8 · chữ "damp" làm q5 thành câu nhớ lại | đã sửa | `sinh-vat-song-o-dau/07…:162–163` "Worms breathe through their skin." · "Giun thở qua lớp da của mình." |

Các góp ý của tester đã làm: câu rết đổi thành "A centipede can bite, so never touch it."; rút `fact.vi` ô chim cánh cụt; VI ô Plants bỏ "được tưới"; dòng `>` luật 7 cho ô Non-living things; gợi ý q6 #2/4 đổi theo nòng nọc. Góp ý "ếch kêu to" chỉ ghi để lô sau không thêm câu thứ ba (đưa vào bài học, mục 7). Góp ý hình câu hỏi q4 bài Nam Cực: Quyết định 24.

Tester **chưa rà lại** lượt sửa (12 câu đổi, nguồn LC2). PM đã đối chiếu chữ bằng grep; phiên chính đã chạy `validate`, build và `check-pack`. Tester rà lại lượt sửa ở đầu vòng lô 2 (mục 7, brief tester), không chặn việc đóng lô 1.

### 2. Hai góp ý content-editor để PM quyết

- **Hai `fact` "nhạt"** (#1 bài 6 Plant-eaters, #1 bài 3 Reptiles): **giữ**, Quyết định 21. Từ lô 2, `fact` phải mang ý cần thì thêm một chi tiết bất ngờ.
- **Khuôn "look, but never touch" ở ô nhện:** **giữ**, Quyết định 22. Lô 2–4 không dùng khuôn này nữa.

### 3. Tiêu chí mang từ lô 0

Lượt chạy thử lô 1 (một lần, iPhone 16, gói mới) làm thêm được **2 tiêu chí lô 0**. Lô 0 nay đạt **25/29**. Bốn tiêu chí còn lại đều cần máy thật của Duy.

| Việc (kế hoạch lô 0 mục 4, bước 6) | Kết | Bằng chứng / ghi chú |
| --- | --- | --- |
| Đang đọc thì xuống nền rồi mở lại | **đạt**, tick tiêu chí | `03-after-background.png`: nút → đã mở |
| Mở một bài Discoverer kiểm chặn | **đạt** (tiêu chí đã tick ở lô 0) | `khung-long/02` trang 1/4: chạm → khi đang đọc, trang đứng yên |
| Chế độ Tiếng Việt | **đạt**, tick tiêu chí chạy thử | #1 bài 1 trang Con vật: câu chính và `fact` chỉ VI, tranh lớn, vừa màn (`02-vi-held-after-swipe.png`). Không mở lại trang Hải mã, nhưng dùng cùng view và gói thật |
| Vuốt trái bắt đầu từ bong bóng khi khoá | **đạt** | Trang đứng yên ở 1/5 |
| Ảnh chụp | **đạt, có lưu ý** | 4 ảnh ở `sk070-l1-shots/`. Cả 4 ảnh chụp lúc nút đã mở (đỏ son, không loa, không dải "đang nghe"), kể cả hai ảnh tên "locked", "held". Bằng chứng trạng thái khoá là quan sát của phiên chính (trang không đổi) cộng UI test `testLearnWaitsForTheVoice` của lô 0. Lượt chạy thử lô 2 chụp ngay sau khi chạm, lúc nút còn khoá |
| Giảm chuyển động: chạm nút khoá không lắc | **chưa kiểm** | Ảnh tĩnh không thấy lắc. Chuyển Duy kiểm trên máy thật, cùng lượt bật Giảm chuyển động của SK-072 |
| VoiceOver: nút mở ngay | **chưa kiểm** | Duy kiểm trên máy thật (như lô 0) |
| iPad: trang Hải mã | **chưa kiểm** | Luật một máy; Duy |
| Bản Release trên iPhone Duy | **chưa** | Release (lô 0 + 1) build OK; chờ Duy cắm máy |
| Vuốt bắt đầu từ loa 72 và chip VI (khi khoá, khi mở); vuốt từ bong bóng **khi đã mở** | **chưa kiểm** | Không phải tiêu chí chặn. Kiểm việc vuốt không bị nút nuốt mất. Chuyển lượt chạy thử lô 2 |
| Trang #4 bài 3 ô Rainforest in Vietnam | **chưa kiểm** | Chuyển lượt chạy thử lô 2 |

### 4. Ngoài phạm vi: chữ khung app ở chế độ chỉ Tiếng Việt

Phiên chính thấy: hồ sơ chọn chỉ Tiếng Việt, simulator đặt tiếng Anh, thì nhãn "Did you know?" và câu dẫn "True? Tap the nod…" vẫn là tiếng Anh. Chữ bài học (câu chính, `fact`, tên ô) đúng VI.

Đây không phải lỗi của SK-070. Mọi chuỗi giao diện theo ngôn ngữ máy, quy ước có từ SK-005 (`Localizable.xcstrings`). Ngoại lệ duy nhất là gợi ý kệ Chơi SK-059, đọc bản VI từ `vi.lproj` bất kể ngôn ngữ máy. **PM không mở ticket.** Đổi quy ước này là quyết định về mô hình ngôn ngữ của sản phẩm, nên ghi câu hỏi 7 cho Duy:

- **A. Giữ như hiện nay** (chữ khung theo ngôn ngữ máy). Không tốn gì. Máy phụ huynh ở Việt Nam thường đặt tiếng Việt, nên lệch chỉ xảy ra trên máy tiếng Anh.
- **B. Chữ khung trong màn bài học theo chế độ học của hồ sơ** (đề xuất). Phạm vi: Học, Chơi, Quiz, Tổng kết, gồm các nhãn như "Bé có biết?", câu dẫn Đúng/Sai, chữ nút. "Tiếng Việt" thì VI; "English" và "Cả hai" thì EN, như câu chính. Trang chủ, Cài đặt, Góc phụ huynh vẫn theo máy. Cách làm theo tiền lệ SK-059. Một ticket nhỏ cho ios-dev, thêm một UI test ở chế độ Tiếng Việt trên máy tiếng Anh.
- **C. Cả app theo chế độ học.** Lớn hơn: đụng Góc phụ huynh, nơi người đọc là người lớn. Không đề xuất.

PM đề xuất **B**, mở ticket khi Duy đồng ý. Không chặn lô 2. Đã ghi vào `docs/tasks.md` mục 4.

### 5. Clip VI cần nghe (lưu ý thư mục đã cũ một phần)

Thư mục nghe `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l1-nghe-vi/` (19 file + `README.txt`) do tester cắt **trước** lượt sửa theo tester. Lượt sửa đổi chữ VI và đã sinh lại clip, nên thư mục **đã cũ với 5 câu VI đổi** mà content-editor ghi "nên nghe":
- **2 clip trong thư mục là bản cũ:**
  - `01-sv1-explore_animals-fact.m4a` (nay "Những chú gà con mới nở một ngày đã biết đi và biết mổ.");
  - `02-sv3-explore_dead-fact.m4a` (nay "Giun đất kéo lá khô xuống hang của mình.").
- **3 câu mới chưa có trong thư mục:**
  - #1/7 ô cua "Cua không dùng càng để bò.";
  - #1/8 ô sứa "Tránh xa những con sứa nằm trên cát nhé.";
  - #1/2 ô Milk "Chỉ có rất ít động vật có vú đẻ trứng.".

**[agent] phiên chính:** cắt lại 5 clip này từ gói hiện tại vào cùng thư mục (thay `01`, `02`, thêm `20`–`22`) và sửa `README.txt` trước khi Duy nghe. Thư mục nằm trong scratchpad nên có thể mất khi máy dọn; nếu mất thì dựng lại từ gói. Clip VI đáng nghe nhất:
- "voọc" (Whisper đánh dấu ở 14 clip: nếu sai thật thì đổi cách viết ở cả chủ đề);
- "lớp vảy";
- "nhím biển";
- "tuần lộc";
- "gà con" ở đầu câu.

### 6. Câu cho Duy (không chặn lô 2)

1. **Nghe clip VI lô 1** khi phiên chính đã cắt lại (mục 5). Clip nào sai thì content-editor đổi chữ ở lượt sửa đầu lô 2.
2. **Commit lô 1.** PM đề xuất một commit SK-070 lô 1, gồm:
   - nội dung `content/explorer/goi-ten-va-nhom-dong-vat/`, `sinh-vat-song-o-dau/`;
   - lượt sửa ở `noi-song-tren-trai-dat/`;
   - dòng `>` ở `cay-quanh-em/01`, `cay-quanh-em/03`, `lon-len/04`;
   - `tools/content-cli/tts-vi/variants.json`;
   - `docs/backlog/SK-070-lo1-nguon.md` và tài liệu.

   Tách khỏi các thay đổi của SK-071 nếu có.
3. **Chữ khung ở chế độ Tiếng Việt:** A, B hay C (mục 4; PM đề xuất B).
4. Các câu lô 0 vẫn còn: xem trên máy (giờ có thêm lô 1), VoiceOver, Giảm chuyển động, iPad; bạn đồng hành lên header; `fact` cho Discoverer.

### 7. Kế hoạch lô 2 (#3 *Chuỗi thức ăn* 4 bài, #5 *Thời tiết và các mùa* 6 bài, #6 *Cơ thể của em* 6 bài)

16 bài, **66 nhóm** `explore_groups` (PM đếm `#### group explore_` ngày 25/11). Thư mục: `content/explorer/chuoi-thuc-an/`, `thoi-tiet-va-cac-mua/`, `co-the-cua-em/`.

**Thứ tự** (như lô 1):
1. **Content-editor, lượt sửa đầu:** hai mục ở Quyết định 24, cộng các clip VI Duy báo sai (nếu đã có).
2. **Content-editor soạn `fact`:** theo thứ tự #3, #5, #6. Mỗi câu có 2 link đề xuất, ghi vào `docs/backlog/SK-070-lo2-nguon.md`.
3. **Phiên chính giao agent có web mở link** (song song với 2). Content-editor chốt `[CẦN KIỂM]` từ kết quả mở link. Không giữ link chưa mở được.
4. **Phiên chính:** `validate`, rồi `tts` EN, VI, rồi `build --require-lang en,vi`, rồi `check-pack`. Đo thời lượng giọng đầu.
5. **Tester:** F1–F2 cho lô 2, cộng **rà lại lượt sửa lô 1** (12 câu đổi; mở hai nguồn LC2; đo lại trang VI #1/3 ô chim cánh cụt). Cắt clip VI cần nghe **sau** khi lượt sửa theo tester đã TTS, hoặc cắt lại những câu đã đổi.
6. **Phiên chính, một lượt chạy thử trên iPhone 16** (luật G):
   - mở một bài lô 2 (đề xuất #6 bài 3, trang 5 nhóm);
   - vuốt bắt đầu từ loa 72 và chip VI, khi khoá và khi đã mở;
   - vuốt từ bong bóng khi đã mở;
   - mở #4 bài 3 ô Rainforest in Vietnam;
   - chụp ít nhất một ảnh **lúc nút còn khoá** (thấy loa và dải "đang nghe").
7. **PM nghiệm thu lô 2.**

**Phụ thuộc:**
- SK-071 bước 1 chỉ sửa #1, nên không đụng lô 2.
- SK-071 bước 2 (56 bài, có #3, #5, #6) chưa mở, chờ Duy thử mẫu #1. Nếu bước 2 mở trong lúc lô 2 đang chạy thì hai phiên không sửa cùng file một lúc.
- Bảng hệ quả lô 2 không dựa vào khay Chơi.

**Bài học từ lô 1** (cộng với 8 bài học lô 0 ở "Nghiệm thu PM lô 0" mục 4)
1. **Hai link mỗi câu, từ hai tổ chức khác nhau, ít nhất một trang mở cho máy đọc.** Lô 1 nháp đầu có nhiều link đoán bị hỏng, và hai câu chỉ có một nguồn chặn máy (LC2). Câu không tìm được hai nguồn thì đổi câu.
2. **Số và chữ trong `fact` phải khớp khay Chơi và câu chính của cùng bài.** Lô 1 có câu cua "eight legs" (LC1) trong khi khay có nhóm "Eight legs" cho con nhện. Đọc khối `### tray` (tên nhóm, món đúng) trước khi viết. Không dùng con số hay chữ trùng tên một nhóm Chơi mà con vật đó không thuộc.
3. **Tránh khuôn lặp.**
   - Không dùng "look, but never touch" (Quyết định 22).
   - Không lặp một khuôn câu ở hai ô liền nhau.
   - Không dùng chữ là tên ô kế bên (lô 1: "both" cạnh ô "Eat both").
   - Câu đã có ý gần (lô 1: ếch kêu to) thì không thêm câu thứ ba cùng ý.
4. Không chép nguyên văn `examples` (lô 1: ô Milk). Ý cần thì viết lại kèm một chi tiết bất ngờ (Quyết định 21).
5. **Soát từng `fact` với câu ví dụ từ vựng của chính bài.** Lỗi này lặp lại ở cả hai lô (lô 0: vượn, lô 1: dây leo). Ghi bảng soát vào phần bàn giao.
6. **Không đưa chữ khoá của câu DOK 2 vào `fact`.** Lỗi này cũng lặp ở cả hai lô (lô 0: q4 Nam Cực, lô 1: "damp").
7. **Ước lượng thời lượng VI lô 1 thấp hơn thật 2,2 s** (ước 9,0 s, thật 11,2 s). Tính 0,35 s mỗi âm tiết. Trang ước lượng VI quá 10 s thì rút câu trước khi giao.
8. **Chữ VieNeu hay đọc sai:** "voọc", "vảy", "nhím biển", "tuần lộc". Tiếng ở đầu câu dễ bị nghe nhầm (lô 1: "gà con" thành "già con"). Đặt từ khó sau một chút ngữ cảnh; ghi vào danh sách nghe.
9. VI không thêm chi tiết EN không có (lô 1: "được tưới", "thanh tre").

**Brief cho content-editor (lô 2)**

> **SK-070 lô 2, Explorer #3 rồi #5 rồi #6, 16 bài, 66 nhóm.**
>
> **Đọc trước:**
> - `content/TEMPLATE.md` đoạn `fact` (luật 1–8, hai ngoại lệ luật 4);
> - 15 bài lô 1 làm mẫu (`goi-ten-va-nhom-dong-vat/`, `sinh-vat-song-o-dau/`);
> - `content/rules.json`; memory G1–G5;
> - ticket SK-070 mục B, "Bài học" ở "Nghiệm thu PM lô 0" mục 4 và "Nghiệm thu PM lô 1" mục 7, Quyết định 21–24.
>
> 1. **Lượt sửa đầu:**
>    - `noi-song-tren-trai-dat/02-nam-cuc.md:109`: sửa dòng `>` cũ (q4 đã đổi, không còn cần ý hải cẩu bơi dưới băng).
>    - Hình câu hỏi q4 cùng bài có `alt` "A bamboo fence in a garden". Đổi sang một hình trung tính đã có của bài, không lộ đáp án (ví dụ ảnh ô `explore_land`), và sửa `alt` khớp ảnh. Nếu schema cho bỏ hình câu hỏi khi mọi lựa chọn có hình thì bỏ.
>    - Clip VI Duy báo sai (nếu có).
> 2. **Soạn `fact`** cho mọi `#### group` của block `explore_groups` ở `chuoi-thuc-an/` (4 bài), `thoi-tiet-va-cac-mua/` (6), `co-the-cua-em/` (6). Mỗi câu kèm **2 link** từ hai tổ chức, ghi vào `docs/backlog/SK-070-lo2-nguon.md`. Chỉ chốt `[CẦN KIỂM]` sau khi có kết quả mở link.
>    - *Chuỗi thức ăn:* không cảnh săn mồi, không "ăn thịt" kiểu gây sợ. Nói con vật ăn gì, cây lấy nắng.
>    - *Thời tiết và các mùa:* không thiên tai, không biến đổi khí hậu. Ví dụ chung của thế giới (G5), không xoay quanh mùa ở Việt Nam.
>    - *Cơ thể của em:* không chữ "máu", không số lớn (không "206 bones"). Không so sánh cơ thể làm bé tự ti, không bộ phận riêng tư. Lời dặn an toàn ở *Nếm và sờ* nói bằng lý do.
> 3. **Đọc khối `### tray` của bài trước khi viết** (bài học 2). Không sửa khối `### tray`.
> 4. **Bảng hệ quả B4 cho 16 bài,** gồm mọi câu Khởi động (`recall_from.lesson`) của #4, #6–#10 trỏ sang `examples` của #3, #5, #6. Không dựa vào khay Chơi.
> 5. **Bàn giao** ở mục "Content-editor lô 2" của ticket:
>    - bảng `fact` (bài · ô · EN số từ · VI · chữ in · "từ ví dụ");
>    - bảng soát với câu ví dụ từ vựng, ý chính và `fact` thẻ thưởng;
>    - bảng hệ quả;
>    - ước lượng thời lượng (VI 0,35 s/âm tiết);
>    - danh sách chữ VI và EN nên nghe.
>
>    Không chạy lệnh (phiên chính chạy `validate`). Không commit.

**Brief cho tester (lô 2)**

> F1–F2 của SK-070 cho 16 bài lô 2, như tester lô 1:
> - mở mọi link và đọc nội dung trang;
> - soát gần trùng bằng máy rồi bằng mắt;
> - đối chiếu `fact` với khay Chơi cùng bài (bài học 2);
> - đo giọng đầu bằng `afinfo`;
> - đọc log Whisper.
>
> Thêm phần rà lại lượt sửa lô 1:
> - 12 câu ở "Sửa theo tester lô 1";
> - mở hai nguồn LC2 (PMC7152457, ASU Ask A Biologist);
> - đo lại trang VI #1/3 `explore_no_fly`.
>
> Cắt clip VI cần nghe từ gói **sau** lượt TTS cuối. Không chạy simulator. Ghi vào mục "Tester lô 2".

## Content-editor lô 2 (26/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, làm theo "Brief cho content-editor (lô 2)" và chín điểm "Bài học từ lô 1" (mục 7 trên). Chưa chạy `validate` (phiên này không chạy lệnh; số từ đếm tay theo `countWords`: tách theo khoảng trắng, "grown-up" là một từ). **Chưa mở link nào:** mọi dòng `[CẦN KIỂM]` của `fact` lô 2 ghi "Nguồn đề xuất (chưa mở)"; danh sách ở `docs/backlog/SK-070-lo2-nguon.md` cho agent có web. Không sửa khối `### tray`. Không commit.

**File đã sửa** (chỉ `content/`, cộng hai file ticket):
- `content/explorer/chuoi-thuc-an/01`…`04`, `_topic.md` (hai note misconception).
- `content/explorer/thoi-tiet-va-cac-mua/01`…`06`, `_topic.md` (ba note misconception, dòng câu chính ô Rainy season bài 4).
- `content/explorer/co-the-cua-em/01`…`06`, `_topic.md` (hai note misconception).
- `content/explorer/noi-song-tren-trai-dat/02-nam-cuc.md`, `_topic.md` (lượt sửa đầu).
- Dòng `>` ở bài chủ đề khác có Khởi động trỏ sang lô 2: `cay-quanh-em/05` (chanh chua), `cay-quanh-em/07` (sen nở mùa hè).
- `docs/backlog/SK-070-lo2-nguon.md` (mới).

Mỗi bài có một dòng `> SK-070 lô 2` ở đầu mục Học (ý nào chuyển, ý nào không, vì sao) và các dòng `>` dưới câu hỏi từng nói "ví dụ …" đã sửa.

### 1. Lượt sửa đầu (Quyết định 24)

| Mục | Đã làm | Clip mới |
| --- | --- | --- |
| `02-nam-cuc.md` dòng `>` cũ (~109) | Viết lại: ý "seals swim under the ice" ở `fact` ô Seal; câu q4 bản đầu cần ý này, từ 25/11 q4 hỏi thân hình hợp để bơi nên không còn cần. | không |
| Hình câu q4 bài Nam Cực | `image.brief` đổi sang "Dùng lại hình `explore_land`" (núi tuyết, không có con vật), `alt` chép chỗ gốc "Snowy mountains on icy land" · "Núi tuyết trên vùng đất phủ băng": không nói tên con nào, không có chữ "swim", "body". Schema cho bỏ hình câu hỏi (`image` optional) nhưng `validate` sẽ cảnh báo `image_missing`, nên chọn đổi hình. `explore_land` nay dùng ba chỗ trong bài (ô Học, từ `antarctic`, hình q4), vừa trần ba; app Explorer ẩn hình này nên không tính luật "một ảnh một lần trong lượt quiz". Sửa dòng `>` đầu Quiz, ghi chú hoạ sĩ bài 2, hai dòng bảng ở `_topic.md`. Hình câu q1, q3 vẫn là hàng rào tre như cả chủ đề (brief chỉ giao q4). | không (chỉ `alt`; nếu VoiceOver đọc `alt` từ gói thì cần build lại) |
| Clip VI Duy báo sai | Chưa có báo. | |

### 2. Sáu mươi sáu câu `fact`

Số từ đếm như câu chính. "Chữ in" = câu chính cộng `fact` (tối đa mười lăm). Cột "Mang ý" ghi khi `fact` mang ý của `examples` (ngoại lệ một luật 4) hay ý chính (ngoại lệ hai), lý do ở dòng `>` dưới ô. Một con số, không quá mười: chỉ "two seasons", "five petals", "two lungs", "Two ears". Lời dặn an toàn nói bằng lý do, không khuôn "look, but never touch".

*Chuỗi thức ăn*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý |
| --- | --- | --- | --- | --- |
| 1 · Need food | Baby sparrows eat caterpillars to grow. (6) | Chim sẻ non ăn sâu để lớn lên. | 12 | ý chính 1 ("grow", ví dụ 1); #3/2 q4 |
| 1 · Graze | A buffalo has no top front teeth. (7) | Con trâu không có răng cửa ở hàm trên. | 15 | |
| 1 · Hunt | Its round face helps it hear tiny sounds. (8) | Khuôn mặt tròn giúp cú nghe được những tiếng rất nhỏ. | 15 | |
| 1 · Fed by people | Silkworms need people to bring them leaves. (7) | Con tằm cần người mang lá tới cho ăn. | 13 | |
| 2 · Food from plants | Many caterpillars eat their own eggshell first. (7) | Nhiều chú sâu ăn vỏ trứng của mình trước tiên. | 12 | |
| 2 · Food from animals | Egrets wade in fields to eat frogs. (7) | Con cò lội ruộng tìm ếch để ăn. | 11 | ví dụ 2 (#3/4 q2) |
| 2 · Arrow | The arrow always points to the eater. (7) | Mũi tên luôn chỉ tới con vật ăn nó. | 13 | ví dụ 1, 2; ý chính 3 (q6) |
| 2 · Food chain | Grasshoppers jump far with their long back legs. (8) | Châu chấu nhảy thật xa nhờ đôi chân sau dài. | 15 | |
| 3 · Start | Rice needs lots of sun to grow. (7) | Cây lúa cần thật nhiều nắng để lớn. | 14 | |
| 3 · Middle | Mice can squeeze through tiny holes. (6) | Những chú chuột lách được qua lỗ rất nhỏ. | 14 | |
| 3 · End | An owl sees well in the dark. (7) | Con cú nhìn rõ trong bóng tối. | 12 | |
| 3 · The whole chain | Rice even helps feed the owl! (6) | Cây lúa còn giúp nuôi cả con cú đấy! | 13 | ví dụ 3, chữ khác (q6 áp sang chuỗi khác) |
| 4 · Same start | In the sea, chains start with tiny plants. (8) | Dưới biển, chuỗi thức ăn bắt đầu từ cây tí hon. | 14 | |
| 4 · Food for many | Sparrows come in big groups to eat rice. (8) | Chim sẻ kéo đến thành đàn đông để ăn lúa. | 14 | ví dụ 2 (q3) |
| 4 · Eats many foods | A frog blinks to help it swallow food. (8) | Con ếch chớp mắt để giúp nuốt thức ăn xuống. | 15 | |
| 4 · Compare | Mice are part of lots of food chains. (8) | Loài chuột có mặt trong rất nhiều chuỗi thức ăn. | 15 | ý chính 2 (ngoại lệ hai) |

*Thời tiết và các mùa*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý |
| --- | --- | --- | --- | --- |
| 1 · Sunny | Looking at the Sun can hurt your eyes. (8) | Nhìn vào Mặt Trời có thể làm hại mắt em. | 15 | ví dụ 1 (lời dặn an toàn bắt buộc) |
| 1 · Cloudy | Clouds are made of tiny water drops. (7) | Đám mây được tạo nên từ những giọt nước nhỏ xíu. | 15 | |
| 1 · Rainy | After rain, the ground has a special smell. (8) | Sau cơn mưa, mặt đất có một mùi rất riêng. | 14 | |
| 1 · Cold | A coat keeps your own warmth inside. (7) | Áo khoác giữ hơi ấm của chính em ở bên trong. | 15 | |
| 2 · Four seasons | When we have summer, Australia has winter. (7) | Mình đang mùa hè thì nước Úc đang mùa đông. | 15 | |
| 2 · Spring | Bees come back to the blossoms in spring. (8) | Mùa xuân, ong lại bay về với những bông hoa. | 15 | |
| 2 · New leaves | Buds keep baby leaves safe in winter. (7) | Chồi cây giữ cho lá non an toàn suốt mùa đông. | 14 | |
| 2 · Summer | Cicadas sing loudly as lotus flowers open. (7) | Tiếng ve kêu râm ran khi hoa sen nở. | 13 | ví dụ 2, 3 (q2; *Cây quanh em* 7 w1) |
| 3 · Autumn | Some leaves turn yellow when their green fades. (8) | Có những chiếc lá ngả vàng khi màu xanh nhạt dần. | 15 | ví dụ 1 (q2) |
| 3 · Winter | Fog is a cloud that touches the ground. (8) | Sương mù là mây sà xuống sát mặt đất. | 15 | |
| 3 · Red leaves | Cold, sunny days help leaves turn bright red. (8) | Ngày lạnh có nắng giúp lá chuyển đỏ rực. | 15 | |
| 3 · Short days | Hens lay fewer eggs on short days. (7) | Khi ngày ngắn, gà mái đẻ ít trứng hơn. | 15 | |
| 4 · Rainy season | Many warm places have just two seasons. (7) | Nhiều nơi ấm áp chỉ có hai mùa. | 15 | ý chính 1 bằng ví dụ thế giới; câu chính đổi (mục 3) |
| 4 · Dark clouds | Dark clouds look dark because they are thick. (8) | Mây đen trông tối vì đám mây rất dày. | 15 | |
| 4 · Dry season | Some frogs sleep underground until rain comes. (7) | Có loài ếch ngủ dưới đất cho tới khi mưa về. | 15 | |
| 4 · Rice fields | Unlike most plants, rice can grow in water. (8) | Không như phần lớn các loài cây, lúa mọc được trong nước. | 14 | |
| 5 · Twelve months | The shortest month is February. (5) | Tháng ngắn nhất trong năm là tháng Hai. | 11 | |
| 5 · Tet | Most of these flowers have five petals. (7) | Phần lớn những bông hoa này có năm cánh. | 15 | |
| 5 · Summer holiday | Sand is tiny bits of rocks and shells. (8) | Hạt cát là những mảnh đá và vỏ sò nhỏ xíu. | 14 | |
| 5 · Back to school | Many birds fly somewhere warm after summer. (7) | Hè qua, nhiều loài chim bay tới nơi ấm áp. | 14 | |
| 6 · North | Some winters are colder than a freezer! (7) | Có nơi mùa đông còn lạnh hơn cả ngăn đá tủ lạnh! | 12 | |
| 6 · South | Snails like to come out on rainy days. (8) | Những chú ốc sên thích bò ra ngoài vào ngày mưa. | 15 | |
| 6 · Clothes | White clothes stay cooler in the sun. (7) | Quần áo trắng mặc dưới nắng mát hơn. | 15 | |
| 6 · Again and again | Each spring, swallows return to old nests. (7) | Mỗi mùa xuân, chim én lại bay về tổ cũ. | 13 | |

*Cơ thể của em*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý |
| --- | --- | --- | --- | --- |
| 1 · Needs | Frogs can drink water through their skin. (7) | Loài ếch uống nước được qua lớp da của mình. | 13 | |
| 1 · Groups | Only birds have feathers today. (5) | Ngày nay, chỉ loài chim có lông vũ. | 12 | |
| 1 · Mammals | Buffaloes have hair, but only a little. (7) | Con trâu có lông, nhưng chỉ lưa thưa thôi. | 13 | |
| 1 · People | Bats and whales are mammals, like you! (7) | Con dơi và cá voi cũng là động vật có vú, giống em! | 13 | |
| 2 · Hands | Your thumb can touch your other fingertips. (7) | Ngón tay cái chạm được vào đầu các ngón tay khác. | 12 | |
| 2 · Elbows and knees | Your knees can only bend one way. (7) | Đầu gối chỉ gập được một chiều. | 13 | |
| 2 · Legs and feet | Your longest bone is in your leg. (7) | Khúc xương dài nhất của em nằm ở chân. | 15 | |
| 2 · Working together | Even standing still uses lots of parts. (7) | Cả lúc đứng yên, em cũng dùng nhiều bộ phận. | 15 | |
| 3 · Inside you | Tummy rumbles are air moving inside you. (7) | Tiếng bụng sôi là do hơi chuyển động bên trong. | 13 | ví dụ 2 (gợi ý q6) |
| 3 · Heart | A mouse's heart beats much faster than yours. (8) | Tim của chú chuột đập nhanh hơn tim em rất nhiều. | 15 | |
| 3 · Lungs | Your two lungs are not the same size. (8) | Hai lá phổi của em không to bằng nhau. | 13 | |
| 3 · Stomach | It stretches in your tummy as you eat. (8) | Dạ dày căng ra trong bụng em khi em ăn. | 15 | ví dụ 2 (q2) |
| 3 · Brain | Your brain floats safely inside your hard skull. (8) | Bộ não nằm nổi an toàn trong hộp sọ cứng. | 13 | ví dụ 2 (gợi ý #6/4 w1) |
| 4 · See | Your eyes need light to see anything. (7) | Mắt em cần có ánh sáng mới nhìn thấy được. | 12 | |
| 4 · Hear | Your ears help you keep your balance. (7) | Đôi tai giúp em giữ thăng bằng. | 12 | |
| 4 · Smell | Smells travel through the air to your nose. (8) | Mùi hương bay trong không khí tới mũi em. | 13 | |
| 4 · Taste | Ask a grown-up, because some things are unsafe. (8) | Em hãy hỏi người lớn, vì có những thứ không an toàn. | 13 | ví dụ 3 (lời dặn an toàn bắt buộc) |
| 4 · Touch | Your skin sweats to cool you down. (7) | Làn da em đổ mồ hôi để giúp em mát hơn. | 13 | |
| 5 · See | Bees can see colours that people cannot. (7) | Loài ong thấy được những màu mà người không thấy. | 14 | |
| 5 · Smell | Dogs know their family by smell. (6) | Chú chó nhận ra người nhà nhờ mùi. | 13 | |
| 5 · Hear | Two ears tell you where sounds come from. (8) | Hai cái tai giúp em biết tiếng động từ đâu tới. | 15 | |
| 5 · Keep safe | Move away from danger, then tell a grown-up. (8) | Em tránh xa chỗ nguy hiểm, rồi báo cho người lớn. | 13 | ý chính 3 (ngoại lệ hai; lời dặn an toàn) |
| 6 · Tastes | Tiny bumps help your tongue taste. (6) | Những nốt nhỏ xíu giúp lưỡi em nếm được vị. | 14 | |
| 6 · Touch | Jackfruit is the biggest fruit on trees. (7) | Quả mít là loại quả to nhất mọc trên cây. | 15 | |
| 6 · Many senses | You see, smell, taste and feel it. (7) | Em nhìn, ngửi, nếm và sờ được quả xoài. | 13 | bốn ví dụ bắt buộc (q6) |
| 6 · Ask first | Some things look tasty but are not food. (8) | Có thứ trông ngon nhưng không phải đồ ăn. | 14 | lý do của lời dặn (khớp hai món bẫy Chơi) |

**Lệch Quyết định 21** (`fact` mang ý cần mà không có chi tiết bất ngờ): #3/2 Arrow (quy ước mũi tên), #5/2 Summer (hai dấu hiệu mùa cho q2 và *Cây quanh em* 7 w1), #6/6 Many senses (bốn ví dụ bắt buộc). Đã thử câu có chi tiết bất ngờ nhưng mất ý cần hoặc quá tám từ.

### 3. Một câu chính đổi, một gợi ý đổi

| Bài · chỗ | Cũ (EN · VI) | Mới (EN · VI) | Lý do |
| --- | --- | --- | --- |
| #5/4 ô `explore_rainy_season`, câu chính | Heavy rain falls, then it stops. · Mưa to trút xuống, rồi tạnh. | In the south, heavy rain falls, then stops. (8) · Ở miền Nam, mưa to trút xuống rồi tạnh. | Ý "miền Nam" (ý chính một, câu q6 `four_seasons_everywhere`, gợi ý q6) trước chỉ ở ví dụ bắt buộc một. `fact` phải là ví dụ thế giới (G5) nên đưa "miền Nam" vào câu chính. Ghép ý chính tính lại theo `KeyPointPictures.match`: kết quả không đổi. Không câu Khởi động nào ở chủ đề khác trích câu cũ (grep). |
| #5/4 q6 `hint.en` | Think of Ho Chi Minh City. | Think of the south. (4) | Thành phố Hồ Chí Minh không còn được đọc ở Học; gợi ý trỏ vào câu chính mới. `hint.vi` giữ ("Em nghĩ tới miền Nam, như Thành phố Hồ Chí Minh nhé."). |

### 4. Bảng soát gần trùng

Soát từng `fact` với câu ví dụ từ vựng, ý chính và `fact` thẻ thưởng **của chính bài** (bài học lô 1 mục 5), rồi với `fact` lô 0–1 và các bài cùng chủ đề. Không câu nào trùng chữ. Các cặp gần ý, giữ có lý do:

| Bài · ô | `fact` | Câu gần | Kết |
| --- | --- | --- | --- |
| #3/2 Arrow | The arrow always points to the eater. | Từ `arrow`: "The arrow goes from grass to grasshopper." | Giữ: câu ví dụ nói một chuỗi, `fact` nói quy tắc (q6 cần). Khác chữ. |
| #3/4 Same start | In the sea, chains start with tiny plants. | Câu chính "Both chains start with a plant."; từ `same`: "Both chains start with rice." | Giữ: cùng khuôn "start with" có chủ ý (một quy tắc ở nơi khác). Tester xem có nghe lặp không. |
| #3/1 Hunt, #3/3 End | Its round face helps it hear tiny sounds. · An owl sees well in the dark. | Thẻ cú (#3/1): "An owl turns its head to look back."; từ `hunt`: "An owl hunts mice at night." | Khác ý (tai, mắt, đầu). Ba câu về cú trong chủ đề, mỗi câu một giác quan. |
| #3/3 Middle | Mice can squeeze through tiny holes. | Thẻ chuột: răng cửa mọc suốt đời; từ `mouse`: "A mouse eats rice in the field." | Khác ý. |
| #5/2 Spring | Bees come back to the blossoms in spring. | Từ `spring`: "In spring, the days get warmer." | Đã tránh chữ "days get warmer" (bản nháp đầu dùng, đổi). |
| #5/2 Summer | Cicadas sing loudly as lotus flowers open. | Từ `cicada`: "A cicada sings on a tree."; từ `flower`: "A pink lotus flower grows in the pond." | Khác ý (mùa). |
| #5/4 Dark clouds | Dark clouds look dark because they are thick. | Từ `dark_cloud`: "Dark clouds often bring rain." | Khác ý (vì sao tối / mang mưa). |
| #5/1 Cold | A coat keeps your own warmth inside. | #5/3 từ `coat`: "My coat keeps me warm." | Khác bài, khác ý ("của chính em"). |
| #5/1 Cloudy, #5/3 Winter, #5/4 Dark clouds | ba câu về mây | | Ba ý khác nhau (mây là giọt nước; sương mù là mây sát đất; mây đen vì dày), ở ba bài. |
| #5/4 Dry season, #5/6 South | Some frogs sleep underground until rain comes. · Snails like to come out on rainy days. | | Hai con vật khác nhau, hai bài cách nhau. Không thêm ý "ếch kêu" (bài học lô 1 mục 3). |
| #5/5 Back to school, #5/6 Again | birds fly somewhere warm · swallows return to old nests | | Hai nửa của một vòng (đi, về), có chủ ý. |
| #6/3 Lungs | Your two lungs are not the same size. | Từ `lungs`: "Your lungs are inside your chest." | Bản nháp đầu "Your lungs fill most of your chest." gần trùng, đã đổi. |
| #6/3 Stomach | It stretches in your tummy as you eat. | Từ `stomach`: "My stomach is full after lunch." | Gần ý (no, căng); khác chữ, giữ. |
| #6/3 Heart | A mouse's heart beats much faster than yours. | Từ `heart`: "Your heart beats all day and night."; thẻ: "Make a fist. Your heart is that big." | Khác ý. |
| #6/4 Touch | Your skin sweats to cool you down. | Từ `skin`: "Your skin feels the soft wind."; thẻ da #6/6 "from head to toe" | Khác ý. Không dùng "da lớn nhất" (tester 17/11 N5). |
| #6/4 Taste, #6/6 Ask first | Ask a grown-up, because some things are unsafe. · Some things look tasty but are not food. | Câu chính #6/6 "Ask a grown-up before you taste." | Lặp lời dặn có chủ ý (hai bài), lý do khác nhau. |
| #6/4 Hear, #6/2 Working together | Your ears help you keep your balance. · Even standing still uses lots of parts. | | Cùng nguồn thăng bằng (NIDCD), khác ý. |
| #6/2 Hands | Your thumb can touch your other fingertips. | Thẻ ngón tay: dấu vân tay; từ `finger`: cầm bút chì | Khác ý. |
| #6/1 Mammals | Buffaloes have hair, but only a little. | Thẻ tóc: "Your hair grows a little every day." | Cùng chữ "a little", khác ý. |
| #6/5 See | Bees can see colours that people cannot. | #6/4 See: "Your eyes need light to see anything." | Khác bài, khác ý. Không dùng khuôn "X can … things people cannot" ở ô Smell (đã đổi sang "Dogs know their family by smell."). |

Với lô 0–1: không câu nào trùng; "Egrets wade in fields to eat frogs." gần "Egrets can walk in water and fly." (#2/2) và "Crocodiles and egrets like to eat fish." (#1/6) nhưng khác ý (ếch).

### 5. Bảng hệ quả B4 (lô 2)

Ý bé cần mà trước chỉ ở `examples`, và chỗ mới. Không dựa vào khay Chơi. Ý chỉ ở giải thích, phản hồi (bé nghe sau khi chọn) không ghi.

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| #3/1 | Need food (1) | thức ăn giúp lớn lên | ý chính 1 | `fact` (chim sẻ non ăn sâu để lớn) |
| #3/1 | Hunt (2) | cò tự bắt cá | q4 (DOK 2); #3/2 w1 | Không chuyển: bé suy từ `fact` #1/6 "Crocodiles and egrets like to eat fish." và #2/2; #3/2 w1 loại được thỏ (ăn thực vật, #1/6) |
| #3/1 | Hunt (3) | dùng mắt, tai, mũi | (ý sườn, không câu nào) | Không chuyển; `fact` nói tai cú |
| #3/1 | Fed by people (1) | gà ăn thóc người rải | q5 (DOK 2) | Ảnh ô thấy bàn tay rải thóc cho gà |
| #3/2 | Food from animals (2) | cò ăn ếch | #3/4 q2 (DOK 1) | `fact` |
| #3/2 | Food from animals (3) | chim sẻ ăn sâu | q4 (DOK 2) | `fact` #3/1 Need food (bài trước); `fact` không nói thứ tự |
| #3/2 | Arrow (1, 2) | mũi tên từ thức ăn tới con ăn | q6 `arrow_means_eats` (DOK 2); ý chính 3 | `fact` ("points to the eater"), không chép chữ "starts at the food" của q6 |
| #3/2 | Food chain (3) | lúa, chuột, cú | q5 (DOK 2) | Không chuyển: bé biết cú săn chuột (câu chính #3/1 Hunt); câu thành suy luận thật |
| #3/2 | Food from plants (2) | chuột ăn lúa | q5 (câu hỏi tự nói) | Không cần |
| #3/3 | The whole chain (3) | cú cũng cần lúa | q6 `end_animal_matters_most` (DOK 2) | `fact` chữ khác, chuỗi khác; q6 vẫn là áp dụng |
| #3/3 | End (3) | trong chuỗi này không con nào ăn cú | phản hồi q4 | Không cần (sau khi chọn) |
| #3/3 | Middle (3) | châu chấu hay ở giữa | #3/4 q5 (DOK 2) | Không chuyển: bé biết châu chấu ăn cây (#3/2), cây đứng đầu |
| #3/4 | Food for many (2) | chim sẻ ăn lúa | q3 (DOK 1) | `fact` |
| #3/4 | Compare (3) | chuột là thức ăn của cả cú lẫn mèo; ý chính 2 | q4 (DOK 2); ý chính 2 | `fact` ("Mice are part of lots of food chains."), không gọi tên mèo |
| #3/4 | Eats many foods (4) | mỗi chuỗi chỉ cho thấy một món | q6 `chain_shows_all_food` (DOK 2) | Không chuyển: câu chính "many kinds of insects" đủ bác câu q6; giải thích dạy lại |
| #5/1 | Sunny (1) | đừng nhìn thẳng Mặt Trời | An toàn bắt buộc | `fact`, nói bằng lý do |
| #5/1 | Sunny (2) | đội nón khi nắng | #5/2 q4 (DOK 2) | Không chuyển: câu ví dụ từ `sunny` "It is sunny, so I wear a hat."; hiểu biết đời thường |
| #5/1 | Sunny (3) | quần áo ướt mau khô | q4 (DOK 2) | Không chuyển: câu thành suy luận thật (nắng nóng / mưa làm ướt) |
| #5/1 | Cloudy (1) | Mặt Trời vẫn ở đó | q6 `sun_gone_when_cloudy` (DOK 2) | Không chuyển: câu chính "hide … for a while" và ảnh tia nắng sau mây; `fact` không dùng chữ q6 |
| #5/1 | Rainy (1) | mặc áo mưa khi mưa | q1 (DOK 1); #5/4 q1 | Không chuyển: tên "raincoat" · "áo mưa" có chữ "mưa"; câu ví dụ từ `raincoat` |
| #5/1 | Cold (1, 2) | khăn len; gió lạnh | q5 (DOK 2); #5/4 w1 gợi ý | Không chuyển: khăn len ấm là hiểu biết đời thường; `fact` không nói khăn để q5 không thành nhớ lại |
| #5/2 | Summer (2, 3) | ve kêu mùa hè; sen nở mùa hè | q2 (DOK 1); q1 lựa chọn sen; q6 phản hồi; *Cây quanh em* 7 w1 | `fact` ("Cicadas sing loudly as lotus flowers open.") |
| #5/2 | Summer (1) | trời tối muộn (ý chính 3) | #5/6 w2 (DOK 1) | Không chuyển: ý chính ba (Tổng kết), câu ví dụ từ `summer` "Summer days are long and hot.", câu chính #5/3 Short days. Câu hỏi trong bài không cần |
| #5/2 | Spring (1) | trời ấm dần (ý chính 2) | không câu nào | Câu ví dụ từ `spring` |
| #5/2 | Four seasons (3) | hết đông là xuân | #5/3 q4 (DOK 2) | Không chuyển: thứ tự mùa ở câu chính |
| #5/3 | Autumn (1) | có cây lá chuyển vàng | q2 (DOK 1); ý chính 1 | `fact` |
| #5/3 | Winter (1) | Hà Nội lạnh, không tuyết | q6 `winter_means_snow` (DOK 2) | **Cố ý không chuyển** (bài học lô 1 mục 6): ảnh phố không tuyết là bằng chứng, câu chính nói lạnh và sương mù, gợi ý trỏ mặt đường, giải thích dạy lại. PM xem (mục 8) |
| #5/3 | Winter (2) | mặc áo khoác mùa đông | q5 (DOK 2) | Câu chính #5/1 Cold, ý chính 2 |
| #5/3 | Short days (1) | đèn đường bật sớm | gợi ý q3 | Ảnh ô thấy đèn đường đã bật |
| #5/4 | Rainy season (1) | ở miền Nam, như TP HCM (ý chính 1) | q6 `four_seasons_everywhere` (DOK 2), gợi ý q6 | **Câu chính đổi** ("In the south, …"); `fact` nói hai mùa bằng ví dụ thế giới; `hint.en` q6 đổi (mục 3) |
| #5/4 | Rainy season (2) | mang áo mưa | q1 (DOK 1) | Không chuyển (tên đồ vật) |
| #5/4 | Rainy season (3) | vũng nước sau mưa | q4 (DOK 2) | Câu ví dụ từ `puddle`; câu là suy luận trước, sau |
| #5/4 | Dark clouds (3) | sắp mưa | q4 (DOK 2) | Câu chính, câu ví dụ từ `dark_cloud` |
| #5/4 | Dry season (1) | tưới cây mùa khô | gợi ý q3; q5 (DOK 2); #5/5 w1 | Không chuyển: q5 thành suy luận thật; câu ví dụ từ `dry_season`; việc bé quen |
| #5/4 | Dry season (2) | đường khô | gợi ý q2 | Ảnh ô thấy đường khô |
| #5/5 | Twelve months (1–3) | vè mười hai tháng (bắt buộc) | không câu nào hỏi tên tháng; q6 nói "December" | Không chuyển (không vừa `fact`). q6 dựa vào vòng hạt, câu ví dụ từ `year`, gợi ý. **Câu hỏi PM** (mục 8) |
| #5/5 | Tet (2) | hoa mai ngày Tết ở miền Nam | q3 (DOK 1) | Ảnh ô Tet là cành mai; `fact` nói về bông hoa đó |
| #5/5 | Summer holiday (1) | đi biển | q1 (DOK 1) | Ảnh ô là bãi biển; câu ví dụ từ `holiday` |
| #5/5 | Summer holiday (2) | hoa phượng lúc nghỉ hè | q5 (DOK 2) | Không chuyển: suy từ câu chính #5/2 Summer và câu chính ô này |
| #5/6 | North (2), South (1) | thu mát, đông lạnh; ấm quanh năm | q3, q6 | q3: #5/3 ô Autumn; q6: hai câu chính và hình bốn mùa |
| #6/1 | People (1) | mình ăn uống mỗi ngày | q2 (DOK 1) | Câu chính ô Needs, People; việc bé tự biết |
| #6/1 | Mammals (1–3) | lông, tóc; bú sữa | q3 (DOK 1); q4, q5 (DOK 2) | q3: ảnh vuốt lông mèo, `fact` trâu có lông. Bú sữa: #1/2 (lô 1), gợi ý q4; `fact` cố ý không nói bú sữa |
| #6/2 | Hands (1) | cầm thìa | q1 (DOK 1) | Câu chính "hold things", gợi ý bữa trưa |
| #6/2 | Legs and feet (1, 2) | đứng trên bàn chân; ngón chân | q3 (DOK 1); q4 | Câu chính; từ `toe` |
| #6/3 | Stomach (2) | dạ dày trong bụng | q2 (DOK 1) | `fact` |
| #6/3 | Stomach (1) | thức ăn đi từ miệng xuống | q4 (DOK 2) | Không chuyển: suy luận thật |
| #6/3 | Lungs (1) | hai lá phổi trong lồng ngực | q5 (DOK 2) | Không chuyển: từ `lungs` "inside your chest", hình ô Inside you, nhóm Chơi; `fact` không nói tim, ngực |
| #6/3 | Inside you (2) | bụng sôi | gợi ý q6 | `fact` |
| #6/3 | Brain (2) | hộp sọ che não | #6/4 w1 gợi ý | `fact` |
| #6/3 | Heart (2) | đặt tay thấy tim đập | #6/6 w2 gợi ý | Không chuyển: việc bé tự làm |
| #6/4 | Taste (3) | chỉ nếm thứ người lớn đưa | An toàn bắt buộc | `fact`, nói bằng lý do |
| #6/4 | Touch (1–3) | da khắp cơ thể; bàn chân, má | q6 `touch_only_hands` (DOK 2); ý chính 3 | **Cố ý không chuyển** (bài học lô 1 mục 6): ảnh bàn chân trần, câu chính "with your skin", từ `skin`; gợi ý q6 trỏ ảnh |
| #6/4 | Smell (1), Hear (1) | hoa nhài; trống trường | q2, q3 (DOK 1) | Câu chính đủ |
| #6/5 | Keep safe (1–3) | khói báo người lớn; còi tránh đường; đèn đỏ dừng; ý chính 3 | q3 (DOK 1), q4, q5 (DOK 2) | `fact` mang việc phải làm (ý chính 3), không gọi tên dấu hiệu; q3 đèn đỏ là hiểu biết đời thường |
| #6/5 | Hear (3) | mưa trên mái | q1 (DOK 1) | Loại trừ (cầu vồng, xoài không có tiếng) |
| #6/6 | Many senses (1–4) | bốn giác quan cùng lúc (bắt buộc) | q6 `one_sense_at_a_time` (DOK 2) | `fact` gộp bốn ý; q6 áp sang bát phở |
| #6/6 | Tastes (1, 2) | chanh chua; muối mặn | q1, q2 (DOK 1); *Cây quanh em* 5 w1 | Từ `sour` "A lime tastes sour.", ảnh chanh; đường ngọt là hiểu biết đời thường |
| #6/6 | Touch (1) | mít có gai | q3 (DOK 1); *Cây quanh em* 1 w1 | Câu chính có "prickly", ảnh quả mít, từ `prickly` |
| #6/6 | Ask first (2) | bi, xà phòng không phải đồ ăn | Chơi (bẫy) | `fact` nói ý chung (trông ngon mà không phải đồ ăn) |

**Câu Khởi động của chủ đề khác trỏ sang #3, #5, #6** (grep `recall_from.lesson`, chín câu): bảy câu dựa vào câu chính, không đổi (*Bầu trời ngày và đêm* 1 w1, 2 w2, 3 w2; *Lớn lên* 6 w3; *Núi, sông và biển* 2 w2, 3 w2; *Cây quanh em* 1 w1). Hai câu dựa vào ví dụ:

| Câu | Trỏ tới | Ý | Xử lý |
| --- | --- | --- | --- |
| *Cây quanh em* 7 w1 ("Lotus flowers bloom in summer.") | #5/2 | sen nở mùa hè | `fact` ô Summer; thêm dòng `>` |
| *Cây quanh em* 5 w1 ("A lime tastes sweet.", Sai) | #6/6 | chanh chua | Từ `sour`, ảnh ô Tastes; thêm dòng `>` |

Không câu Khởi động nào cần viết lại.

### 6. Thời lượng giọng đầu (ước lượng, chưa có clip)

VI 0,35 giây mỗi âm tiết, EN 0,4 giây mỗi từ, cộng 0,4 giây mỗi đoạn (tên ô, từng câu của câu chính, `fact`). Trang dài nhất VI khoảng **9,6 giây**, không trang nào quá mười giây; EN dài nhất khoảng 8,4 giây. Bản nháp đầu có năm trang VI từ 9,95 tới 10,65 giây; đã rút câu VI.

| Bài | Bốn (năm) trang, VI giây | EN dài nhất |
| --- | --- | --- |
| #3/1 | Need 8,2 · Graze 6,8 · Hunt 9,3 · Fed 8,6 | 8,0 (Hunt) |
| #3/2 | Plants 7,9 · Animals 7,2 · Arrow 7,5 · Chain 8,6 | 8,0 (Chain) |
| #3/3 | Start 7,9 · Middle 8,6 · End 5,4 · Whole 8,9 | 7,6 |
| #3/4 | Same 9,3 · Many 9,3 · Many foods 7,9 · Compare 8,6 | 8,0 (Many) |
| #5/1 | Sunny 7,9 · Cloudy 8,9 · Rainy 7,9 · Cold 8,2 | 7,6 |
| #5/2 | Seasons 9,6 · Spring 8,2 · Buds 8,6 · Summer 7,5 | 8,0 (Seasons) |
| #5/3 | Autumn 8,6 · Winter 9,0 · Red 7,9 · Short 7,9 | 8,4 (Short) |
| #5/4 | Rainy 7,9 · Dark 7,2 · Dry 7,9 · Fields 8,6 | 8,0 (Rainy) |
| #5/5 | Months 7,5 · Tet 6,8 · Holiday 7,9 · School 7,9 | 8,0 (School) |
| #5/6 | North 7,9 · South 8,6 · Clothes 9,3 · Again 8,2 | 7,6 |
| #6/1 | Needs 8,9 · Groups 9,3 · Mammals 9,6 · People 9,6 | 7,6 |
| #6/2 | Hands 8,9 · Bend 9,6 · Legs 8,9 · Together 9,3 | 8,4 (Legs) |
| #6/3 | Inside 9,3 · Heart 8,6 · Lungs 6,1 · Stomach 8,9 · Brain 7,5 | 7,6 |
| #6/4 | See 6,5 · Hear 5,4 · Smell 6,1 · Taste 7,2 · Touch 7,5 | 6,4 |
| #6/5 | See 9,3 · Smell 8,9 · Hear 9,3 · Keep safe 9,3 | 7,6 |
| #6/6 | Tastes 8,9 · Touch 8,9 · Many senses 8,6 · Ask 7,9 | 7,6 |

Nếu số thật vẫn cao hơn ước lượng như lô 1 (cộng khoảng hai giây), các trang 9,3 tới 9,6 giây có thể chạm mười hai giây: phiên chính đo và báo, content-editor rút câu VI ở lượt sửa theo tester.

### 7. Chữ nên nghe

**Clip cần sinh:** 66 `fact` × EN, VI = 132 clip; câu chính #5/4 Rainy season (EN, VI) = 2; `hint.en` #5/4 q6 = 1. Tổng 135. Hình câu q4 Nam Cực chỉ đổi `alt` (không clip).

**VI** (VieNeu):
- Tiếng ở đầu câu: đã thêm chữ dẫn trước danh từ một tiếng ("Con trâu", "Con tằm", "Con cò", "Con cú", "Con ếch", "Con dơi", "Những chú chuột", "Loài chuột", "Loài ếch", "Loài ong", "Chú chó", "Đám mây", "Tiếng ve", "Tiếng bụng sôi", "Hạt cát", "Quả mít", "Đôi tai", "Làn da", "Mùi hương", "Ngón tay cái", "Quần áo trắng"; bài học lô 1 mục 8). Vẫn nên nghe đầu câu: "Chim sẻ non" (#3/1), "Châu chấu" (#3/2), "Tim của chú chuột" (#6/3), "Sương mù" (#5/3), "Mây đen" (#5/4).
- Chữ dễ đọc sai: "tằm", "lách", "răng cửa", "hàm trên", "vỏ trứng", "tí hon", "chớp mắt", "nước Úc", "chồi cây", "râm ran", "sà xuống", "đỏ rực", "gà mái", "lưa thưa", "dơi", "cá voi", "ngón tay cái", "gập", "khúc xương", "bụng sôi", "lá phổi", "căng ra", "nằm nổi", "hộp sọ", "thăng bằng", "mồ hôi", "nốt nhỏ xíu", "ốc sên", "chim én", "tổ cũ", "ngăn đá", "vỏ sò", "tháng Hai", "năm cánh".
- Câu có dấu chấm than: #3/3 Whole, #5/6 North, #6/1 People (giọng có nhấn không).

**EN** (Kokoro): "caterpillars", "eggshell", "egrets wade", "squeeze", "phytoplankton" (không dùng; câu nói "tiny plants"), "Australia", "blossoms", "cicadas", "lotus", "fades", "fog", "underground", "February", "petals", "swallows", "freezer", "snails", "thumb", "fingertips", "skull", "tummy rumbles", "mouse's", "jackfruit", "grown-up", "unsafe".

### 8. Còn chưa chắc · câu hỏi cho PM

1. **Nguồn:** chưa mở link nào, nhiều link đoán. Câu dễ yếu (ưu tiên mở): tằm (#3/1 Fed), ếch chớp mắt (#3/4), mùi đất sau mưa (#5/1 Rainy), áo giữ hơi ấm (#5/1 Cold), chồi cây (#5/2 Buds), ong mùa xuân (#5/2 Spring), tim chuột (#6/3), chó nhận mùi (#6/5 Smell), hai tai (#6/5 Hear), tháng Hai (#5/5), hoa mai năm cánh (#5/5). Bốn câu có câu thay sẵn trong bài (tằm, ếch, mùi mưa, áo khoác).
2. **Chuyên môn xem:** "A buffalo has no top front teeth." (cách nói cho trâu nước); "Cold, sunny days help leaves turn bright red." (nguồn là cây ôn đới, áp cho lá bàng); "Buds keep baby leaves safe in winter." (cây ôn đới); "A frog blinks to help it swallow food." ("blinks" là cách nói gần đúng); "Tummy rumbles are air moving inside you." (cả hơi lẫn dịch); "Your brain floats safely inside your hard skull."; "In the sea, chains start with tiny plants." (thực vật phù du "giống cây").
3. **Hai misconception cố ý không đưa vào `fact`** (`winter_means_snow` #5/3, `touch_only_hands` #6/4): theo bài học lô 1 mục 6, để câu q6 (DOK 2) không thành nhớ lại; Học vẫn có bằng chứng ở ảnh (phố không tuyết, bàn chân trần) và câu chính. Khác cách làm lô 0 (Bắc Cực, Nam Cực đưa ý sửa vào `fact`). PM chọn: giữ như đã soạn (content-editor đề xuất), hoặc thêm ý sửa vào `fact` (ví dụ #5/3 "Many places have cold winters with no snow."; #6/4 "Even your cheeks can feel the wind.") và chấp nhận câu q6 dễ hơn.
4. **Bài vè mười hai tháng (#5/5 ô Twelve months)** không còn được đọc. Phương án: (a) giữ `fact` "The shortest month is February." (đã soạn); (b) bỏ `fact` ô này để app đọc vè như cũ (trang VI khoảng mười bốn giây, quá mười hai). Content-editor đề xuất (a): câu q6 không dựa vào vè.
5. **Câu chính #5/4 đổi** và gợi ý q6 đổi (mục 3): ngoài phạm vi "chỉ thêm `fact`" nhưng cần cho B4 vì ví dụ duy nhất nói nơi của bài không còn được đọc. Cần sinh lại ba clip.
6. **Lệch Quyết định 21** ở ba câu (mục 2).
7. Ảnh nhiều ô không thấy vật `fact` nói (luật 7, mỗi ô có dòng `>`): bé nghe điều không thấy. Tester xem có ô nào gây rối (ví dụ ô Clothes #5/6 "White clothes": nếu áo trong hình không trắng).
8. `validate`: chưa chạy. Phiên chính chạy cho #3, #5, #6 và #4 (bài Nam Cực).

### Chốt nguồn 26/11

Ba agent có web đã mở mọi link (kết quả ở scratchpad phiên chính: `sk070-lo2-nguon-1.md`, `-2.md`, `-3.md`). Content-editor đã chốt **66 dòng `[CẦN KIỂM]`**:
- mỗi dòng ghi "Nguồn (đã mở 26/11)", tên trang, link đã mở, câu trích nguyên văn;
- link hỏng hay chặn máy đã thay bằng link agent mở được;
- không còn dòng "chưa mở", "link đoán".

`docs/backlog/SK-070-lo2-nguon.md` viết lại thành bảng chốt (kết quả, link đã mở, danh sách link hỏng).

**Kết quả:**
- 49 khớp, không đổi câu.
- 13 câu đổi.
- 2 giữ câu, ghi "đỡ một phần": 5/5 Tet, 6/5 Keep safe.
- 2 giữ câu có lưu ý: 3/3 Start (nguồn hơi yếu, tester mở lại), 6/4 Taste (lời khuyên an toàn).

Bảng "Sáu mươi sáu câu `fact`" (mục 2) giữ làm lịch sử; mười ba dòng dưới thay các dòng tương ứng.

**Câu đổi** (đếm từ như câu chính; VI cùng nội dung EN; mỗi câu đã soát lại: EN tối đa tám từ, chữ in tối đa mười lăm, khay Chơi, chữ khoá câu DOK 2, câu ví dụ từ vựng, VI dưới mười giây)

| id | Cũ (EN · VI) | Mới (EN · VI) | Chữ in | VI ước (giây) | Lý do |
| --- | --- | --- | --- | --- | --- |
| 3/1 `explore_need` | Baby sparrows eat caterpillars to grow. · Chim sẻ non ăn sâu để lớn lên. | Baby sparrows eat insects to grow. (6) · Chim sẻ non ăn côn trùng để lớn lên. | 12 | 8,6 | Hai nguồn (Woodland Trust, GWCT) nói côn trùng và nhện, không nói sâu bướm. Câu q4 bài hai (lá cải, sâu, chim sẻ) vẫn xếp được, đã sửa dòng `>`. |
| 3/1 `explore_hunt` | Its round face helps it hear tiny sounds. · Khuôn mặt tròn giúp cú nghe được những tiếng rất nhỏ. | Its face helps it hear tiny sounds. (7) · Khuôn mặt giúp cú nghe được những tiếng rất nhỏ. | 14 | 9,0 | Nguồn tả mặt cú lợn "heart shaped", không tròn. |
| 3/1 `explore_fed` | Silkworms need people to bring them leaves. · Con tằm cần người mang lá tới cho ăn. | Silkworms need people to look after them. (7) · Con tằm cần con người chăm sóc. | 13 | 7,9 | Nguồn (Saint Louis Zoo, NIH PMC) nói tằm sống hoàn toàn nhờ người; "mang lá" là suy ra. |
| 3/4 `explore_many_foods` | A frog blinks to help it swallow food. · Con ếch chớp mắt để giúp nuốt thức ăn xuống. | A frog uses its eyes to help swallow. (8) · Con ếch dùng mắt để giúp nuốt thức ăn. | 15 | 7,5 | Nguồn (Museum of Science Boston, SICB) nói ếch rụt mắt, không phải chớp mắt. |
| 5/2 `explore_summer` | Cicadas sing loudly as lotus flowers open. · Tiếng ve kêu râm ran khi hoa sen nở. | Lotus flowers open in summer, too. (6) · Hoa sen cũng nở vào mùa hè. | 12 | 6,8 | Câu cũ ghép hai ý, mỗi ý một nguồn. Câu mới có hai nguồn (NC State, RHS). **Mất ý tiếng ve** của câu q2 (xem câu hỏi 1 dưới). |
| 5/3 `explore_red_leaves` | Cold, sunny days help leaves turn bright red. · Ngày lạnh có nắng giúp lá chuyển đỏ rực. | Cool, sunny days help leaves turn bright red. (8) · Ngày mát có nắng giúp lá chuyển đỏ rực. | 15 | 7,9 | Nguồn nói mát, đêm không đóng băng. Vẫn ghi đỡ một phần cho cây bàng. |
| 5/4 `explore_fields` | Unlike most plants, rice can grow in water. · Không như phần lớn các loài cây, lúa mọc được trong nước. | Unlike most crops, rice can grow in water. (8) · Không như phần lớn cây trồng, lúa mọc được trong nước. | 14 | 8,2 | Nguồn (UC Riverside) so với cây lương thực chính. |
| 5/6 `explore_south` | Snails like to come out on rainy days. · Những chú ốc sên thích bò ra ngoài vào ngày mưa. | Snails like damp, wet places. (5) · Những chú ốc sên thích nơi ẩm ướt. | 12 | 7,5 | Một nguồn chỉ nói ốc ưa ẩm; câu mới có hai nguồn (MDC, Science Focus). |
| 5/6 `explore_clothes` | White clothes stay cooler in the sun. · Quần áo trắng mặc dưới nắng mát hơn. | Light-coloured clothes reflect more sunlight. (5) · Quần áo sáng màu hắt nắng nhiều hơn. | 13 | 9,3 | Sát chữ NWS ("light-colored clothing to reflect heat and sunlight"). Câu đề xuất của agent ("Light colors reflect more sunlight than dark ones.") làm chữ in mười sáu, nên dùng bản năm từ. |
| 5/6 `explore_again` | Each spring, swallows return to old nests. · Mỗi mùa xuân, chim én lại bay về tổ cũ. | Many swallows come back to old nests. (7) · Nhiều chú chim én bay về tổ cũ. | 13 | 7,5 | Nguồn nói "often", "may"; câu cũ quá tuyệt đối. |
| 6/2 `explore_together` | Even standing still uses lots of parts. · Cả lúc đứng yên, em cũng dùng nhiều bộ phận. | Keeping your balance uses many body parts. (7) · Muốn giữ thăng bằng, em cần nhiều bộ phận. | 15 | 8,9 | Không nguồn nào nói "đứng yên"; câu mới có hai nguồn (NIDCD, Cleveland Clinic). Gần ý `fact` #6/4 Hear (tai giữ thăng bằng): khác bài, ý bổ sung nhau. |
| 6/3 `explore_inside` | Tummy rumbles are air moving inside you. · Tiếng bụng sôi là do hơi chuyển động bên trong. | Tummy rumbles are food and air moving. (7) · Tiếng bụng sôi là do thức ăn và hơi chuyển động. | 13 | 9,6 | Nguồn (KidsHealth) nói thức ăn, nước và hơi. Không nói ruột. |
| 6/5 `explore_bread` | Dogs know their family by smell. · Chú chó nhận ra người nhà nhờ mùi. | Dogs know familiar people by their smell. (7) · Chú chó nhận ra người quen nhờ mùi. | 14 | 8,9 | Nguồn nói "familiar humans". |

Trang VI dài nhất vẫn khoảng 9,6 giây (#6/1 Mammals, People; #5/2 Seasons; #6/2 Bend; #6/3 Inside). Không trang nào quá mười giây.

**Câu giữ, có lý do:**
- **5/5 `explore_tet`** ("Most of these flowers have five petals."): chỉ Flora of China là tổ chức, nguồn hai là Wikipedia (dẫn Tạp chí Khoa học ĐH Cần Thơ 2015). Không có trang tổ chức thứ hai mở được, và không có câu thay có nguồn trong ba file kết quả. Giữ, ghi "đỡ một phần". Câu hỏi 2 dưới.
- **3/3 `explore_start`** ("Rice needs lots of sun to grow."):
  - nguồn: FAO AGRIS (bức xạ mặt trời giới hạn năng suất lúa), NatGeo (cây dùng ánh nắng), phụ một trang FAO khác;
  - agent xếp "đỡ đủ, hơi yếu". Giữ câu; tester mở lại.
- **Ba câu an toàn** (6/4 Taste, 6/5 Keep safe, 6/6 Ask first): giữ, lý do:
  - 6/4 Taste là lời dặn an toàn bắt buộc của bài ("chỉ nếm thứ người lớn đưa cho"). Câu chính ô đó ("You taste with your tongue.") không có lời dặn, nên `fact` không lặp. Hai nguồn đỡ đủ (KidsHealth, Minnesota Poison Control).
  - 6/5 Keep safe mang ý chính ba của bài ("Stay away and tell a grown-up."), nếu bỏ thì bé không nghe ý chính này trước Tổng kết. Đỡ một phần, vì nguồn chỉ nói khói, lửa.
  - 6/6 Ask first không lặp lời dặn của câu chính. Câu là một sự thật (đồ trông như đồ ăn), làm lý do cho lời dặn, đỡ đủ (Poison Control, Oregon Poison Center).
  - G1 ("không làm bài an toàn") nói về cả bài; *Nhìn, ngửi và nghe* đã là bài có ô an toàn từ SK-049. Câu hỏi 3 dưới.

**Clip cần sinh thêm:** 13 câu đổi × EN, VI = 26 clip, thay 26 clip `fact` cũ. Lô 2 chưa đóng gói nên tổng clip `fact` vẫn là 132; cộng 3 clip của mục 3 (câu chính và gợi ý #5/4).

**Chữ VI nên nghe** (cập nhật mục 7):
- Thêm: "côn trùng" (#3/1), "chăm sóc" (#3/1), "dùng mắt" (#3/4), "ngày mát" (#5/3), "cây trồng" (#5/4), "ẩm ướt" (#5/6), "sáng màu", "hắt nắng" (#5/6), "chim én" (#5/6), "thăng bằng" (#6/2, #6/4), "người quen" (#6/5).
- Bỏ khỏi danh sách (chữ không còn trong `fact`): "chớp mắt", "râm ran". "lách" (#3/3) vẫn nghe.

**EN nên nghe** (thêm): "insects", "look after", "light-coloured", "reflect", "damp", "crops", "familiar".

**Câu hỏi cho PM** (thêm vào mục 8):
1. **Câu q2 #5/2** ("Cicadas sing loudly in summer.", DOK 1) nay không còn câu nào ở Học nói tiếng ve. Bé dựa vào hiểu biết đời thường, gợi ý "Think of the sounds of hot days." và món con ve ở kệ Chơi. Phương án:
   - (a) giữ như vậy (content-editor đề xuất, vì tiếng ve mùa hè là cảnh quen của bé);
   - (b) tìm thêm nguồn thứ hai cho ý ve kêu mùa hè rồi trả `fact` cũ;
   - (c) đổi câu q2 sang ý hoa sen. Cần thêm clip.
2. **5/5 `explore_tet`** chỉ có một tổ chức (Flora of China) đỡ ý "năm cánh". Phương án:
   - (a) nhận Flora of China là đủ, vì là bộ thực vật chí chuẩn; Wikipedia chỉ là nguồn phụ;
   - (b) người duyệt chuyên môn mở bài Tạp chí ĐH Cần Thơ 2015 làm nguồn hai;
   - (c) bỏ `fact` ô Tet. App sẽ đọc lại ví dụ, trang dài hơn.
   Content-editor đề xuất (a) hoặc (b).
3. **Ba câu an toàn** ở #6 (lý do giữ ở trên). PM xác nhận giữ, hay muốn đổi 6/4 Taste và 6/5 Keep safe sang một sự thật về cơ thể. Nếu đổi 6/5, ý chính ba không còn ở Học.

## Phiên chính: đóng gói và chạy thử lô 2 (26/11)

- **Mở link:** ba agent có web mở link của 66 câu (#3: 14 đỡ đủ, 2 một phần; #5: 20 đủ, 4 một phần; #6: 24 đủ, 2 một phần). Kết quả có trích nguyên văn ở scratchpad `sk070-lo2-nguon-1.md`, `-2.md`, `-3.md`. Content-editor chốt nguồn ("Chốt nguồn 26/11"): 13 câu đổi.
- `validate content`: 0 lỗi, 152 cảnh báo cũ. TTS lại `chuoi-thuc-an`, `thoi-tiet-va-cac-mua`, `co-the-cua-em`, `noi-song-tren-trai-dat`: exit 0. Whisper còn nghe lệch 4 câu: "tằm" → "tầm", "ong" → "ông", "gập … chiều" → "gặp … triều", "trông" → "trong" (tester đã cắt vào thư mục nghe). Build gói exit 0, `check-pack` OK. Gói có **158 `fact`** (32 lô 0, 60 lô 1, 66 lô 2). Bản Release build OK (chưa cài máy thật).
- **Chạy thử một lần trên iPhone 16** (bản Debug, gói mới; ảnh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l2-shots/`; xong thì tắt simulator):
  - #6 bài 3 *Bộ phận bên trong cơ thể*, Cả hai. Trang 1/6 *Bên trong em*: mẩu "Did you know?" hiện "Tummy rumbles are food and air moving." (câu đã đổi khi chốt nguồn). **Ảnh chụp lúc nút còn khoá**: thấy loa, nút → mờ và dải "đang nghe" đang chạy (`01-co-the-3-p1-locked-listening.png`). Các trang Trái tim, Phổi, Dạ dày, Bộ não hiện `fact` đúng chữ.
  - Trang 2/6, khi nút còn khoá: **vuốt trái bắt đầu từ chip VI → app đứng yên ở 2/6** (`02-p2-vi-chip-swipe-held.png`). Sau khi nghe xong, nút → mở; **vuốt bắt đầu từ loa 72 → sang trang 3/6** (`03-…`).
  - Trang 4/6, khi đã mở: **vuốt từ bong bóng → sang 5/6**. Ngay sau đó, ở trang 5/6 vừa mở và còn khoá, vuốt từ chip VI → **đứng yên ở 5/6** (`04-…`). Hai cú vuốt gửi liền nhau, không có độ trễ công cụ ở giữa.
  - #4 bài 3 *Rừng mưa nhiệt đới*: trang 1/5 *Rừng mưa ở Việt Nam* hiện `fact` "Gibbons here sing loudly in the morning." Vuốt từ loa 72 **ngay khi trang vừa mở và còn khoá → đứng yên ở 1/5**, dải "đang nghe" đang chạy (`05-rainforest-vn-speaker-swipe-held-locked.png`).
  - Các lượt vuốt từ loa ở trang 1 và 3 của #6 bài 3 cách lúc mở trang vài giây vì độ trễ công cụ, nên không tính là bằng chứng khoá. Bằng chứng khoá là 02, 04, 05.
  - Chưa kiểm: VoiceOver, Giảm chuyển động, iPad, chế độ chỉ Tiếng Việt cho lô 2.
  - Ghi nhận ngoài phạm vi: câu chính ô Trái tim là "Your heart pumps blood around your body." Câu này có sẵn từ trước SK-070. Luật không chữ "máu" chỉ áp cho `fact`; PM xem có cần nhắc ở lần rà #6 sau.

## Tester lô 2 (26/11)

Phạm vi: F1, F2 cho **66 `fact`** của #3 *Chuỗi thức ăn* (16), #5 *Thời tiết và các mùa* (24), #6 *Cơ thể của em* (26), cộng **rà lại lượt sửa lô 1** (12 câu, hai nguồn LC2, đo lại trang VI #1/3). **Không chạy simulator, không `xcodebuild`** (phiên chính đang dùng iPhone 16). Không sửa `content/`, không commit. Mọi số dưới đây là tôi chạy lại, không chép.

Lệnh đã chạy:
- `npx tsx src/cli.ts validate ../../content` → 163 file (21 topic, 142 bài), **0 lỗi**, 152 cảnh báo (toàn `md_needs_check`, do 66 dòng `[CẦN KIỂM]` còn chờ người duyệt chuyên môn).
- Script riêng đọc 16 file markdown: đếm từ như `countWords`, kiểm vị trí `fact` và dòng `[CẦN KIỂM]`, đếm số, đối chiếu với khối `### tray`, Quiz, Khởi động, `_topic.md`.
- Script riêng đọc gói `content/.build/pack`: đối chiếu chữ gói với markdown, kiểm hash audio có file thật, `afinfo` đo giọng đầu **198 clip** (66 trang × tên ô, câu chính, `fact`) cho cả EN và VI.
- `curl -sL --compressed -A Mozilla/5.0` **133 link** (136 chỗ dẫn) của 66 dòng `[CẦN KIỂM]`, rồi **đọc nội dung từng trang** (HTML lọc thẻ, PDF qua `pdftotext`) và tìm **257 chuỗi trích nguyên văn**.
- Soát gần trùng bằng máy (Jaccard trên từ, chuẩn hoá cả dấu tiếng Việt) giữa **158 `fact` của cả gói**, và giữa mỗi `fact` lô 2 với **3.925 câu khác của chính bài** (câu chính, ví dụ, ý chính, `fact` thẻ thưởng, câu ví dụ từ vựng); rồi soát lại bằng mắt.
- Đọc log Whisper `pipeline/tts-l2.log`, khớp từng dòng ⚑ với 66 câu `fact` VI; cắt clip VI cần nghe.
- Đọc code app để biết chữ nào thật sự được đọc: `LessonSpeech.swift:122–145, 303–313`, `ExplorerLearnStep.swift:278, 384`, `LessonRecap.swift:52`, `RecapStep.swift:366–378`.

### Đạt

**Chữ (66 `fact`)**
- 66/66 `#### group` của 16 bài có `fact.en` / `fact.vi` đặt **ngay sau `sentence.vi`**, và **đúng một dòng `> [CẦN KIỂM]` ngay dưới `fact.vi`**. Không ô nào lệch vị trí.
- Số từ EN: 66/66 ≤ 8 (dài nhất đúng 8, 22 câu). **Chữ in mỗi trang (câu chính + `fact`) 10–15 từ, không trang nào vượt 15** (luật 8). Ngắn nhất `#5/5 explore_months` (10).
- Con số: đúng 5 câu có số (`two seasons`, `five petals`, `one way`, `two lungs`, `Two ears`), mỗi câu một số, đều ≤ 10 (luật 2).
- EN và VI cùng nội dung ở 66/66 (luật 1); không thấy chỗ VI thêm hay bớt ý (khác lô 1). Chỗ VI nêu tên con vật mà EN dùng "Its"/"It" (`#3/1 explore_hunt`, `#6/3 explore_food`, `#6/6 explore_mango`) là cố ý, không thêm ý.
- Không câu nào có máu, cảnh săn mồi chi tiết, cái chết, thiên tai, biến đổi khí hậu; không câu nào so sánh cơ thể làm bé tự ti; `#6` không có chữ "máu" trong `fact` và không có số lớn.
- `validate`: 0 lỗi, không có `fact_words_en`, `fact_same_as_sentence`, `fact_same_as_reward`, `fact_not_explorer`.

**Nguồn**
- 133 link: **129 trả 200**, 4 chặn máy 403 (CDC seal-up, Harvard Arboretum, fws.gov hai trang). **Mỗi ô có ít nhất một link mở được**, và tôi đọc trang mở được đó thấy **đúng ý của câu**: chuột "squeeze under gaps ¼ inch" (UC IPM), chồi "hidden inside the buds… tough weatherproof bud scales" (Brooklyn Botanic Garden), chim di cư "fly south to the more hospitable climate" (Stanford), chim én "often return to the same nesting sites year after year" (Rutgers). Bốn trang chặn máy chỉ là nguồn thứ hai → **đúng luật 3**.
- **257 chuỗi trích**: mọi chuỗi gán cho một trang mở được đều **tìm thấy nguyên văn**. 31 chuỗi không khớp đều là tên trang (18), chuỗi lồng dấu nháy do tôi tách (5), chuỗi nằm trên bốn trang chặn máy (6), và câu Oak "We need light to see things." (link không ở trong dòng; tôi mở riêng, 200, **có câu**).
- Các câu khoa học đáng ngờ nhất đều có câu đỡ đúng chữ: ADW Bovidae ("their upper incisors are absent" · "dental pad"), MSU P2779 ("The front of the upper jaw is a hard dental pad without teeth"), Saint Louis Zoo + PMC2770533 (tằm "completely dependent on humans"), Museum of Science + SICB (ếch rụt mắt khi nuốt), UH "thefloatingbrain.pdf" ("your brain is actually floating inside of your skull"), Merck ("heart rate 450 to 600 beats per minute") + AHA, OpenStax ("the left lung occupies a smaller volume than the right"), UW–Madison ("Cool, sunny weather will result in the brightest foliage colors"), Flora of China ("Petals 5(or 7)"), ScienceDaily/NatGeo (chó nhận mùi người quen), NWS ("light-colored clothing to reflect heat and sunlight").
- **3/3 `explore_start` (tester mở lại theo yêu cầu):** AGRIS 200, có câu "Solar radiation is one of the environmental factors that limit the formation of yield components in rice"; NatGeo Photosynthesis 200, có câu về cây dùng nắng; phụ FAO y5682e 200. Hai trang cùng chiều, **đủ đỡ nhưng gián tiếp** (một bản ghi tóm tắt nghiên cứu, một trang nói cây nói chung) — xem Góp ý 9.

**Gói đã build (`content/.build/pack`)**
- **158/158 `fact`** trong gói (32 lô 0 + 60 lô 1 + **66 lô 2**). Chữ `fact` lô 2 trong gói **khớp 66/66 với markdown** (gói đúng bản chốt nguồn 26/11, kể cả 13 câu đổi).
- **396/396 clip** của 66 trang (tên ô, câu chính, `fact`; EN và VI) có file thật trong `assets/`, **0 thiếu**.
- Thời lượng giọng đầu (`afinfo`): **66/66 trang ≤ 9,2 s**, cách trần 12 s rất xa. Dài nhất VI **9,15 s** (`#6/2 explore_bend`: 1,98 + 4,64 + 2,53), rồi 9,14 (`#6/1 explore_humans`), 9,07 (`#6/1 explore_mammals`). Dài nhất EN **8,22 s** (`#5/4 explore_dry_season`). **Ước lượng của content-editor (max VI 9,6 s) lần này sát thật** (hơn thật 0,45 s), khác lô 1 (thấp hơn thật 2,2 s) — công thức 0,35 s/âm tiết dùng được.

**Khay Chơi, Quiz, Khởi động**
- Đọc khối `### tray` của cả 16 bài: **không `fact` nào đẩy bé xếp sai** (bài học lô 1 mục 2). Không câu nào dùng con số hay chữ trùng tên một nhóm Chơi mà vật đó không thuộc. Hai câu còn **đỡ** phần Chơi: `#6/1 explore_mammals` ("Buffaloes have hair") khớp trâu ở nhóm "Farm animal"; `#6/6 explore_ask` ("Some things look tasty but are not food.") khớp hai món bẫy (bi, xà phòng).
- Chín câu Khởi động của chủ đề khác trỏ sang #3, #5, #6 (`recall_from.lesson`): tôi đọc cả chín. Bảy câu dựa vào câu chính, vẫn đúng. Hai câu dựa vào ví dụ: *Cây quanh em* 7 w1 (sen nở mùa hè) nay có `fact` ô Summer đỡ đúng; *Cây quanh em* 5 w1 (chanh chua) dựa vào ảnh ô Tastes và kệ Chơi (nhóm "Sour" có quả chanh) — **không** dựa vào câu ví dụ từ `sour` như bảng ghi (xem Nên sửa 1).
- Hai misconception cố ý không đưa vào `fact` (`winter_means_snow`, `touch_only_hands`): tôi đọc q6 và ảnh của hai ô, cách làm nhất quán với bài học lô 1 mục 6. `#5/4` thì ngược lại (xem Nên sửa 6).

**Giọng VI (máy tự kiểm)**
- Lượt TTS lô 2 sinh **đúng 66 clip `fact` VI mới** (16 + 25 + 26, trong đó #5 có thêm clip câu chính mới), nên **cả 66 câu đều đã qua Whisper hai lượt**. Chỉ **4 clip bị đánh dấu** (6%; lô 1 là 6/60), đúng bốn câu phiên chính báo. Không clip `fact` nào bị "cụt cuối" hay "ngắt quá 0,8 s".

**Rà lại lượt sửa lô 1**
- **12/12 câu đổi đã vào gói đúng chữ**: cua "A crab's claws are not for walking." · "Cua không dùng càng để bò."; Milk "Only a few mammals lay eggs."; Meat-eaters bỏ "both"; sứa "Keep away from jellyfish on the sand."; dây leo "…to grab something."; giun "Worms breathe through their skin." (hết chữ "damp"); rết "A centipede can bite, so never touch it."; bốn câu VI rút gọn; gợi ý q6 `#2/4` nay "Remember what the pond gives tadpoles." · "…cái ao cho nòng nọc những gì nhé." (`04-noi-song-cua-con-vat.md:542–543`).
- **Hai nguồn LC2 mở được hôm nay:** PMC7152457 → 200, có đúng câu "Unlike dogs and cats, rabbits lack footpads… their feet are covered with thick coarse fur"; ASU Ask A Biologist → 200, có cả ba câu được trích ("By attaching their tube feet to rocks…", "pull themselves along the rocky bottom", "One thing you can see with both the urchin and the starfish are their tube feet"). Thêm: rabbit.org nay 301 → `…/health/treating-sore-hocks/` 200, có câu "a thick pad of wool". **LC2 đóng.**
- **Đo lại trang VI `#1/3 explore_no_fly`: 9,77 s** (2,03 + 4,60 + 3,14), giảm 1,4 s so với 11,2 s ở lô 1. Trang VI dài nhất của lô 1 bây giờ là `#2/2 explore_slow_plants` **9,82 s**. Không trang nào của lô 0–2 quá 10 s.

### Lỗi chặn

**LC1 · Câu q2 của #5 bài 2 (DOK 1) không còn bằng chứng nào trong bài.**
`content/explorer/thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he.md:191–194` (ô Summer) và `:378` (q2)
- Bước tái hiện: mở #5 bài 2 → Học bốn trang → Chơi → Quiz câu 2 "Cicadas sing loudly in summer." · "Mùa hè, ve kêu râm ran." (true_false, DOK 1, một lần thử).
- Mong đợi: ý "ve kêu mùa hè" bé đã nghe ở Học (luật 6; `_topic.md:466` ghi thẳng "bài 2 q2 cần 'cicadas sing loudly' (ví dụ ô Summer)"; luật chung của chủ đề: "câu hỏi chỉ dùng chữ đã dạy trong bài").
- Thực tế: `fact` ô Summer đổi ngày 26/11 sang hoa sen, nên ý ve mất; `examples.2` ("cicadas sing loudly") không còn được đọc; từ `cicada` có trong `vocab` nhưng **không nằm trong `term_keys`** của bài (`term_keys: season, spring, summer`), nên trang Từ mới không hiện và không đọc nó; kệ Chơi chỉ nói món "Cicada" · "Con ve" thuộc nhóm "Animal" và lời "dấu hiệu của mùa xuân và mùa hè" — không nói ve kêu, không nói riêng mùa hè. Sau khi rà cả bài, **không chỗ nào bé nghe hay thấy ý của câu q2**.
- Content-editor đã nêu ở "Chốt nguồn 26/11", câu hỏi PM 1; tôi nâng thành lỗi chặn vì đây là câu DOK 1 và là ràng buộc ghi sẵn ở `_topic.md`.
- Ghi thêm cho ba phương án: tôi thử tìm nguồn thứ hai cho ý "ve kêu mùa hè" bằng máy — MDC "Annual cicadas" mở được ("dog day cicadas because they are present as adults during the so-called dog days of summer"), nhưng UMN Extension 403, NPS 404, PSU Extension 404. Nghĩa là phương án (b) còn phải tìm thêm; (c) đổi q2 sang hoa sen là chắc tay nhất nhưng tốn hai clip (và hoa sen đang là lựa chọn sai của q1).

### Nên sửa

1. **Bảng hệ quả B4 dựa vào "câu ví dụ từ vựng", nhưng app không bao giờ đọc hay in `vocab.example`.** Trang Từ mới chỉ hiện các từ trong `word_list.term_keys` và khi chạm **chỉ đọc `term`**, không đọc câu ví dụ (`ExplorerLearnStep.swift:278, 384` — `session.utterance("word.\(term.key)", term.term)`; `LessonSpeech.swift:139` chỉ thêm `…?.term`; Tổng kết cũng vậy, `RecapStep.swift:369`). Ngoài ra mỗi bài còn 1–3 từ `tier: extra` **không có trong `term_keys`** nên bé không gặp cả từ lẫn câu: `#3/2 caterpillar, grasshopper` · `#5/1 cloudy, raincoat` · `#5/2 flower, cicada` · `#5/4 puddle, dark_cloud` · `#5/5 holiday, festival` · `#6/2 toe, finger` · `#6/6 sour, bitter, prickly`… Các dòng bảng viết "Câu ví dụ từ `sunny`/`raincoat`/`puddle`/`holiday`/`toe`/`sour`/`prickly`/`dry_season`/`spring`/`summer`" vì vậy **không phải bằng chứng**. Tôi rà lại từng dòng: may là mỗi dòng còn ảnh ô, câu chính hoặc kệ Chơi đỡ (q1 #5/1 có món "Raincoat → Rainy"; q1 #6/6 có "Lime → Sour"; q3 #6/6 có "prickly" ở câu chính), nên không có hậu quả thứ hai — nhưng lý do ghi trong bảng sai và lô 3–4 sẽ chép lại. Đề nghị: sửa căn cứ của các dòng đó (ghi ảnh / kệ Chơi / câu chính), và nếu muốn giữ một từ làm bằng chứng thì đưa nó vào `term_keys`. Dòng `>` trong bài cũng cần sửa: `co-the-cua-em/06-nem-va-so.md` (q1, q3) và `cay-quanh-em/05-rau-qua-ta-an-la-phan-nao-cua-cay.md:84` ("bé dựa vào câu ví dụ từ `sour`").
2. **Sáu "ví dụ bắt buộc" của `_topic.md` nay không còn được đọc mà chưa ghi lại quyết định.** `thoi-tiet-va-cac-mua/_topic.md:142, 143, 154, 161, 178, 179, 181` đánh dấu "Ví dụ bắt buộc" (ràng buộc nội dung của chủ đề, không phải chỉ là gợi ý): ô Cloudy ("the Sun is still there"), ô Summer ("it gets dark late"), ô Winter ("Hanoi is cold, but has no snow"), ô Twelve months (vè ba câu), ô Tet (**hoa đào miền Bắc + hoa mai miền Nam**), ô Back to school ("in September"). Lô 2 chỉ xử lý ô Rainy season (đưa "In the south" vào câu chính) và nêu ô Twelve months cho PM. Nặng nhất là **ô Tet**: cặp ví dụ là chỗ duy nhất bài nhắc cả hai miền, nay im tiếng, mà dòng `>` ở q3 (`05-muoi-hai-thang.md:419`) vẫn ghi "bài chỉ nhắc hai miền ở ô Tet" → ghi chú sai và ý hai miền biến mất. Đề nghị: PM chốt từng ô (chuyển vào câu chính / chấp nhận bỏ), rồi sửa `_topic.md` và dòng `>`.
3. **`#5/5 explore_tet`: "these flowers" không có chỗ bám trong chữ bé nghe.** `05-muoi-hai-thang.md:149–150`. Trang đọc "Tet · Tet comes near the start of the year. · Most of these flowers have five petals." — câu chính không nhắc hoa nào, nên "these flowers" (VI: "những bông hoa này") chỉ bám vào tấm ảnh. Ở chế độ chỉ nghe, với VoiceOver (`alt` chỉ nói "Yellow blossoms on a branch"), và nếu ảnh chọn là giống mai nhiều cánh thì câu còn trái ảnh. Đề nghị nêu tên hoa: "Mai flowers usually have five petals." (6 từ) · "Hoa mai thường có năm cánh." — cũng trả lại một phần ý "hoa mai" đã mất ở mục 2.
4. **`#3/2 explore_arrow` chép gần nguyên văn `examples.2`** — `02-chuoi-thuc-an-la-gi.md:163`. `fact` "The arrow always points to the eater." với ví dụ hai "the arrow points to the eater" (máy đo Jaccard **0,86**, chỉ thêm chữ "always"), và gần ý chính ba "The arrow goes from food to eater." (0,62). Đúng loại lỗi "Nên sửa 2" của lô 1 (ô Milk) mà PM đã cho sửa; ngoại lệ một luật 4 cho phép mang **ý**, không phải chép chữ. Đề nghị viết lại, vẫn giữ ý cho q6 (ví dụ "Follow the arrow to find the eater." — cần đếm lại từ và soát chữ của q6).
5. **`#6/3 explore_breathe` có thể trái ảnh.** `03-bo-phan-ben-trong-co-the.md:166–172`: `fact` "Your two lungs are not the same size.", dòng `>` ghi "Hợp ảnh hai lá phổi tô màu", nhưng ảnh là **dùng lại** `explore_lungs` của *Hô hấp* bài 2 (`discoverer/ho-hap/02-duong-di-cua-khong-khi.md:175`), brief chỉ yêu cầu "hai lá phổi tô đỏ son dịu", không nói lá trái nhỏ hơn. Nếu hoạ sĩ vẽ hai lá cân nhau thì bé nhìn thấy điều ngược với câu vừa nghe (luật 7). Đề nghị: thêm yêu cầu vào brief ở bài *Hô hấp* (vùng `content/`, cần ghi vào ticket để người phụ trách sửa) hoặc đổi dòng `>` thành "ảnh không thể hiện được chênh lệch".
6. **`#5/4` q6 thành gần như nhớ lại, ngược với cách làm cố ý ở `#5/3` và `#6/4`.** `04-mua-mua-va-mua-kho.md:122` `fact` "Many warm places have just two seasons." đứng cùng bài với q6 (`:496–508`) "Every place has four seasons." (Sai, DOK 2), gợi ý "Think of the south.", giải thích "The south has rainy and dry seasons.". Câu `fact` bác thẳng mệnh đề của q6, chỉ khác chữ. Trong khi đó `winter_means_snow` và `touch_only_hands` **cố ý** không đưa ý sửa vào `fact` để giữ DOK 2. Đề nghị PM chốt một cách làm cho cả lô (nếu giữ DOK 2 thì đổi `fact` ô Rainy season sang một chi tiết khác của mùa mưa).
7. **`#6/4 explore_see`: câu trích đỡ đủ nhất lại không có link trong dòng.** `04-nam-giac-quan-cua-em.md:123`. Dòng ghi RMG (PDF, có "We see things when light enters our eyes.") + NEI (tự ghi "đỡ một phần"), rồi nói câu "We need light to see things." nằm ở "một bài học khoa học tiểu học Anh (link ở `docs/backlog/SK-070-lo2-nguon.md`)". Luật 3 đòi link ngay trong dòng `[CẦN KIỂM]`. Tôi đã mở trang Oak National Academy (200) và **có đúng câu đó** — đề nghị đưa link Oak vào dòng, thay chỗ NEI.
8. **Tên trang trong dòng `[CẦN KIỂM]` lệch tên thật ở khoảng mười chỗ** (nội dung trích thì đúng; người duyệt chuyên môn dùng tên để tìm lại): `#3/2 explore_arrow` và `#3/3 explore_whole` ghi "Food chains and food webs" — trang Science Learning Hub tên thật "Marine food webs"; `#5/2 explore_seasons` ghi "What Causes the Seasons?" — ASU tên thật "The Reason Earth Has Seasons"; `#5/5 explore_holiday` ghi "What is sand?" — NOAA tên thật "How does sand form?"; `#5/6 explore_clothes` ghi "Heat Safety Tips and Resources" — NWS tên thật "During a Heat Wave"; `#6/5 explore_bread` ghi "Dogs' brains and scents" — NatGeo tên thật "Dog Brains Link Pleasure With Owner's Scent"; `#6/5 explore_listen` ghi "Localize" — Exploratorium tên thật "Find that Sound Activity"; nhỏ hơn: "Jumping: leg work" (thật "How the legs work"), "Is a thumb a finger?" (thật "Is the thumb a finger and what is its function?"), "All About Heart Rate (Pulse)" (thật "All About Heart Rate"), "Nature curiosity: why birds have feathers" (thật "…Why do birds have feathers and not fur or scales?").

### Góp ý

1. **Bốn clip `fact` VI máy còn đánh dấu** (đã cắt để nghe, mục "Chưa kiểm"): `#3/1 explore_fed` "Con **tằm**…" nghe ra "con tầm"; `#5/2 explore_spring` "Mùa xuân, **ong** lại bay về…" nghe ra "ông"; `#5/4 explore_dark_clouds` "Mây đen **trông** tối…" nghe ra "trong"; `#6/2 explore_bend` "Đầu gối chỉ **gập** được một **chiều**." nghe ra "gặp… triều". Ba trong bốn là tiếng đứng ngay sau dấu phẩy hoặc một tiếng đơn — nếu nghe thấy sai thật thì thêm ngữ cảnh ("con tằm nhà", "đàn ong", "mây đen nhìn tối") như bài học lô 1 mục 8.
2. **`#5/6 explore_clothes` thêm một khái niệm mới và một chữ VI lạ với bé 5–7 tuổi.** "Light-coloured clothes reflect more sunlight." · "Quần áo sáng màu **hắt nắng** nhiều hơn." Luật 2 nói "không thêm khái niệm mới phải giải thích"; "reflect" / "hắt nắng" là khái niệm vật lý, và bản cũ ("mặc dưới nắng mát hơn") gần bé hơn. Nếu giữ thì cân nhắc VI "Quần áo sáng màu hắt lại nhiều nắng hơn." để câu dễ nghe.
3. **Vài từ EN của `fact` nằm ngoài Starters/Movers và ngoài từ vựng của chính bài** (luật 1: "từ quen"): `wade`, `fades`, `crops`, `reflect`, `light-coloured`, `fingertips`, `skull`, `rumbles`, `eggshell`, `petals`, `freezer`, `squeeze`, `familiar`, `blossoms`. Ở chế độ "English" bé nghe từ mới mà không có hình riêng. Không phải lỗi (máy không kiểm), nhưng nên có một lượt rà chữ EN cho cả ba lô.
4. **`#6/1` hai trang liền nhau nói con vật của trang kia**: ô Needs (ảnh **con trâu**) nói "Frogs can drink water through their skin."; ô Mammals (ảnh **con mèo**) nói "Buffaloes have hair, but only a little.". Cả hai đều có dòng `>` luật 7 nên không sai luật, nhưng nghe liền nhau thì dễ lẫn. Đổi chỗ hai câu là xong (ếch sang ô Mammals thì không hợp, nên có thể chỉ đổi ô Needs sang một ý về trâu uống nước).
5. **`#3/4 explore_same` lặp khuôn ngay trong một trang**: câu chính "Both chains start with a plant." rồi `fact` "In the sea, chains start with tiny plants." (Jaccard 0,36 với câu chính, 0,45 với ý chính). Content-editor đã hỏi "tester xem có nghe lặp không" — nghe trên giấy thì có lặp; chi tiết bất ngờ ("tiny") dễ trôi. Cân nhắc "At sea, the first food is too small to see." (cần nguồn mới) hoặc giữ, ưu tiên thấp.
6. **`#6/4 explore_taste` là lời dặn, không phải "Bé có biết?"**: "Ask a grown-up, because some things are unsafe." · "Em hãy hỏi người lớn, vì có những thứ không an toàn." Nhãn trên mẩu là "Did you know?" / "Bé có biết?" nên câu mệnh lệnh nghe lệch khung, và nó gần như lặp câu chính của `#6/6` ("Ask a grown-up before you taste."). Luật 5 cho phép (lời dặn bắt buộc của chủ đề, `_topic.md:768`), nên tôi để ở Góp ý; nếu PM muốn giữ lời dặn mà vẫn đúng khung thì nói bằng sự thật, ví dụ "Your tongue cannot tell what is safe." (`#6/6 explore_ask` đã làm đúng kiểu này). Hai câu `explore_warn`, `explore_ask` tôi thấy không trái G1 (G1 nói về **bài**, và bài *Nhìn, ngửi và nghe* có ô an toàn từ SK-049).
7. **`#3/2 explore_animal_food`**: bé nhìn ảnh **con ếch** (alt "A frog seen from the front") và nghe "Egrets wade in fields to eat frogs." · "Con cò lội ruộng tìm ếch để ăn." Đúng luật (có dòng `>`), đúng chuỗi thức ăn, nhưng là trang duy nhất của lô nói "ăn" chính con vật đang nhìn. Nếu thấy nặng thì đổi ảnh ô sang cảnh cò lội ruộng (ảnh đã có ở `#3/4`).
8. **`#5/6 explore_again` nên ghi "đỡ một phần"**: trang mở được (Rutgers) nói "return to the same **nesting sites**", còn chữ "old **nests**" chỉ có ở trang FWS đang chặn máy. Câu "Many swallows come back to old nests." vì thế mạnh hơn nguồn mở được một chút.
9. **`#3/3 explore_start` (nguồn hơi yếu, PM đã biết)**: hai trang mở được nhưng không trang nào nói thẳng "lúa cần **nhiều** nắng" cho người đọc phổ thông — một trang là bản ghi AGRIS của nghiên cứu, một trang nói quang hợp nói chung. Giữ được, nhưng nếu muốn chắc thì tìm trang FAO/IRRI dạng giải thích.
10. **Lô 1, VI thêm chi tiết EN không có** (sót lại sau lượt sửa): `#2/3 explore_dead` EN "Worms pull dry leaves **underground**." · VI "Giun đất kéo lá khô xuống **hang của mình**." Cùng loại với "được tưới", "thanh tre" đã sửa; rất nhỏ.
11. **README của thư mục nghe lô 1 còn chữ cũ**: `scratchpad/sk070-l1-nghe-vi/README.txt` vẫn ghi câu cũ cho `01` ("Ngay ngày đầu tiên, gà con…") và `02` ("…xuống dưới đất"), trong khi **file m4a đã là bản mới** (tôi so hash với gói: khớp bản "Những chú gà con mới nở một ngày…" và "…xuống hang của mình"). Chỉ cần sửa README trước khi Duy nghe.
12. `#5/5 explore_months`: mất vè mười hai tháng nhưng **không câu hỏi nào của chủ đề hỏi tên tháng** (tôi grep cả sáu bài), nên phương án (a) của content-editor không làm hỏng câu nào; đây là quyết định về nội dung bắt buộc (mục Nên sửa 2), không phải về Quiz.

### Chưa kiểm

- **Nghe clip VI**: phiên này không có loa. Tôi cắt **30 clip** vào `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l2-nghe-vi/` kèm `README.txt` (chữ, lý do, thời lượng): 01–04 bốn clip máy đánh dấu; 05–16 mười ba câu đổi 26/11 (chữ mới nhất); 17–29 tiếng đầu câu khó ("Châu chấu", "Tim của chú chuột", "Sương mù"), chữ khó ("răng cửa… hàm trên", "lách", "năm cánh", "tháng Hai", "ngăn đá", "lưa thưa", "nằm nổi… hộp sọ", "nốt nhỏ xíu") và ba câu có dấu chấm than; 30 là câu chính mới của `#5/4`.
- **Clip EN**: máy không tự kiểm EN. Danh sách content-editor đề nghị nghe ("insects", "wade", "eggshell", "light-coloured", "jackfruit", "grown-up", "February", "cicadas"…) chưa ai nghe.
- **Cân âm lượng (LUFS)** clip `fact` so với câu chính: chưa đo (như lô 0, lô 1).
- **Ảnh thật của 16 bài**: chưa có file ảnh, tôi chỉ đọc `image.brief` và `alt` để kiểm luật 7. Hai chỗ cần nhìn ảnh mới kết luận được: ảnh mai của `#5/5 explore_tet` (có đúng năm cánh không) và ảnh phổi của `#6/3 explore_breathe` (hai lá có khác cỡ không).
- **Mọi ca cần máy**: bố cục mẩu "Bé có biết?" với 16 bài mới, Dynamic Type, iPad, VoiceOver, Giảm chuyển động, luồng Học → Chơi → Quiz thật. Phiên này không bật simulator theo luật một máy (phiên chính đang dùng iPhone 16).
- **Bốn trang chặn máy** (CDC seal-up, Harvard Arboretum, fws.gov ×2): người duyệt chuyên môn mở bằng trình duyệt nếu muốn dùng làm nguồn chính; hiện chỉ là nguồn thứ hai nên không chặn.

### Sửa theo tester lô 2 (content-editor, 26/11)

Nháp do AI soạn, chưa duyệt. Chỉ sửa `content/` và hai file ticket. Không chạy lệnh, không commit. Không sửa khối `### tray`. Không đụng `sk070-l1-nghe-vi/README.txt` (góp ý 11, ngoài vùng).

**Link đã mở sau lượt sửa (agent web, 26/11):**
- `#5/4 explore_rainy_season`: **đỡ đủ**.
  - NASA GPM "Anatomy of a Raindrop", https://gpm.nasa.gov/science/anatomy-of-a-raindrop ("Small raindrops, less than 1 millimeter in size … retain a roughly rounded shape").
  - Met Office "Raindrops and radar", https://www.metoffice.gov.uk/research/weather/observations-research/raindrops-and-radar ("tiny raindrops – those smaller than a millimetre across – are almost perfect spheres.").
  - Không dùng: USGS (lỗi 405); trang GPM shape-of-a-raindrop (chỉ có video).
- `#6/3 explore_breathe`: "spongy" có hai nguồn, "soft" không có nguồn, nên **đổi câu lần hai**:
  - Câu mới: "Your lungs are spongy, like a kitchen sponge." · "Phổi của em xốp như miếng mút rửa bát."
  - Câu này thay cho câu "soft and spongy" ghi ở bảng mục 3.
  - Nguồn Cleveland Clinic "Lungs", https://my.clevelandclinic.org/health/body/8960-lungs ("made up of spongy, pinkish-gray tissue").
  - Nguồn NHLBI, https://www.nhlbi.nih.gov/health/lungs ("the pair of spongy, pinkish-gray organs in your chest").
  - Không dùng: KidsHealth (không có chữ "spongy"); Britannica (lỗi 403).
  - Soát luật:
    - EN bảy từ; câu chính cộng `fact` là mười hai chữ in.
    - VI chín âm tiết, ước khoảng bốn giây.
    - Câu không có chữ "chest" hay "heart" của câu q5 (DOK 2) và không nói màu, nên không trái hình.
    - "kitchen sponge" để bé không lẫn với con bọt biển ở lô 1.

#### 1. LC1 · `#5/2` q2

| Chỗ | Cũ | Mới |
| --- | --- | --- |
| `prompt` | Cicadas sing loudly in summer. · Mùa hè, ve kêu râm ran. | In summer, lotus flowers open in ponds. (7) · Mùa hè, hoa sen nở trong ao. |
| hình câu hỏi | `tray_cicada` (con ve) | ao làng `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1`, `alt` "A pond in a village" · "Cái ao ở làng quê" (không có hoa sen, không làm bằng chứng) |
| `hint` | Think of the sounds of hot days. · Em nghĩ tới âm thanh của những ngày nắng nóng nhé. | Think of big pink flowers on hot days. (8) · Em nghĩ tới những bông hoa to màu hồng trong ngày nóng nhé. |
| `explanation_correct` | Yes! You can hear them in the trees. · … | Yes! Lotus and flame trees bloom in summer. · Đúng rồi! Hoa sen và hoa phượng đều nở vào mùa hè. |
| `explanation_wrong` | This is true. Cicadas sing in summer. · … | This is true. Lotus flowers bloom in summer. · Câu này đúng. Hoa sen nở vào mùa hè. |
| `feedback_false` | Cicadas buzz in the trees on hot days. · … | On hot summer days, lotus flowers open. · Những ngày hè nóng, hoa sen nở. |

- Giữ `true_false`, đáp án Đúng, DOK 1, `id` cũ.
- Bằng chứng ở Học: `fact` ô Summer "Lotus flowers open in summer, too.".
- Luật ảnh:
  - Không dùng ảnh hoa sen `tray_lotus`, vì ảnh đó là lựa chọn câu q1 (một ảnh một lần trong lượt Quiz).
  - Ảnh ao làng nay dùng hai chỗ trong bài: lựa chọn câu w2 (Khởi động) và hình q2.
- Câu khác chữ câu w1 của *Cây quanh em* bài 7 (cùng ý, vì câu đó ôn bài này).
- Đã sửa ở `_topic.md`: dòng "Chữ cần dạy", Khung Quiz q2, bảng q6/q2, bảng số chỗ dùng `tray_cicada` và ảnh ao.
- Thay cho phương án (b) tìm nguồn ve: tester cũng không tìm được nguồn hai mở được.

#### 2. Nên sửa

| Mục | Đã làm |
| --- | --- |
| NS1 · câu ví dụ từ vựng không phải căn cứ | Sửa mọi dòng `>` dựa vào câu ví dụ từ vựng: `thoi-tiet/01` (đầu Học, q1), `02` (đầu Học, q4), `04` (đầu Học, `fact` Dark clouds, q3, q4), `05` (w1, `fact` Summer holiday), `06` (đầu Học, w2), `co-the/02` (đầu Học, q4), `03` (đầu Học, q5), `04` (q6), `06` (đầu Học, q1), `cay-quanh-em/05` w1. Căn cứ mới là ảnh ô, câu chính, kệ Chơi hoặc hiểu biết đời thường; mỗi dòng ghi "app không đọc câu ví dụ từ vựng". Dòng `>` chỉ để soát trùng ("Không trùng câu ví dụ từ …") giữ nguyên, vì đó không phải căn cứ. Bảng hệ quả mục 5 giữ làm lịch sử; các dòng căn cứ đúng ở bảng dưới. |
| NS2 · sáu ví dụ bắt buộc | Ghi quyết định ngay tại từng ô ở `thoi-tiet-va-cac-mua/_topic.md`, phần **Học** của bài 1–5. Chi tiết ở bảng dưới. |
| NS3 · `explore_tet` "these flowers" | Đổi `fact` (bảng câu đổi). |
| NS4 · `explore_arrow` gần nguyên văn ví dụ hai | Đổi `fact` (bảng câu đổi). |
| NS5 · `explore_breathe` trái ảnh | Content-editor đã xem `content/images/own/ho-hap/airway-lungs.jpg` (hình `explore_lungs`): hai lá phổi vẽ gần bằng nhau, nên câu cũ trái ảnh. Đổi `fact`; câu mới không cần ảnh thể hiện gì. |
| NS6 · `#5/4` q6 thành nhớ lại | Đổi `fact` ô Rainy season sang một điều bất ngờ về giọt mưa, bỏ "two seasons". Cách làm nay nhất quán với #5/3, #6/4. Ở Học bé vẫn nghe "In the south" (câu chính) và gặp hai ô Rainy season, Dry season. Lời `start` của kệ Chơi cũng nói "the two seasons". Đã sửa dòng `>` q6, đầu Học, note misconception ở `_topic.md`. |
| NS7 · `explore_see` thiếu link | Đưa link Oak National Academy "Light enters our eyes" vào dòng `[CẦN KIỂM]` làm nguồn hai; NEI thành nguồn phụ. |
| NS8 · tên trang lệch | Sửa mười chỗ theo tên thật tester ghi: "Marine food webs" ×2, "The Reason Earth Has Seasons", "How does sand form?", "During a Heat Wave", "Dog Brains Link Pleasure With Owner's Scent", "Find that Sound Activity", "How the legs work", "Is the thumb a finger and what is its function?", "All About Heart Rate", "Nature curiosity: Why do birds have feathers and not fur or scales?". |

**NS2 · quyết định từng ví dụ bắt buộc** (đã ghi ở `_topic.md`; các dòng "chờ PM" cần PM xác nhận)

| Ô | Ví dụ bắt buộc | Quyết định |
| --- | --- | --- |
| #5/1 Sunny | never look straight at the Sun | Chuyển vào `fact` (lời dặn có lý do). |
| #5/1 Cloudy | the Sun is still there | Chấp nhận bỏ: câu chính "hide … for a while" và ảnh tia nắng sau mây mang ý sửa; q6 giữ DOK 2. |
| #5/2 Summer | it gets dark late | Chấp nhận bỏ ở Học: ý còn ở ý chính ba (Tổng kết) và câu chính Short days bài 3. Không câu hỏi nào trong bài cần. |
| #5/3 Winter | Hanoi is cold, but has no snow | Cố ý không đưa vào `fact` (DOK 2 của q6); bằng chứng là ảnh. Chờ PM (mục 8 câu 3). |
| #5/4 Rainy season | in the south, like Ho Chi Minh City | Chuyển "In the south" vào câu chính (đã làm ở lô 2). |
| #5/5 Twelve months | vè ba câu tên tháng | Đề xuất bỏ (không câu hỏi nào hỏi tên tháng; trang có vè khoảng mười bốn giây VI). Chờ PM. |
| #5/5 Tet | miền Bắc có hoa đào; miền Nam có hoa mai vàng | Giữ một nửa: `fact` mới gọi tên hoa mai trên ảnh cành mai; hoa đào miền Bắc bé đã nghe ở bài 2. Bỏ ý so hai miền ở ô này, vì: câu chính phải giữ "near the start of the year" (q4, w1 bài 6 cần); `fact` chỉ còn bảy từ; `fact` không làm phong tục vùng miền (G5). Ý hai miền của chủ đề còn ở bài 4, bài 6. Đã sửa dòng `>` q3 (`05-muoi-hai-thang.md`, dòng cũ "bài chỉ nhắc hai miền ở ô Tet"). Chờ PM. |
| #5/5 Back to school | in September | Chấp nhận bỏ (không câu hỏi nào cần). |

**NS1 · căn cứ đúng cho các dòng bảng hệ quả từng ghi "câu ví dụ từ"**

| Dòng (bảng mục 5) | Căn cứ cũ | Căn cứ đúng |
| --- | --- | --- |
| #5/1 Sunny (2) đội nón → #5/2 q4 | từ `sunny` | Hiểu biết đời thường; món nón lá ở nhóm Trời nắng kệ Chơi #5/1 |
| #5/1 Rainy (1) áo mưa → q1, #5/4 q1 | từ `raincoat` | Tên đồ vật có chữ "rain"/"mưa"; món áo mưa ở nhóm Trời mưa kệ Chơi |
| #5/2 Summer (1) tối muộn → #5/6 w2 | từ `summer` | Ý chính ba bài 2 (Tổng kết); câu chính Short days bài 3; gợi ý w2 |
| #5/2 Spring (1) ấm dần | từ `spring` | Ý chính hai (Tổng kết); không câu nào cần |
| #5/4 Rainy season (3) vũng nước → q4 | từ `puddle` | Suy luận trước, sau từ câu chính "falls, then stops"; gợi ý q4 |
| #5/4 Dark clouds (3) sắp mưa → q4 | từ `dark_cloud` | Câu chính; việc bé quen |
| #5/4 Dry season (1) tưới cây → q3, q5, #5/5 w1 | từ `dry_season` | Câu chính "little rain"; món bình tưới cây kệ Chơi; việc bé quen |
| #5/5 Summer holiday (1) đi biển → q1 | từ `holiday` | Ảnh bãi biển ô Học; món xô xẻng kệ Chơi |
| #6/2 Legs and feet (2) ngón chân → q4 | từ `toe` | Ba thẻ hình; gợi ý q4 |
| #6/3 Lungs (1) phổi trong lồng ngực → q5 | từ `lungs` | Hình ô Inside you; nhóm "In your chest" kệ Chơi |
| #6/4 Touch (1–3) → q6 | từ `skin` | Ảnh bàn chân trần; câu chính "with your skin" |
| #6/6 Tastes (1) chanh chua → q1, *Cây quanh em* 5 w1 | từ `sour` | Ảnh chanh ô Tastes, câu chính có "sour"; quả chanh ở nhóm "Sour" kệ Chơi |

#### 3. Câu `fact` đổi (cũ → mới)

| id | Cũ (EN · VI) | Mới (EN · VI) | Chữ in | VI ước (giây) | Lý do · nguồn |
| --- | --- | --- | --- | --- | --- |
| 3/2 `explore_arrow` | The arrow always points to the eater. · Mũi tên luôn chỉ tới con vật ăn nó. | The arrow shows where the food goes. (7) · Mũi tên cho em thấy thức ăn đi về đâu. | 13 | 7,9 | NS4. Ý chi tiết mới: mũi tên là đường thức ăn đi. Không chữ "starts at" của q6. Cùng hai nguồn đã mở (Science Learning Hub "Marine food webs": "transfer of energy … from the organism being eaten"; CK-12). |
| 5/4 `explore_rainy_season` | Many warm places have just two seasons. · Nhiều nơi ấm áp chỉ có hai mùa. | Small raindrops are round, like tiny balls. (7) · Những giọt mưa nhỏ tròn như quả bóng tí hon. | 15 | 8,6 | NS6. Hai nguồn đã mở: NASA GPM "Anatomy of a Raindrop" và Met Office "Raindrops and radar". |
| 5/5 `explore_tet` | Most of these flowers have five petals. · Phần lớn những bông hoa này có năm cánh. | Yellow apricot blossoms usually have five petals. (7) · Hoa mai vàng thường có năm cánh. | 15 | 6,1 | NS3. Tên EN theo nhãn lựa chọn câu q3 và bảng Tên gọi. Cùng nguồn (Flora of China; vẫn "đỡ một phần", chờ PM). |
| 6/3 `explore_breathe` | Your two lungs are not the same size. · Hai lá phổi của em không to bằng nhau. | Your lungs are spongy, like a kitchen sponge. (7) · Phổi của em xốp như miếng mút rửa bát. | 12 | 4,0 | NS5 (trái ảnh). Đổi lần hai sau khi mở nguồn: bản "soft and spongy" bỏ vì không có nguồn cho "soft". Nguồn: Cleveland Clinic và NHLBI (đã mở). Không nói ngực, tim, xương sườn, cách thở. |

**Chỉ đổi chữ VI** (góp ý 1, 2; EN giữ):

| id | VI cũ | VI mới | Lý do |
| --- | --- | --- | --- |
| 5/2 `explore_spring` | Mùa xuân, ong lại bay về với những bông hoa. | Mùa xuân, đàn ong lại bay về với những bông hoa. | Whisper nghe "ong" thành "ông": thêm "đàn" làm ngữ cảnh. |
| 5/4 `explore_dark_clouds` | Mây đen trông tối vì đám mây rất dày. | Mây đen nhìn tối vì đám mây rất dày. | "trông" bị nghe thành "trong". |
| 6/2 `explore_bend` | Đầu gối chỉ gập được một chiều. | Đầu gối chỉ co được về một phía. | "gập", "chiều" bị nghe thành "gặp", "triều". Thêm một âm tiết; trang đo cũ 9,15 s, dự đoán khoảng 9,5 s. |
| 5/6 `explore_clothes` | Quần áo sáng màu hắt nắng nhiều hơn. | Quần áo sáng màu hắt lại nhiều nắng hơn. | Dễ nghe hơn (góp ý 2). Ước 9,6 s. |

#### 4. Góp ý

- **Đã làm:**
  - góp ý 1: ba trong bốn clip VI máy đánh dấu đã đổi chữ (bảng trên). Clip "tằm" (#3/1 Fed) giữ chữ: đổi ngữ cảnh không chắc sửa được thanh, chờ Duy nghe;
  - góp ý 2: đổi chữ VI ô Clothes. Ý "reflect" giữ, để PM;
  - góp ý 8: `explore_again` ghi "đỡ một phần";
  - góp ý 12: ghi ở NS2.
- **Để PM:**
  - góp ý 3: lượt rà chữ EN ngoài Starters/Movers cho cả ba lô;
  - góp ý 4: đổi ô Needs #6/1 sang ý về trâu, cần nguồn mới;
  - góp ý 5: lặp khuôn "start with" ở #3/4;
  - góp ý 6: đổi `explore_taste` sang một sự thật, ví dụ "Your tongue cannot tell what is safe.", cần nguồn mới;
  - góp ý 7: đổi ảnh ô #3/2 Food from animals, việc của designer;
  - góp ý 9: tìm nguồn FAO/IRRI dạng giải thích cho #3/3 Start;
  - góp ý 10: lô 1 #2/3 VI "xuống hang của mình". Bản trước "xuống dưới đất" đã được đổi ở lượt sửa lô 1, nên không tự đổi lại.

#### 5. Clip cần sinh lại (22)

- `fact` EN và VI (8): #3/2 `explore_arrow`, #5/4 `explore_rainy_season`, #5/5 `explore_tet`, #6/3 `explore_breathe`.
- `fact` chỉ VI (4): #5/2 `explore_spring`, #5/4 `explore_dark_clouds`, #6/2 `explore_bend`, #5/6 `explore_clothes`.
- #5/2 q2, EN và VI (10): `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, `feedback_false`.

**Chữ nên nghe thêm:**
- VI: "đàn ong", "nhìn tối", "co được về một phía", "hắt lại", "giọt mưa", "quả bóng tí hon", "hoa mai vàng", "năm cánh", "xốp như miếng mút rửa bát", "hoa sen nở trong ao".
- EN: "raindrops", "spongy", "kitchen sponge", "yellow apricot blossoms", "petals", "lotus".

## Phiên chính sau sửa theo tester lô 2 (26/11)

- Hai câu mới cần nguồn đã giao agent web mở. 5/4 `explore_rainy_season`: NASA GPM *Anatomy of a Raindrop* và Met Office *Raindrops and radar*, đỡ đủ. 6/3 `explore_breathe`: Cleveland Clinic *Lungs* và NHLBI *How the Lungs Work*. Hai trang này đỡ "spongy" nhưng không đỡ "soft", nên câu đổi thành "Your lungs are spongy, like a kitchen sponge."
- `validate content`: 0 lỗi, 152 cảnh báo cũ. TTS lại 4 chủ đề: exit 0. Whisper vẫn nghe "đàn ong" thành "đàn ông" (#5/2 `explore_spring`). Build gói exit 0, `check-pack` OK. Câu mới có trong gói. Bản Release build OK (chưa cài máy thật).
- Thư mục nghe `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l2-nghe-vi/`: lấy lại cả 30 clip từ gói mới. Năm clip đổi chữ: 02, 03, 04, 12, 22. Thêm bốn clip: 31 mũi tên, 32 giọt mưa, 33 phổi, 34 câu q2 hoa sen. `README.txt` đã cập nhật.
- Không chạy lại simulator: lượt này chỉ đổi chữ, nguồn và một câu hỏi true/false, không đổi code (như quyết định PM ở lô 1).

## Nghiệm thu PM lô 2 (26/11)

Chế độ auto (Duy 17/11, 22/11). PM chốt theo khuyến nghị và ghi vào "Quyết định đã ghi" (25–32). Việc thuộc Duy ghi ở "Câu hỏi còn mở" (9), không chặn lô 3.

**Kết luận: lô 2 đạt, done 26/11 (chờ Duy commit / nghe clip VI).** Ticket vẫn `in_progress` cho lô 3–4.

Lô 2 đạt đủ điều kiện ở dòng "Các lô 1–4":
- 66/66 nhóm có `fact` và một dòng `[CẦN KIỂM]` đã mở nguồn (PM grep `fact.en` ở 16 bài: 66 câu nhóm, khớp bảng chốt `SK-070-lo2-nguon.md`);
- `validate` 0 lỗi (phiên chính, sau lượt sửa tester);
- có bảng hệ quả, kèm bảng căn cứ đúng (NS1);
- tester 0 lỗi chặn còn mở (LC1 đã sửa, bảng 1);
- gói `check-pack` OK: 158 `fact`, đủ audio en/vi;
- đã mở #6 bài 3 và #4 bài 3 trên iPhone 16, có ảnh lúc nút còn khoá.

Tester **chưa rà lại** lượt sửa (4 `fact` đổi, 4 câu VI đổi, câu q2 #5/2, các dòng `>` NS1, NS7, NS8). PM đã đối chiếu chữ bằng grep và đọc bài (bảng 1). Phiên chính đã chạy `validate`, TTS, build, `check-pack`. Tester rà lại ở đầu vòng lô 3 (brief mục 6), như cách làm của lô 1.

### 1. Lỗi chặn và "Nên sửa" của tester lô 2

PM mở bài đối chiếu ngày 26/11. Không mục nào còn mở.

| Mục | Kết | Bằng chứng (PM đọc bài) |
| --- | --- | --- |
| LC1 · q2 #5/2 "Cicadas sing loudly in summer." không còn bằng chứng ở Học | đã sửa, đúng | `02-mua-xuan-va-mua-he.md:378–395`: q2 nay "In summer, lotus flowers open in ponds." · "Mùa hè, hoa sen nở trong ao.", vẫn DOK 1, đáp án Đúng. Bằng chứng là `fact` ô Summer `:191` "Lotus flowers open in summer, too.". Hình câu hỏi là ao làng, không có hoa sen. `tray_lotus` không dùng lại vì đã là lựa chọn q1. Lưu ý không chặn: Quiz bài này nay nhắc hoa sen ba lần (lựa chọn sai q1 kèm phản hồi, q2, phản hồi q6). Giữ, vì không câu nào lộ đáp án câu khác theo hướng sai |
| NS1 · câu ví dụ từ vựng không phải căn cứ | đã sửa | PM grep "câu ví dụ từ" ở #3, #5, #6 và `cay-quanh-em`. Các chỗ còn lại đều là ghi chú soát trùng ("Không trùng câu ví dụ từ …") hoặc ghi rõ "không là căn cứ". `cay-quanh-em/05:99`, `co-the-cua-em/06:363`, `04:568`, `thoi-tiet/01:357`, `04:106,149,407`, `05:58,179`, `06:98` đã đổi căn cứ sang ảnh ô, câu chính, hiểu biết đời thường |
| NS2 · sáu ví dụ bắt buộc không còn được đọc | đã ghi, PM chốt | `thoi-tiet-va-cac-mua/_topic.md:142–181` ghi quyết định ở từng ô. PM xác nhận cả bảng (Quyết định 27). Sót: `_topic.md:137` (luật "Miền") vẫn ghi "bài 5 nhắc cả hai đúng một chỗ (… ví dụ ô Tet)", và các chữ "chờ PM" ở `_topic.md:161, 178, 179`, `05-muoi-hai-thang.md:108, 138, 151`, `co-the-cua-em/05:185`. Đưa vào lượt sửa đầu lô 3; đây là dòng ghi chú, không đổi chữ bé nghe |
| NS3 · `explore_tet` "these flowers" không có chỗ bám | đã sửa | `05-muoi-hai-thang.md:149–150` "Yellow apricot blossoms usually have five petals." · "Hoa mai vàng thường có năm cánh." Tên EN trùng nhãn lựa chọn q3 (`:436`). "Usually" khớp nguồn "Petals 5(or 7)". Chữ in 15 |
| NS4 · `explore_arrow` gần nguyên văn ví dụ hai | đã sửa | `02-chuoi-thuc-an-la-gi.md:163–164` "The arrow shows where the food goes." Không còn chữ "points to the eater", không có chữ "starts at" của q6 (`:531`). Vẫn là một trong ba câu lệch Quyết định 21 (mang ý cần, không có chi tiết bất ngờ), như content-editor đã ghi |
| NS5 · `explore_breathe` trái ảnh | đã sửa | `03-bo-phan-ben-trong-co-the.md:166–170` "Your lungs are spongy, like a kitchen sponge." Content-editor đã mở ảnh `airway-lungs.jpg`. Câu không nói kích cỡ, màu, ngực, tim. Hai nguồn đã mở (Cleveland Clinic, NHLBI) |
| NS6 · `fact` #5/4 bác thẳng q6 | đã sửa | `04-mua-mua-va-mua-kho.md:122–125` "Small raindrops are round, like tiny balls." (NASA GPM, Met Office). Câu q6 `:497` dựa vào câu chính "In the south…", hai ô mùa mưa, mùa khô và gợi ý "Think of the south." (`:503`). Nay một luật cho cả lô (Quyết định 26) |
| NS7 · link Oak không ở trong dòng | đã sửa | Link `thenational.academy` có trong dòng `[CẦN KIỂM]` `04-nam-giac-quan-cua-em.md` ô See; `SK-070-lo2-nguon.md:89` |
| NS8 · mười tên trang lệch | đã sửa | Mười tên thật có trong bài (PM grep). Tên sai cũ không còn. "What Causes the Seasons?" còn ở `02:125` là trang NASA Space Place, tên đúng |

### 2. Góp ý của tester lô 2

| Góp ý | Kết |
| --- | --- |
| 1 · bốn clip VI máy đánh dấu | Ba câu đổi chữ ("đàn ong", "nhìn tối", "co được về một phía"). "Tằm" giữ chữ. Sau TTS lại, máy **vẫn** nghe "đàn ong" thành "đàn ông". Cả hai chờ Duy nghe (mục 5) |
| 2 · "hắt nắng" khó nghe | VI đổi thành "hắt lại nhiều nắng hơn". Ý "reflect" giữ (Quyết định 30) |
| 3 · từ EN ngoài Starters/Movers | Quyết định 30 |
| 4, 5, 7, 9, 10 | Giữ, không đổi chữ (Quyết định 31). 4 và 5 thành bài học lô 3 |
| 6 · câu 6/4 Taste là lời dặn | Giữ (Quyết định 29) |
| 8 · `explore_again` đỡ một phần | Đã ghi trong bài và bảng nguồn |
| 11 · README thư mục nghe lô 1 | Phiên chính đã thêm mục "CẬP NHẬT 25/11" cuối `README.txt` với chữ mới của `01`, `02`; phần đầu file vẫn chữ cũ. **[agent] phiên chính:** sửa hai dòng chữ ở `01`, `02` phần đầu cho khỏi nhầm. Không chặn |
| 12 · vè mười hai tháng | Quyết định 27 |

### 3. Câu content-editor chuyển cho PM

| Câu | Quyết định |
| --- | --- |
| `winter_means_snow`, `touch_only_hands` không đưa vào `fact` | Giữ như đã soạn. Quyết định 26: một luật cho mọi bài |
| Vè mười hai tháng không còn được đọc | Chấp nhận bỏ, giữ `fact` tháng Hai. Quyết định 27 |
| `explore_tet` chỉ một tổ chức đỡ | Giữ, ghi "đỡ một phần"; agent web thử thêm một nguồn ở lượt sửa đầu lô 3. Quyết định 28 |
| Ba câu an toàn #6 và G1 | Giữ cả ba, không trái G1. Quyết định 29 |
| Winter, vè, Tết ở NS2 | Xác nhận cả bảng NS2. Quyết định 27 |
| Góp ý 3–7, 9, 10 | Quyết định 29–31 |
| Ngoài phạm vi: "blood" ở câu chính ô Trái tim | Giữ, không mở ticket. Quyết định 32 |
| Lệch Quyết định 21 ở ba câu (Arrow, Summer, Many senses) | Chấp nhận. Cả ba mang ý quiz cần và đã thử câu có chi tiết bất ngờ mà mất ý hoặc quá tám từ |

### 4. Chưa kiểm

**Cần máy thật của Duy** (không chặn lô 3):
- nghe 34 clip VI lô 2 (mục 5);
- VoiceOver: nút → mở ngay; Giảm chuyển động: chạm nút khoá không lắc; iPad: bố cục mẩu "Bé có biết?". Ba việc này mang từ lô 0, nay xem thêm một bài lô 2 (đề xuất #6 bài 3, trang 5 nhóm);
- bản Release lô 0–2 trên iPhone của Duy (đã build OK, chưa cài).

**Agent làm được, chuyển sang lô 3:**
- chế độ chỉ Tiếng Việt với một bài lô 2: mở #5 bài 2 trang Summer, rồi câu q2 mới (phiên chính, lượt chạy thử lô 3);
- nghe clip EN lô 2 ("insects", "wade", "eggshell", "light-coloured", "jackfruit", "grown-up", "February", "raindrops", "spongy", "apricot"): chưa ai nghe; máy không tự kiểm EN. Ghi vào danh sách nghe cho Duy cùng clip VI;
- đo lại thời lượng VI hai trang đổi chữ: #6/2 `explore_bend` (ước 9,5 s), #5/6 `explore_clothes` (ước 9,6 s). Cả hai vẫn dưới trần 12 s (tester, đầu vòng lô 3);
- ảnh mai năm cánh (`explore_tet`), cú lợn ở #3/1 `explore_hunt`: designer kiểm khi chọn hoặc xem lại ảnh;
- LUFS clip `fact`: chưa đo, như lô 0, lô 1.

**Chờ chuyên môn** (`[CẦN KIỂM]`): 66 dòng `fact` lô 2, cộng dòng q2 #5/2. Các câu "đỡ một phần" hoặc cần chuyên môn xem:
- 3/1 Hunt (nếu ảnh không phải cú lợn);
- 3/3 Start (nguồn yếu);
- 5/3 Red leaves (nguồn nói cây ôn đới, áp cho lá bàng);
- 5/5 Tet (một tổ chức);
- 5/6 Again;
- 6/5 Keep safe;
- 6/4 Taste (lời khuyên).

Nên đọc thêm: "A buffalo has no top front teeth.", "Buds keep baby leaves safe in winter.", "A frog uses its eyes to help swallow.", "Your brain floats safely inside your hard skull.", "In the sea, chains start with tiny plants.".

### 5. Câu cho Duy (không chặn lô 3)

1. **Nghe 34 clip VI lô 2** ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l2-nghe-vi/` (có `README.txt`).
   - Đáng nghe nhất: "đàn ong" (`02`, máy nghe thành "đàn ông") và "tằm" (`01`, máy nghe "tầm").
   - Rồi các câu đổi 26/11: `31` mũi tên, `32` giọt mưa, `33` phổi, `34` câu q2 hoa sen.

   Clip nào sai thì content-editor đổi chữ ở lượt sửa đầu lô 3. Thư mục nằm trong scratchpad, có thể mất khi máy dọn; nếu mất thì phiên chính dựng lại từ gói.
2. **Commit lô 2.** PM đề xuất một commit SK-070 lô 2, gồm:
   - `content/explorer/chuoi-thuc-an/`, `thoi-tiet-va-cac-mua/`, `co-the-cua-em/`;
   - `noi-song-tren-trai-dat/02-nam-cuc.md`, `_topic.md` (lượt sửa đầu, Quyết định 24);
   - dòng `>` ở `cay-quanh-em/05`, `cay-quanh-em/07`;
   - `tools/content-cli/tts-vi/variants.json`;
   - `docs/backlog/SK-070-lo2-nguon.md`, ticket này, `docs/backlog/README.md`, `docs/tasks.md`.

   `apps/ios/Packages/SKKit/Package.resolved` (chưa theo dõi) không thuộc lô 2: anh xem riêng.
3. **Hệ quả của Quyết định 11 ở lô 2, để anh biết:** app thôi đọc `examples` ở trang có `fact`, nên bài *Mười hai tháng* không còn đọc vè tên tháng, và bài *Mùa thu và mùa đông* không còn câu "Hà Nội lạnh nhưng không có tuyết". PM đã chốt chấp nhận (Quyết định 27). Nếu anh muốn nghe lại ví dụ (câu hỏi mở 3) thì nói trước lô 3.
4. Các câu cũ vẫn còn: chữ khung ở chế độ Tiếng Việt (A/B/C, PM đề xuất B); nghe clip VI lô 0, lô 1; xem trên máy (bản Release lô 0–2), VoiceOver, Giảm chuyển động, iPad; bạn đồng hành lên header; `fact` cho Discoverer.

### 6. Kế hoạch lô 3 (#7 *Cây quanh em* 7 bài, #8 *Lớn lên* 6 bài)

13 bài, **53 nhóm** `explore_groups` (PM đếm `#### group explore_` ngày 26/11: #7 28 nhóm, mỗi bài 4; #8 25 nhóm, bài 1 có 5). Thư mục: `content/explorer/cay-quanh-em/`, `lon-len/`. Thứ tự lô theo bảng B7.

**Thứ tự** (như lô 2):
1. **Content-editor, lượt sửa đầu** (chỉ dòng ghi chú, không đổi chữ bé nghe, trừ clip Duy báo sai):
   - ghi quyết định PM vào các chỗ còn "chờ PM" (bảng 1 dòng NS2);
   - sửa luật "Miền" ở `thoi-tiet-va-cac-mua/_topic.md:137` (bài 5 không còn nhắc hai miền);
   - clip VI Duy báo sai (nếu đã có).
2. **Agent web, song song với 1:** thử thêm một nguồn tổ chức cho 5/5 `explore_tet` (Quyết định 28).
3. **Content-editor soạn `fact`:** #7 trước, rồi #8. Mỗi câu kèm 2 link, ghi vào `docs/backlog/SK-070-lo3-nguon.md`.
4. **Phiên chính giao agent có web mở link** (song song với 3). Content-editor chốt `[CẦN KIỂM]` từ kết quả mở link. **Câu nào đổi khi chốt nguồn thì làm lại bảng hệ quả của ô đó** (bài học lô 2 mục 3).
5. **Phiên chính:** `validate`, rồi `tts` EN, VI, rồi `build --require-lang en,vi`, rồi `check-pack`. Đo thời lượng giọng đầu.
6. **Tester:** F1–F2 cho lô 3, cộng **rà lại lượt sửa lô 2**. Cắt clip VI cần nghe **sau** lượt TTS cuối.
7. **Phiên chính, một lượt chạy thử trên iPhone 16** (luật G):
   - mở một bài lô 3 (đề xuất #8 bài 1, trang 5 nhóm);
   - chế độ chỉ Tiếng Việt: mở #5 bài 2 trang Summer và làm câu q2 mới;
   - chụp ít nhất một ảnh lúc nút còn khoá.
8. **PM nghiệm thu lô 3.**

**Phụ thuộc:**
- SK-071 bước 2 (56 bài, có #7, #8) chưa mở. Nếu mở trong lúc lô 3 chạy thì hai phiên không sửa cùng file một lúc. Bảng hệ quả lô 3 không dựa vào khay Chơi làm căn cứ duy nhất.
- SK-051 (#7) và SK-053 (#8) đang chờ Duy review: tên EN của #8, `level`, hai ảnh c12, c15. `fact` không dựa vào tên EN đang chờ chốt. Nếu Duy đổi tên thì content-editor soát lại `fact` cùng ô.
- `cay-quanh-em/05`, `07` đã có dòng `>` của lô 2 (Khởi động trỏ sang #5, #6): giữ, không viết lại.

**Bài học từ lô 2** (cộng 9 bài học lô 1 ở "Nghiệm thu PM lô 1" mục 7 và 8 bài học lô 0 ở "Nghiệm thu PM lô 0" mục 4)
1. **App không đọc câu ví dụ từ vựng.** Màn Từ mới chỉ hiện từ trong `word_list.term_keys` và chỉ đọc `term`. Từ `tier: extra` ngoài `term_keys` bé không gặp. Căn cứ hợp lệ cho bảng hệ quả và dòng `>`: tên ô, câu chính, `fact`, ảnh ô, hiểu biết đời thường. Ý chính chỉ tính cho Tổng kết. Kệ Chơi chỉ ghi kèm, không là căn cứ duy nhất (NS1).
2. **"Ví dụ bắt buộc" ở `_topic.md`:** liệt kê hết trước khi viết. Mỗi ví dụ một cách xử lý (câu chính, `fact`, hay bỏ có lý do), ghi ngay trong bàn giao để PM chốt cùng lô, không đợi tester (NS2). Lô 3 có một chỗ ở `cay-quanh-em/_topic.md`.
3. **Đổi câu khi chốt nguồn thì soát lại hệ quả của ô đó.** Lô 2: `fact` ô Summer bỏ ý tiếng ve, làm câu q2 mất bằng chứng (LC1).
4. **`fact` không nói mệnh đề sửa của câu q6 (DOK 2) cùng bài** (Quyết định 26; NS6).
5. **Chữ trỏ ("these", "this", "it") phải bám vào chữ bé vừa nghe** (tên ô, câu chính), không chỉ bám ảnh. Nhớ chế độ chỉ nghe và VoiceOver (NS3).
6. **Không chép gần nguyên văn ví dụ hay ý chính, kể cả khi thêm một chữ.** Lô 2: "always" (NS4). Chung hơn nửa số từ với một ví dụ hay ý chính thì viết lại.
7. **Câu nói điều nhìn thấy được thì mở file ảnh nếu đã có,** nhất là ảnh dùng lại từ chủ đề khác. Không suy từ `image.brief` (lô 2: hai lá phổi, NS5).
8. **Tên trang trong `[CẦN KIỂM]` chép đúng tiêu đề agent web báo.** Link của câu trích đỡ chính phải nằm trong dòng, không để ở file nguồn (NS7, NS8).
9. **Mỗi `fact` tối đa một từ EN ngoài Starters/Movers và ngoài từ của bài**, ghi vào bảng (Quyết định 30).
10. **Hai ô liền nhau không nói con vật hay đồ vật của ảnh ô kia** (lô 2: #6/1 trâu, ếch). **Không lặp khuôn câu chính trong cùng trang** (lô 2: "start with").
11. **Lời dặn an toàn trong `fact`** chỉ khi `_topic.md` có lời dặn bắt buộc mà câu chính chưa mang; nói bằng lý do; tối đa một câu mỗi bài (Quyết định 29).
12. **VieNeu lô 2:** "tằm" → "tầm", "ong" → "ông" (kể cả "đàn ong" → "đàn ông"), "trông" → "trong", "gập", "chiều" → "gặp", "triều". Tiếng đơn sau dấu phẩy dễ sai. Ước lượng 0,35 s mỗi âm tiết đúng ở lô 2 (ước 9,6 s, thật 9,15 s): giữ công thức.

**Brief cho content-editor (lô 3)**

> **SK-070 lô 3, Explorer #7 rồi #8, 13 bài, 53 nhóm.**
>
> **Đọc trước:**
> - `content/TEMPLATE.md` đoạn `fact` (luật 1–8, hai ngoại lệ luật 4);
> - 16 bài lô 2 làm mẫu (`chuoi-thuc-an/`, `thoi-tiet-va-cac-mua/`, `co-the-cua-em/`);
> - `content/rules.json`; memory G1–G5;
> - ticket SK-070 mục B, "Bài học" ở "Nghiệm thu PM lô 0" mục 4, "Nghiệm thu PM lô 1" mục 7 và "Nghiệm thu PM lô 2" mục 6, Quyết định 21–32.
>
> 1. **Lượt sửa đầu** (dòng ghi chú, không đổi chữ bé nghe):
>    - ghi "PM chốt 26/11, Quyết định 26–29" vào các chỗ còn "chờ PM": `thoi-tiet-va-cac-mua/_topic.md:161, 178, 179`, `05-muoi-hai-thang.md:108, 138, 151`, `co-the-cua-em/05-nhin-ngui-va-nghe.md:185`;
>    - sửa luật "Miền" ở `thoi-tiet-va-cac-mua/_topic.md:137`: bài 5 không còn nhắc hai miền ở Học (Quyết định 27);
>    - clip VI Duy báo sai (nếu có);
>    - nguồn hai cho 5/5 `explore_tet` nếu agent web tìm được (Quyết định 28).
> 2. **Soạn `fact`** cho mọi `#### group` của block `explore_groups` ở `cay-quanh-em/` (7 bài), rồi `lon-len/` (6 bài). Mỗi câu kèm **2 link** từ hai tổ chức, ghi vào `docs/backlog/SK-070-lo3-nguon.md`. Chỉ chốt `[CẦN KIỂM]` sau khi có kết quả mở link.
>    - *Cây quanh em:* không rủ bé hái, nếm lá, quả lạ. Không chữ khoa học mới ("quang hợp", "diệp lục"). Ví dụ cây chung của thế giới (G5). Nói "many", "some" khi điều đó chỉ đúng với một số cây (cây ôn đới, nhiệt đới).
>    - *Lớn lên:* không cái chết, không giao phối. Không số lớn ("thousands of eggs"). Không so sánh cơ thể bé với bạn. Soát với `fact` lô 1 cùng ý (#1 bài 2 "Only a few mammals lay eggs."; #2 bài 4 nòng nọc, ao).
>    - Liệt kê và xử lý "ví dụ bắt buộc" của `cay-quanh-em/_topic.md` (bài học lô 2 mục 2).
> 3. **Đọc khối `### tray` của bài trước khi viết.** Không sửa khối `### tray`.
> 4. **Bảng hệ quả B4 cho 13 bài,** gồm mọi câu Khởi động (`recall_from.lesson`) của chủ đề khác trỏ sang `examples` của #7, #8 (PM thấy khoảng 18 câu, có ở #9, #10 và trong #7, #8). Căn cứ theo bài học lô 2 mục 1. Câu đổi khi chốt nguồn thì làm lại dòng của ô đó.
> 5. **Bàn giao** ở mục "Content-editor lô 3" của ticket:
>    - bảng `fact` (bài · ô · EN số từ · VI · chữ in · "mang ý" · từ EN ngoài Starters/Movers);
>    - bảng soát gần trùng với câu ví dụ từ vựng, ý chính, `fact` thẻ thưởng của chính bài, và với 158 `fact` lô 0–2;
>    - bảng "ví dụ bắt buộc";
>    - bảng hệ quả;
>    - ước lượng thời lượng (VI 0,35 s/âm tiết);
>    - danh sách chữ VI và EN nên nghe.
>
>    Không chạy lệnh (phiên chính chạy `validate`). Không commit.

**Brief cho tester (lô 3)**

> F1–F2 của SK-070 cho 13 bài lô 3, như tester lô 2:
> - mở mọi link và đọc nội dung trang;
> - soát gần trùng bằng máy rồi bằng mắt;
> - đối chiếu `fact` với khay Chơi, Quiz, Khởi động cùng bài;
> - đo giọng đầu bằng `afinfo`;
> - đọc log Whisper.
>
> Thêm phần rà lại lượt sửa lô 2:
> - 4 `fact` đổi (3/2 arrow, 5/4 rainy_season, 5/5 tet, 6/3 breathe) và 4 câu VI đổi (5/2 spring, 5/4 dark_clouds, 6/2 bend, 5/6 clothes);
> - câu q2 #5/2 mới (chữ, hình, gợi ý, giải thích, luật một ảnh một lần);
> - dòng `>` NS1, tên trang NS8, link Oak NS7;
> - đo lại trang VI #6/2 `explore_bend` và #5/6 `explore_clothes`.
>
> Cắt clip VI cần nghe từ gói **sau** lượt TTS cuối; ghi kèm clip EN nên nghe. Không chạy simulator. Ghi vào mục "Tester lô 3".

## Content-editor lô 3 (26/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Làm theo "Brief cho content-editor (lô 3)" (Nghiệm thu PM lô 2 mục 6), Quyết định 21–32, bài học lô 0–2. Chưa chạy `validate` (phiên này không chạy lệnh; số từ đếm tay theo `countWords`, tách theo khoảng trắng, "o'clock", "grown-ups", "dog's" là một từ). **Chưa mở link nào:** mọi dòng `[CẦN KIỂM]` của `fact` lô 3 ghi "Nguồn đề xuất (chưa mở)", nhiều link đoán; danh sách cho agent có web ở `docs/backlog/SK-070-lo3-nguon.md` (có câu trong trang dự đoán và câu thay). Không sửa khối `### tray`. Không commit.

**File đã sửa** (chỉ `content/` và hai file ticket):
- `content/explorer/cay-quanh-em/01`…`07`, `_topic.md` (ghi chú misconception `more_water_is_better`, mục An toàn).
- `content/explorer/lon-len/01`…`06`, `_topic.md` (mục An toàn).
- Lượt sửa đầu: `content/explorer/thoi-tiet-va-cac-mua/_topic.md` (luật "Miền" dòng 137; ba chỗ "chờ PM"), `05-muoi-hai-thang.md` (ba dòng `>`), `co-the-cua-em/05-nhin-ngui-va-nghe.md` (một dòng `>`).
- Dòng `>` ở chủ đề khác có Khởi động trỏ sang lô 3: `nui-song-va-bien/05-bai-bien-dao-va-vinh.md` w2.
- `docs/backlog/SK-070-lo3-nguon.md` (mới).

Mỗi bài có một dòng `> SK-070 lô 3` ở đầu mục Học (ý nào chuyển, ý nào không, vì sao); các dòng `>` dưới câu hỏi từng nói "nhớ lại ví dụ …" đã sửa (bài học lô 0 mục 7).

### 1. Lượt sửa đầu

| Chỗ | Đã làm | Clip |
| --- | --- | --- |
| `thoi-tiet-va-cac-mua/_topic.md:137` luật "Miền" | Bài 5 nay "không nhắc miền ở chữ bé nghe" (ví dụ ô Tet thôi được đọc; `fact` chỉ gọi tên hoa mai; Quyết định 27) | không |
| `_topic.md` ô Winter, Twelve months, Tet (ba chỗ "chờ PM") | Ghi "PM chốt 26/11, Quyết định 26–29" | không |
| `05-muoi-hai-thang.md` dòng `>` đầu Học, ô Twelve months, ô Tet | Ghi quyết định (bỏ vè, giữ `fact` tháng Hai; Tet giữ "đỡ một phần", người chuyên môn mở bài ĐH Cần Thơ) | không |
| `co-the-cua-em/05:185` | Ghi Quyết định 29 (giữ ba câu an toàn #6) | không |
| Nguồn hai cho 5/5 `explore_tet` | Chưa có kết quả agent web; dòng `[CẦN KIỂM]` ghi đang chờ. Có kết quả thì content-editor thêm vào dòng | không |
| Clip VI Duy báo sai | Chưa có báo | |

### 2. Năm mươi ba câu `fact`

Số từ đếm như câu chính. "Chữ in" = câu chính cộng `fact` (tối đa mười lăm). "Mang ý": `fact` mang ý của `examples` (ngoại lệ một luật 4), ý chính (ngoại lệ hai, có dòng `> **Ngoại lệ ghi ở TEMPLATE**`) hay lời dặn an toàn (Quyết định 29). Cột cuối: từ EN ngoài Starters/Movers và ngoài từ của chính bài (ước lượng của content-editor; Quyết định 30, tối đa một). Ba câu có số, mỗi câu một số, đều không quá mười: "Ten o'clock" (7/4, tên hoa), "three days" (7/7), "One day" (8/1). *(Sửa 26/11 theo tester lô 3 Nên sửa 7.)*

*Cây quanh em*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý | Từ ngoài |
| --- | --- | --- | --- | --- | --- |
| 1 · Seeds | Each seed has a tiny baby plant inside. (8) | Trong mỗi hạt có một cây con tí hon. | 13 | | tiny |
| 1 · Shapes and sizes | Some palm seeds are bigger than your head. (8) | Có loại hạt cọ còn to hơn cả đầu em. | 14 | | palm |
| 1 · Root and shoot | Seeds soak up water, then sprout. (6) | Những hạt giống hút nước, rồi mới nảy mầm. | 14 | | soak |
| 1 · Big trees, too | Some mango trees grow taller than houses. (7) | Có cây xoài còn cao hơn cả ngôi nhà. | 15 | | |
| 2 · What plants need | In space, plants grow under lamps. (6) | Ngoài vũ trụ, cây mọc dưới ánh đèn. | 12 | | space |
| 2 · No water | Pots have holes to let extra water out. (8) *(đổi 26/11, Quyết định 33)* | Chậu cây có lỗ để nước thừa chảy ra. | 14 | bằng chứng cho q6 `more_water_is_better` (ngoại lệ Quyết định 33), không phải câu sửa | extra |
| 2 · No light | Bean sprouts turn green in sunlight. (6) *(đổi 26/11, chốt nguồn)* | Ra chỗ có nắng, giá đỗ chuyển xanh. | 12 | một phần ví dụ ba | sunlight |
| 2 · Warmth | Some seeds wait for warm days to sprout. (8) | Có những hạt đợi ngày ấm áp mới nảy mầm. | 15 | | |
| 3 · A tree is a plant | Indian almond branches grow out like steps. (7) | Cành bàng mọc toả ra như những bậc thang. | 13 | | steps |
| 3 · Roots | Soil can have germs, so wash your hands. (8) | Trong đất có thể có vi trùng, nên em nhớ rửa tay. | 13 | lời dặn an toàn bắt buộc (ví dụ ba) | germs |
| 3 · Trunk | Bark is like a tree's skin. (6) | Lớp vỏ cây giống như làn da của cây. | 14 | ví dụ một (q2) | skin |
| 3 · Branches and leaves | Leaves are like kitchens that make food. (7) | Lá cây giống như căn bếp làm ra thức ăn. | 13 | ví dụ một (câu "lá làm thức ăn" duy nhất của chủ đề) | |
| 4 · Four parts | Rice plants have tiny flowers, too. (6) | Cây lúa cũng có những bông hoa nhỏ xíu. | 14 | | tiny |
| 4 · Stem | Tree trunks are stems made of wood. (7) *(đổi 26/11, chốt nguồn)* | Thân cây to là một loại thân làm bằng gỗ. | 14 | ví dụ hai | wood (?) |
| 4 · Look closely | Ten o'clock flowers keep water in thick leaves. (8) | Hoa mười giờ trữ nước trong những chiếc lá mọng. | 14 | | thick |
| 4 · Bud, flower, fruit | Most chillies start as small white flowers. (7) | Phần lớn quả ớt bắt đầu từ những bông hoa trắng nhỏ. | 14 | ví dụ hai (q5) | |
| 5 · Roots | Long ago, carrots were purple or yellow. (7) | Ngày xưa, cà rốt có màu tím hoặc vàng. | 15 | | |
| 5 · Stems and leaves | Sugarcane stems come from a giant grass. (7) | Thân mía là thân của một loài cỏ khổng lồ. | 13 | ví dụ hai (q2) | giant |
| 5 · Flowers | Not all flowers are safe to eat. (7) *(đổi 26/11, chốt nguồn)* | Không phải hoa nào cũng ăn được. | 14 | lời dặn an toàn (ví dụ hai, ba) | safe (?) |
| 5 · Fruits and seeds | Tomatoes are green first, then turn red. (7) | Quả cà chua lúc đầu màu xanh, rồi chuyển đỏ. | 15 | | |
| 6 · Long leaves | Banana stems are made of rolled leaves. (7) | Thân cây chuối là do nhiều lớp lá cuộn lại. | 15 | | rolled |
| 6 · Round leaves | Indian almond fruits can float on the sea. (8) | Quả bàng có thể nổi trên mặt biển. | 15 | | float |
| 6 · Many strips | Coconut palms grow leaves only at the top. (8) | Cây dừa chỉ mọc lá ở trên ngọn. | 15 | | |
| 6 · Tiny leaves | Flame trees come from a faraway island. (7) | Cây phượng vốn đến từ một hòn đảo xa. | 15 | | faraway |
| 7 · Petals | Each lotus flower lasts only about three days. (8) | Mỗi bông sen chỉ nở chừng ba ngày. | 15 | | lasts |
| 7 · Shapes | Young sunflowers follow the Sun across the sky. (8) | Hoa hướng dương non xoay theo Mặt Trời suốt ngày. | 15 | | follow (?) |
| 7 · Colours | Picked flowers lose water and soon wilt. (7) *(đổi 26/11, chốt nguồn)* | Hoa bị hái mất nước nên mau héo. | 13 | lý do của ý chính ba, ví dụ hai (q3; ngoại lệ hai, một phần) | |
| 7 · No flowers | Young fern leaves are curled like a snail. (8) | Lá dương xỉ non cuộn tròn như con ốc. | 14 | | curled |

*Lớn lên*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý | Từ ngoài |
| --- | --- | --- | --- | --- | --- |
| 1 · Born | Puppies start life with no teeth. (6) | Lúc mới sinh, chó con chưa có cái răng nào. | 10 | | |
| 1 · Grow | Puppies learn by playing with each other. (7) | Chó con học được nhiều điều khi chơi với nhau. | 12 | | |
| 1 · Have young | One day, these puppies can have puppies, too. (8) | Mai này, những chú chó con này cũng có thể có con. | 14 | ý chính ba + ví dụ hai (ngoại lệ hai) | |
| 1 · Grow old | Old dogs often get grey faces. (6) *(đổi 26/11, chốt nguồn)* | Chó già thường bạc lông ở mặt. | 12 | ví dụ một (gợi ý q4) | |
| 1 · Plants, too | Big old trees keep growing every year. (7) *(đổi 26/11, chốt nguồn)* | Cây to già vẫn lớn thêm mỗi năm. | 12 | | |
| 2 · Mum gives birth | Each piglet drinks from its own favourite spot. (8) | Mỗi chú lợn con có một chỗ bú quen của riêng mình. | 15 | | spot |
| 2 · Milk | A calf's first milk helps keep it healthy. (8) | Những ngụm sữa đầu tiên giúp nghé con khoẻ mạnh. | 14 | | healthy (?) |
| 2 · Kittens | Washing hands after touching kittens keeps germs away. (8) | Rửa tay sau khi chạm vào mèo con giúp tránh vi trùng. | 14 | lời dặn an toàn bắt buộc (ví dụ ba) | germs |
| 2 · People | Babies have more bones than grown-ups! (6) | Em bé có nhiều xương hơn người lớn đấy! | 10 | | bones (?) |
| 3 · Lay eggs | Most ducks lay eggs in the morning. (7) | Phần lớn vịt đẻ trứng vào buổi sáng. | 15 | | |
| 3 · Hatch | Chicks use a tiny beak tooth to hatch. (8) | Gà con có một chiếc răng nhỏ trên mỏ để phá vỏ trứng. | 14 | ví dụ một (q2) | beak (?) |
| 3 · Grow up | Chicks warm up under their mum. (6) *(đổi 26/11, chốt nguồn)* | Gà con chui vào dưới gà mẹ cho ấm. | 14 | | |
| 3 · Ducklings | Little turtles find the ocean on their own. (8) *(đổi 26/11, tester lô 3 NS4)* | Rùa con tự mình tìm đường ra biển. | 14 | ví dụ hai (#9/5 w2) | ocean |
| 4 · Like mum | Buffalo mums have horns, too. (5) *(đổi 26/11, tester lô 3 NS2, NS3)* | Trâu mẹ cũng có sừng đấy. | 11 | | horns (?) |
| 4 · Tadpole to frog | Most tadpoles eat plants, but frogs eat insects. (8) | Phần lớn nòng nọc ăn cây cỏ, còn ếch ăn côn trùng. | 14 | | insects |
| 4 · Caterpillar | This caterpillar sheds its skin as it grows. (8) *(đổi 26/11, Quyết định 37)* | Con sâu này lột da khi lớn dần. | 15 | | sheds |
| 4 · Butterfly | Cabbage white butterflies lay eggs one by one. (8) *(đổi 26/11, tester lô 3 NS1)* | Bướm cải trắng đẻ trứng từng quả một. | 13 | ví dụ ba (q3) | |
| 5 · Seed to seedling | Bean sprouts grow in just a few days. (8) *(đổi 26/11, chốt nguồn)* | Giá đỗ mọc lên chỉ trong vài ngày. | 15 | | |
| 5 · Flowers | Bean pods grow where the flowers were. (7) | Quả đậu mọc ra đúng chỗ bông hoa lúc trước. | 12 | ví dụ hai (q2) | |
| 5 · Fruit and seeds | Some bean pods grow longer than your arm. (8) | Có loại quả đậu dài hơn cả cánh tay em. | 14 | | |
| 5 · Grow old | Seeds from dry pods can be planted again. (8) | Những hạt trong quả khô có thể đem gieo lại. | 15 | gần ví dụ ba (vòng mới) | |
| 6 · Food | Cats can hardly taste sweet food. (6) *(đổi 26/11, chốt nguồn và sau tester lô 3)* | Loài mèo hầu như không nếm được vị ngọt. | 12 | | hardly |
| 6 · Water | Dogs curl their tongue back to drink. (7) *(đổi 26/11, chốt nguồn)* | Chú chó cong lưỡi về phía sau để uống nước. | 12 | | curl |
| 6 · Air | A cow breathes much slower than a mouse. (8) *(đổi 26/11, chốt nguồn)* | Con bò thở chậm hơn chú chuột rất nhiều. | 14 | | |
| 6 · People, too | Your breath has water in it. (6) | Trong hơi thở của em có nước đấy. | 12 | | |

**Lời dặn an toàn trong `fact`** (Quyết định 29: chỉ khi `_topic.md` hay ticket chủ đề buộc, tối đa một câu mỗi bài, nói bằng lý do): #7/3 Roots, #7/5 Flowers, #8/2 Kittens (Quyết định 37: giữ ba). #8/4 Caterpillar đổi sang sự thật tự nhiên (Quyết định 37). Không câu nào dùng khuôn "look, but never touch".

**Lệch Quyết định 21** (mang ý cần, chi tiết bất ngờ yếu): #8/1 Have young (ý chính ba, vòng đời). Thử thêm số tháng thì thành tuổi, ngoài phạm vi SK-053.

### 3. Bảng soát gần trùng

Soát với câu ví dụ từ vựng, ý chính, `fact` thẻ thưởng **của chính bài**, rồi với 158 `fact` lô 0–2 (grep `^fact.en:` 26/11) và giữa các câu lô 3. Không câu nào trùng chữ. Các cặp gần, giữ có lý do:

| Câu lô 3 | Câu gần | Kết |
| --- | --- | --- |
| #7/1 Root and shoot "Seeds soak up water, then sprout." | Từ `soil` "Seeds sprout in wet soil." | Chung hai chữ, khác ý (hạt hút nước trước). App không đọc câu ví dụ từ vựng |
| #7/3 Trunk "Bark is like a tree's skin." | Từ `tree_trunk` "Bark covers the tree trunk." | Chung hai chữ (bark, tree), khác ý (so với da). Câu thay đã sẵn |
| #7/3 Branches "Leaves are like kitchens that make food." | Ví dụ một "leaves help the tree make food" | Chung ba trên sáu chữ (đúng nửa); đây là câu duy nhất chủ đề cho phép |
| #7/4 Stem "Tree trunks are stems made of wood." | Ví dụ hai "a tree trunk is a big stem"; từ `stem` "The stem is green and thin." | Chung ba trên sáu chữ với ví dụ hai (tree, trunk, stem; đúng nửa), thêm chi tiết mới (gỗ). Không dùng "A tree trunk is a big, hard stem." (gần nguyên văn ví dụ hai) |
| #7/2 No light "Bean sprouts turn green in sunlight." · #8/5 Seed to seedling "Bean sprouts grow in just a few days." | nhau; thẻ giá đỗ "Bean sprouts grow from mung bean seeds." | Ba câu về giá đỗ ở hai chủ đề, ba ý khác nhau (màu, tốc độ, gốc hạt) |
| #7/5 Flowers "Not all flowers are safe to eat." | Lô 2 #6/6 "Some things look tasty but are not food." | Khác bài, khác vật; cùng là lời dặn có lý do |
| #7/7 Colours "Picked flowers lose water and soon wilt." | Từ `wilt` bài 2 "A dry plant will wilt and droop." | Chung "wilt", khác ý (hoa hái / cây thiếu nước) |
| #7/4 Look closely "… keep water in thick leaves." | Lô 1 #2/5 "A cactus keeps water inside, like a bottle." | Khác cây, khác chủ đề; câu thứ hai cùng ý trong cả bộ, không thêm câu thứ ba |
| #7/4 Bud, flower, fruit (ớt từ hoa) · #8/5 Flowers (quả đậu mọc đúng chỗ hoa) | nhau | Cùng một ý của mạch (hoa thành quả), khác cây, khác chủ đề; #8/5 là bài áp dụng |
| #7/5 Stems and leaves "Sugarcane stems come from a giant grass." | Thẻ mía "Sugar is made from sugarcane stems." | Chung "sugarcane stems"; khác ý. Cố ý không nói "ngọt", "đường" để không lộ thẻ |
| #7/5 Roots "Long ago, carrots were purple or yellow." | Từ `carrot` "A carrot is orange and crunchy." | Bổ sung, không trùng |
| #7/6 Round leaves "Indian almond fruits can float on the sea." · #7/3 Tree "Indian almond branches grow out like steps." | nhau; lô 1 #2/3 "Its big leaves turn red, then fall." | Ba câu về cây bàng ở ba bài, ba ý khác nhau |
| #7/7 Petals (sen nở ba ngày) | Lô 1 #2/5 "A lotus flower opens in the morning sun.", "Water rolls off a lotus leaf in drops."; lô 2 #5/2 "Lotus flowers open in summer, too." | Bốn câu về sen trong bộ, bốn ý khác nhau. Bản nháp "Rain rolls right off lotus leaves." trùng lô 1, đã bỏ |
| #7/7 Shapes "Young sunflowers follow the Sun across the sky." | Lô 1 #2/3 "Leaves turn to face the light." | Tránh khuôn "turn to face" (bản nháp dùng, đã đổi). Bản nháp "#7/2 Window plants lean toward the light" cũng bỏ vì cùng ý lô 1 |
| #7/7 No flowers "Young fern leaves are curled like a snail." | Thẻ dương xỉ "Ferns lived before the dinosaurs."; lô 1 #2/5 "Ferns are older than the dinosaurs." | Khác ý |
| #8/1 Born "Puppies start life with no teeth." | Thẻ chó "Newborn puppies cannot see or hear yet." | Cùng khuôn "chưa …", khác ý (răng). Không chữ "eyes" của câu q3 |
| #8/1 Grow "Puppies learn by playing with each other." | Từ `grow` "Puppies grow fast." | Bản nháp "Puppies need lots of sleep to grow." chung hai trên ba chữ với câu ví dụ, đã đổi |
| #8/2 Kittens (rửa tay) · #7/3 Roots (rửa tay) | nhau | Hai chủ đề, hai khuôn khác nhau (lý do trước / việc làm trước). Đều là lời dặn bắt buộc |
| #8/2 Milk (sữa đầu của nghé) | Lô 1 #1/2 "Baby dolphins drink milk under the water." | Khác ý |
| #8/3 Hatch "Chicks use a tiny beak tooth to hatch." | Lô 1 #1/3 "Chicks peck their way out of eggs." | Cùng cảnh nở; câu lô 3 thêm chi tiết mới (răng mổ vỏ), khác chữ |
| #8/3 Grow up "Chicks warm up under their mum." | Lô 1 #1/1 "A hen clucks to call chicks to food." | Khác ý (ủ ấm / gọi ăn). Bản nháp dùng đúng ý gà mẹ gọi con (trùng lô 1), đã đổi |
| #8/3 Lay eggs "Most ducks lay eggs in the morning." | Lô 2 #5/3 "Hens lay fewer eggs on short days."; ví dụ một "ducks lay eggs near the pond" | Khác con, khác ý với lô 2. Với ví dụ một: chung ba chữ liền "ducks lay eggs" (bốn trên bảy, dưới nửa của câu bảy từ; tester Góp ý 8), khác ý (giờ đẻ / chỗ đẻ). Giữ, để PM nếu muốn chặt hơn |
| #8/3 Ducklings "Little turtles find the ocean on their own." | Ví dụ hai "baby sea turtles crawl to the sea"; lô 0 #4/5 hai câu rùa biển; lô 1 #2/4 "Sea turtles swim up to breathe air." | Chung hai chữ với ví dụ hai (turtles, the). Bản trước "Baby sea turtles find the sea by themselves." chung năm trên tám từ (tester NS4), đã đổi. Khác ý các câu lô 0–1 |
| #8/4 Tadpole to frog (thức ăn đổi) | Lô 1 #1/4 "Tadpoles grow legs, then lose their tails."; #2/4 "Pond plants give tadpoles a place to hide." | Bản nháp "đuôi nòng nọc teo vào thân" gần câu #1/4, đã đổi |
| #8/4 Butterfly "Cabbage white butterflies lay eggs one by one." | Ví dụ ba "it lays eggs on cabbage"; từ `caterpillar` "This caterpillar eats cabbage leaves." | Chung hai chữ với ví dụ ba (lay, eggs), một chữ với câu ví dụ từ. Bản "hide eggs under leaves" trái ảnh (tester NS1), đã đổi |
| #8/4 Like mum "Buffalo mums have horns, too." | `fact` #8/2 Milk "A calf's first milk helps keep it healthy." (cùng ảnh); lô 1, lô 2 các câu trâu (bùn, răng, nhai lại, lông) | Khác ý: câu mới nói trâu mẹ có sừng (bé nhìn mẹ để biết nghé lớn lên trông thế nào; đúng ý ô). Bản "A buffalo calf drinks mum's milk for months." trùng ý ô Milk (tester NS2, NS3), đã đổi |
| #8/4 Caterpillar "This caterpillar sheds its skin as it grows." | Lô 2 #3/2 "Many caterpillars eat their own eggshell first."; thẻ bướm | Khác ý |
| #8/6 Water "Dogs curl their tongue back to drink." | Thẻ voi "An elephant sucks water into its trunk."; từ `drink` "The dog drinks water from a bowl." | Cùng chủ đề uống nước, khác con, khác cách; chung một chữ với câu ví dụ từ |
| #8/6 Air "A cow breathes much slower than a mouse." | Lô 2 #6/3 "A mouse's heart beats much faster than yours."; từ `breathe` "A dog breathes fast after running." | Đảo vế để không lặp khuôn "a mouse … much faster than"; khác cơ quan, khác ý |
| #8/1 Grow old "Old dogs often get grey faces." | Ví dụ một "the fur around the mouth turns grey"; từ `old` "The old dog sleeps in the sun." | Chung "grey" với ví dụ một, "old", "dog(s)" với câu ví dụ từ (dưới nửa); khác ý |
| #8/1 Plants, too "Big old trees keep growing every year." | Lô 1 #2/1 "Some bamboo grows a lot in one day." | Khác ý |
| #8/6 People "Your breath has water in it." | Lô 1 #2/1 "You breathe air, even when you sleep." | Bản nháp "You breathe even while you sleep." trùng ý, đã đổi |
| #8/6 Food "Cats can hardly taste sweet food." | Lô 1 #1/6 "A buffalo chews its food again and again." | Khác ý. Bản nháp "Buffaloes chew their food twice." trùng ý, đã đổi |
| #7/2 No water "Pots have holes to let extra water out." · #8/6 People "Your breath has water in it." | nhau; từ `water` bài 2 "Plants need water to grow." | Khác ý |

*Làm lại 26/11 theo tester lô 3 (Nên sửa 6): mọi dòng nay dùng chữ sau chốt nguồn và sau lượt sửa theo tester.*

Khuôn lặp trong một bài: #7/1 có hai câu so sánh kích cỡ (ô 2 "bigger than your head", ô 4 "taller than houses"), hai ô không liền nhau. #8/1 ô 1, 2 cùng mở đầu "Puppies", khác khuôn câu.

### 4. Bảng "ví dụ bắt buộc" và lời dặn an toàn của hai `_topic.md`

| Chỗ | Ví dụ | Xử lý | Ghi |
| --- | --- | --- | --- |
| #7/2 ô No water, ví dụ ba (bắt buộc, `_topic.md` misconception `more_water_is_better`) | "too much water is bad, too" | Không chuyển câu sửa; `fact` mang bằng chứng "Pots have holes to let extra water out." | PM chốt 26/11, Quyết định 33 (phương án b) |
| #7/1 ô Seeds, ví dụ ba (`_topic.md` An toàn) | "keep seeds out of noses and ears" | Bỏ | SK-051 tiêu chí chỉ buộc "không câu nào rủ bé cho hạt vào miệng, mũi, tai". PM chốt bỏ, Quyết định 34 |
| #7/3 ô Roots, ví dụ ba (SK-051 tiêu chí: có lời rửa tay, một lần) | "wash your hands after touching soil" | `fact`, kèm lý do | Quyết định 37: giữ |
| #7/3 ô Branches, ví dụ một (`_topic.md` cho phép một câu) | "leaves help the tree make food" | `fact` | Vẫn là câu duy nhất, không giải thích |
| #7/5 ô Flowers, ví dụ hai, ba (`_topic.md` An toàn) | "a grown-up cooks them", "eat only what a grown-up gives" | `fact` nói lý do ("Not all flowers are safe to eat."; *PM sửa chữ cũ 26/11 khi nghiệm thu*) | Giữ vì bài dạy "ta ăn hoa" |
| #7/7 ô Colours, ví dụ hai (ý chính ba; câu q3) | "look, but do not pick" | `fact` kèm lý do (ngoại lệ hai) | |
| #7/7 ô Colours, ví dụ ba (`_topic.md` An toàn) | "its stems have sharp thorns" | Bỏ (một ô một `fact`; ý chính ba ưu tiên) | PM chốt bỏ, Quyết định 35 |
| #7/2 ô Warmth, ví dụ một (`_topic.md` Thời tiết) | "farmers cover young plants on cold days" | Bỏ | Không câu nào cần |
| #8/2 ô Kittens, ví dụ ba (SK-053 tiêu chí: có lời rửa tay, một lần) | "wash your hands after petting them" | `fact`, kèm lý do | |
| #8/4 ô Caterpillar, ví dụ ba (SK-053 An toàn) | "look, but do not touch it" | Bỏ (PM chốt 26/11, Quyết định 37: SK-053 chỉ buộc "không rủ"). `fact` ô này là sự thật tự nhiên | Không câu nào rủ bé bắt, sờ sâu |
| #8/1 ô Plants, too, ví dụ ba (`_topic.md`: chỗ có chữ "chết") | "old plants die, seeds grow again" | Bỏ | Chủ đề nay chỉ còn "chết" ở bài 5 (ý chính ba, câu chính ô Grow old). Đã ghi ở `lon-len/_topic.md` An toàn |

### 5. Bảng hệ quả B4 (lô 3)

Ý bé cần mà trước chỉ ở `examples`, và chỗ mới. Căn cứ: tên ô, câu chính, `fact`, ảnh ô, hiểu biết đời thường (bài học lô 2 mục 1). Câu ví dụ từ vựng và ý chính (chỉ đọc ở Tổng kết) không là căn cứ; kệ Chơi chỉ ghi kèm. Ý chỉ ở giải thích, phản hồi (bé nghe sau khi chọn) không ghi.

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| #7/1 | Seeds (2) | hạt nào ra cây nấy | q5 (DOK 2) | Câu chính ô Big trees ("A big mango tree grows from a seed.") và gợi ý. Lưu ý: câu chính này có sẵn từ trước, nên q5 nghiêng về nhớ lại như trước |
| #7/1 | Shapes and sizes (1, 2) | đậu nhỏ, mít to | q2 (DOK 1), gợi ý q2 | Câu chính ô đó; ảnh ô 1 (đậu xanh), ô 2 (hạt mít) |
| #7/2 | No water (2) | tưới kịp cây tươi lại | q1 (DOK 1) | Câu chính ô What plants need, No water; bình tưới là đồ quen |
| #7/2 | No water (3) | quá nhiều nước cũng không tốt (bắt buộc) | q6 `more_water_is_better` (DOK 2) | Không chuyển câu sửa; `fact` mang **bằng chứng** "Pots have holes to let extra water out." (Quyết định 33); q6 vẫn phải suy, gợi ý "a pot that stays soaking wet" nối với câu đó |
| #7/2 | No light (1) | giá đỗ ủ trong tối | q5 (DOK 2); #7/3 w1 (DOK 1) | q5: suy từ màu nhợt (`fact` "Bean sprouts turn green in sunlight." không có chữ "dark"); w1: câu chính, tên ô "No light", ảnh giá đỗ, `fact` |
| #7/3 | Roots (3) | rửa tay sau khi sờ đất | An toàn bắt buộc | `fact` |
| #7/3 | Trunk (1) | vỏ bọc thân | q2 (DOK 1) | `fact` |
| #7/3 | Trunk (3) | cành mọc ra từ thân | q3 (DOK 1) | Câu chính ô Trunk, ảnh thân có cành toả ra |
| #7/3 | Trunk (2) | thân to, chắc | q5 (DOK 2) | So ảnh ba cây; gợi ý "rough bark"; `fact` ô Trunk |
| #7/3 | Branches (3) | chim làm tổ trên cành | lời nhắn bẫy Chơi | Kệ Chơi tự có lời nhắn (ghi kèm) |
| #7/4 | Bud, flower, fruit (1) | nụ nở thành hoa | q3 (DOK 1); *Lớn lên* 5 w1 (DOK 1) | q3: câu chính (nụ trước hoa), loại trừ; w1: câu chính và ảnh nụ bí của chính câu |
| #7/4 | Bud, flower, fruit (2) | hoa thành quả | q5 (DOK 2); #7/5 w1 (DOK 1) | `fact` (ớt bắt đầu từ hoa trắng) và câu chính; q5 vẫn áp sang xoài |
| #7/5 | Roots (1) | củ cải trắng là rễ | q4 (DOK 2) | So dáng củ cải với cà rốt (ảnh ô Roots), gợi ý "Think of where carrots grow."; thành suy luận thật |
| #7/5 | Roots (2) | cà rốt lớn dưới đất | gợi ý q1, giải thích q6 | Câu chính ("root") cùng câu chính #7/3 ("Roots hide under the ground.") |
| #7/5 | Stems and leaves (2) | mía là thân | q2 (DOK 1) | `fact` |
| #7/5 | Stems and leaves (3) | rau cải là lá | lựa chọn q3, q5; #7/6 w1 (DOK 1) | Ảnh lá to; loại trừ (cà rốt là rễ); câu chính "We eat some stems and leaves." |
| #7/5 | Flowers (2, 3) | người lớn nấu, người lớn đưa | An toàn | `fact` nói lý do |
| #7/5 | Fruits and seeds (1) | xoài là quả | q5 (DOK 2) | Câu q5 bài 4 (xoài mọc từ hoa), tên VI "quả xoài", nhóm Quả kệ Chơi bài 4 (ghi kèm) |
| #7/5 | Fruits and seeds (2) | lạc, đậu là hạt | q3 (DOK 1) | Loại trừ (cà rốt rễ, rau cải lá); tên VI "hạt lạc" |
| #7/6 | Round leaves (1) | lá bàng đỏ rồi rụng | q4 (DOK 2) | Câu chính #5/3 ("Indian almond leaves turn red in winter."), gợi ý "shape, not colour"; q4 vẫn nhận lá theo hình |
| #7/7 | Petals (3) | hoa đào cánh nhỏ, hồng | q4 (DOK 2) | Câu hỏi tự nói "pink"; câu chính ô Petals (sen hồng) |
| #7/7 | Colours (2) | ngắm, không hái | q3 (DOK 1) | `fact` mang lý do ("Picked flowers lose water and soon wilt."; ngoại lệ hai, một phần); gợi ý q3 đỡ thêm |
| #7/7 | Colours (3) | cành có gai | An toàn | Bỏ (Quyết định 35); không câu nào rủ bé chạm hoa giấy |
| #7/7 | No flowers (1) | dương xỉ ưa râm, ẩm | gợi ý q6 | Ảnh dương xỉ ở nền rừng; câu q6 dựa vào câu chính |
| #8/1 | Born (1) | chó con mới sinh mắt nhắm | q3 (DOK 1) | Hình câu q3 là chính ảnh ô Born (mắt nhắm rõ) |
| #8/1 | Have young (2) | con non bắt đầu vòng mới (ý chính ba) | Tổng kết | `fact` (ngoại lệ hai) |
| #8/1 | Grow old (1) | lông quanh mõm bạc | gợi ý q4; #8/2 w2 (DOK 1) | `fact` ("Old dogs often get grey faces."); ảnh mõm bạc |
| #8/1 | Plants, too (2, 4) | cây ra hạt mới; cây cũng có vòng đời | không câu nào | Không chuyển; bài 5 dạy. `fact` nói cây to già vẫn lớn |
| #8/2 | Milk (3) | nghé lớn thành trâu | q2 (DOK 1), q5 (DOK 2); #8/3 w2 (DOK 1) | Ảnh ô Milk (nghé bên trâu mẹ; cũng là hình q2), câu chính "grow up", chủ đề số một. Cố ý không đưa vào `fact` để q5 không thành nhớ lại |
| #8/2 | Kittens (3) | rửa tay sau khi chạm con vật | An toàn bắt buộc | `fact` |
| #8/2 | Kittens (1) | mèo con trông như mèo nhỏ | #8/4 q5 (DOK 2) | Câu chính ô Kittens ("A kitten grows into a cat."), câu chính #8/4 ô Like mum |
| #8/2 | People (2, 3) | em bé → trẻ em → người lớn | q4 (DOK 2) | Hình vẽ bốn người ô People, gợi ý "tallest" |
| #8/3 | Lay eggs (2) | rùa đẻ trứng trong cát | gợi ý q5 | Câu chính ô Lay eggs (rùa đẻ trứng), ảnh rùa con trên cát (kệ Chơi, ghi kèm), #1/3 |
| #8/3 | Hatch (1) | gà con mổ vỏ | q2 (DOK 1) | `fact`, ảnh |
| #8/3 | Hatch (3) | gà con bé xíu, chưa là gà mái | q6 `egg_hatches_adult` (DOK 2) | **Cố ý không chuyển** (Quyết định 26): câu chính, ảnh gà con nhỏ trong vỏ |
| #8/3 | Ducklings (2) | rùa biển con ra biển | #9/5 w2 (DOK 1) | `fact`; thêm dòng `>` ở `nui-song-va-bien/05` |
| #8/4 | Caterpillar (1) | sâu ăn lá cải | gợi ý q1, q3 | Ảnh sâu trên lá cải |
| #8/4 | Caterpillar (3) | không sờ sâu | An toàn | Bỏ (Quyết định 37); không câu nào rủ bé bắt, sờ sâu. `fact` ô này nay là "This caterpillar sheds its skin as it grows." |
| #8/4 | Butterfly (3) | bướm đẻ trứng trên lá cải | q3 (DOK 1) | `fact` (tên "cabbage white" · "bướm cải trắng" nối với lá cải); hình vòng có trứng trên lá cải |
| #8/4 | Butterfly (2) | bướm chui ra từ nhộng | #8/5 w2 (DOK 1) | Câu chính ô Butterfly, hình vòng (sâu, nhộng, bướm), câu q4 bài 4 |
| #8/4 | Frog (2) | nòng nọc mọc chân | gợi ý q2 | Hình vòng ếch (nòng nọc mọc chân) |
| #8/5 | Flowers (2) | hoa đậu thành quả đậu | q2 (DOK 1) | `fact` |
| #8/5 | Grow old (1) | thân, quả khô ngả nâu | q3 (DOK 1); #8/6 w1 (DOK 1) | Ảnh ô Grow old (cũng là hình hai câu), câu chính |
| #8/5 | Fruit and seeds (2) | cà chua có hạt | gợi ý q6 | Câu chính #7/5 ô Fruits and seeds; cà chua bổ đôi ở kệ Chơi (ghi kèm) |
| #8/6 | Food (1, 2) | trâu ăn cỏ, mèo ăn cá | q4 (DOK 2) | Ảnh trâu gặm cỏ, câu chính Food, Water; mèo bắt chuột là hiểu biết đời thường |
| #8/6 | People, too (1–3) | em ăn, uống, thở | q5 (DOK 2) | Câu chính ô đó ("the same things") nối ba câu chính trước |

**Câu Khởi động trỏ sang #7, #8** (grep `recall_from.lesson: (cay-quanh-em|lon-len)/`, mười tám câu):

| Câu | Trỏ tới | Căn cứ sau lô 3 |
| --- | --- | --- |
| #7/2 w2 "Which one can grow into a plant?" | #7/1 | Câu chính ô Seeds, ảnh đậu xanh |
| #7/3 w1 "Bean sprouts grow green in the dark." | #7/2 | Câu chính, tên ô No light, ảnh giá đỗ, `fact` ô đó |
| #7/4 w1 "Which part holds up the branches?" | #7/3 | Câu chính ô Trunk |
| #7/5 w1 "What comes after the flower?" | #7/4 | Câu chính ô Bud, flower, fruit; `fact` ô đó |
| #7/6 w1 "Which one do we eat the leaves of?" | #7/5 | Loại trừ (cà rốt là rễ), ảnh lá rau cải, câu chính ô Stems and leaves |
| #7/6 w2 "An Indian almond tree is a plant." | #7/3 | Câu chính ô A tree is a plant |
| #7/7 w1 "Which leaf has lots of tiny leaves?" | #7/6 | Câu chính ô Tiny leaves |
| #7/7 w2 "Roots grow at the top of a tree." | #7/3 | Câu chính ô Roots |
| #8/1 w2 "A big mango tree grew from a seed." | #7/1 | Câu chính ô Big trees |
| #8/2 w2 "Which dog is old?" | #8/1 | Ảnh mõm bạc, câu chính, `fact` ô Grow old |
| #8/3 w2 "Which baby grows into a buffalo?" | #8/2 | Ảnh ô Milk (nghé bên trâu mẹ), chủ đề số một |
| #8/4 w2 "What hatches from a duck egg?" | #8/3 | Câu chính ô Ducklings |
| #8/5 w1 "A bud opens into a flower." | #7/4 | Câu chính ô Bud, flower, fruit; ảnh nụ bí của chính câu |
| #8/5 w2 "What comes out of a chrysalis?" | #8/4 | Câu chính ô Butterfly, hình vòng, câu q4 bài 4 |
| #8/6 w1 "Old bean plants dry and turn brown." | #8/5 | Ảnh ô Grow old (cũng là hình câu này) |
| #8/6 w2 "An old dog was born old." | #8/1 | Câu chính ô Born, Grow old |
| #10/1 w2 "A plant by a sunny window grows well." | #7/2 | Câu chính ô What plants need |
| #9/5 w2 "Baby sea turtles crawl to the sea." | #8/3 | `fact` ô Ducklings; dòng `>` mới ở bài #9/5 |

Không câu Khởi động nào cần viết lại.

### 6. Thời lượng giọng đầu (ước lượng, chưa có clip)

VI 0,35 giây mỗi âm tiết, EN 0,4 giây mỗi từ, cộng 0,4 giây mỗi đoạn (tên ô, từng câu của câu chính, `fact`). **Trang VI dài nhất khoảng 9,7 giây** (#8/5 Grow old, câu chính hai câu), rồi 9,3 (#7/4 Bud, flower, fruit; #8/3 Grow up; #8/4 Frog); không trang nào quá mười giây. *(Cập nhật sau chốt nguồn 26/11.)* EN dài nhất khoảng 8,4 giây.

| Bài | Trang (VI, giây) | EN dài nhất |
| --- | --- | --- |
| #7/1 | Seeds 6,8 · Shapes 8,2 · Root 7,5 · Big trees 8,6 | 8,4 |
| #7/2 | Needs 7,9 · No water 6,8 · No light 7,9 · Warmth 7,5 | 7,6 |
| #7/3 | Tree 8,2 · Roots 7,5 · Trunk 7,2 · Branches 8,2 | 8,4 |
| #7/4 | Parts 8,6 · Stem 6,8 · Look 8,2 · Bud, flower, fruit 9,3 | 8,0 |
| #7/5 | Roots 6,8 · Stems and leaves 8,9 · Flowers 6,8 · Fruits 8,6 | 8,4 |
| #7/6 | Long 7,5 · Round 6,5 · Strips 7,9 · Tiny 8,6 | 8,0 |
| #7/7 | Petals 7,5 · Shapes 7,9 · Colours 6,8 · No flowers 7,9 | 7,6 |
| #8/1 | Born 7,5 · Grow 8,2 · Have young 8,9 · Grow old 7,2 · Plants 6,8 | 7,6 |
| #8/2 | Mum gives birth 8,9 · Milk 8,6 · Kittens 8,2 · People 7,5 | 8,4 |
| #8/3 | Lay eggs 8,2 · Hatch 8,6 · Grow up 9,3 · Ducklings 7,9 | 8,0 |
| #8/4 | Like mum 6,5 · Frog 9,3 · Caterpillar 8,6 · Butterfly 7,5 | 8,0 |
| #8/5 | Seedling 7,2 · Flowers 6,8 · Pods 7,5 · Grow old 9,7 | 8,4 |
| #8/6 | Food 8,2 · Water 7,2 · Air 8,2 · People 7,9 | 7,2 |

Nếu số thật cao hơn ước lượng như lô 1 (cộng khoảng hai giây), các trang 9,3 tới 9,7 giây vẫn dưới mười hai; phiên chính đo và báo.

### 7. Chữ nên nghe

**Clip cần sinh:** 53 `fact` × EN, VI = 106 clip. Không đổi câu chính, câu hỏi, gợi ý nào.

**VI** (VieNeu):
- Đã thêm chữ dẫn trước danh từ một tiếng đầu câu ("Những hạt giống", "Lớp vỏ cây", "Lưỡi của chú chó", "Loài mèo", "Trong đất", "Trong cây xanh"). Vẫn nên nghe đầu câu: "Rửa tay" (#8/2), "Thân mía" (#7/5), "Cành bàng" (#7/3), "Gà con" (#8/3 hai câu; lô 1 từng nghe "già con").
- Chữ dễ đọc sai: "tí hon", "hạt cọ", "vũ trụ", "ánh đèn", "chiếm", "giá đỗ", "vi trùng" (hai câu), "bậc thang", "làn da", "căn bếp", "trữ nước", "lá mọng", "quả ớt", "khổng lồ", "cuộn lại", "nổi trên mặt biển", "ngọn", "hòn đảo", "bông sen", "xoay theo", "mau héo", "dương xỉ", "con ốc", "cái răng", "bạc lông", "bạc tóc", "chỗ bú", "ngụm sữa", "nghé con" (hai câu), "xương", "trên mỏ", "phá vỏ", "dưới cánh", "rùa biển con", "tiếng kêu", "nòng nọc", "côn trùng", "ngứa da", "bướm cải trắng", "mặt dưới lá", "gieo lại", "cánh tay", "không hề nếm", "múc nước", "cái thìa", "hơi thở".
- Câu có dấu chấm than: #8/2 People ("đấy!").

**EN** (Kokoro): "palm", "soak", "sprout" (ba câu), "lamps", "sunlight", "Indian almond" (hai câu), "germs" (hai câu), "bark", "kitchens", "o'clock", "chillies", "carrots", "sugarcane", "giant", "rolled", "float", "coconut palms", "faraway", "lotus", "sunflowers", "wilt", "curled", "puppies", "grey", "piglet", "favourite", "calf's", "calves", "kittens", "grown-ups", "beak tooth", "themselves", "tadpoles", "insects", "itch", "cabbage white", "pods", "scoops", "breathe".

### 8. Còn chưa chắc · câu hỏi cho PM

1. **`more_water_is_better` (#7/2 q6), ví dụ bắt buộc duy nhất của `cay-quanh-em/_topic.md`.** Từ lô 3 Học không còn bằng chứng nào cho "quá nhiều nước cũng không tốt". Khác lô 2 (`winter_means_snow` có ảnh phố không tuyết, `touch_only_hands` có ảnh bàn chân trần). Phương án:
   - (a) giữ như đã soạn (Quyết định 26): q6 thành câu bắt quan niệm sai thuần, ý đúng dạy ở giải thích và thẻ Tổng kết;
   - (b) đổi `fact` ô No water sang một bằng chứng, không phải câu sửa: "Pots have holes so extra water drains out." (tám từ, chữ in mười bốn) · "Chậu cây có lỗ để nước thừa chảy ra." Q6 vẫn phải suy (nước thừa phải thoát ra, vậy nhiều nước chưa chắc tốt). Cần nguồn (extension về lỗ thoát nước chậu) và ghi ngoại lệ Quyết định 26;
   - (c) `fact` nói thẳng câu sửa ("Too much water can make plants weak."): q6 thành nhớ lại, như *Bắc Cực*, *Nam Cực* lô 0.

   Content-editor đề xuất **(b)**: câu q6 DOK 2 cần ít nhất một bằng chứng ở Học, mà câu chính và ảnh ô này không đổi được. PM chọn trước lượt TTS để khỏi sinh clip hai lần.
2. **Lời dặn "đừng nhét hạt vào mũi, vào tai" (#7/1 ô Seeds)** không còn được đọc. Content-editor xếp là không bắt buộc (SK-051 chỉ buộc "không rủ"). Nếu PM muốn giữ: đổi `fact` ô Seeds sang "Seeds can get stuck in noses and ears." (tám từ, chữ in mười ba) · "Hạt có thể mắc kẹt trong mũi, trong tai." (lời dặn nói bằng lý do; câu an toàn duy nhất bài 1).
3. **Lời dặn "cành hoa giấy có gai" (#7/7 ô Colours)** không còn được đọc. Phương án: (a) bỏ (đề xuất; ảnh hoa giấy, không câu nào rủ bé chạm); (b) đổi `fact` ô Colours sang "Bougainvillea has thorns, so leave its flowers." (bảy từ) · "Hoa giấy có gai, nên em để hoa trên cây nhé.": giữ được cả gai lẫn "không hái", nhưng lý do "không hái" chỉ đúng với hoa có gai, câu q3 ("We pick the flowers we see in parks.") nói hoa nói chung.
4. **Nguồn:** chưa mở link nào; nhiều link đoán. Câu dễ yếu ở đầu `SK-070-lo3-nguon.md`. Mỗi câu có câu thay đã đếm từ.
5. **Chuyên môn xem:** "Most of a green plant is water." (#7/2; cây thân thảo; tester xem câu có đẩy bé về "tưới càng nhiều càng tốt" không, nếu có thì dùng câu thay hoặc phương án b câu hỏi 1); "Banana stems are made of rolled leaves." (bẹ lá); "Buffalo mums and calves know each other's calls." (nghiên cứu nói bò); "A calf's first milk helps keep it healthy." (nguồn nói bê); "Seeds from dry pods can be planted again." (#8/5; gần bằng chứng câu q6 `seeds_not_from_plants`, cạnh câu chính ô Fruit and seeds; câu thay sẵn); "Cabbage white butterflies hide eggs under leaves." (nếu nguồn nói cả mặt trên).
6. **Tên thẻ bướm:** `fact` #8/4 ô Butterfly dùng tên "cabbage white" · "bướm cải trắng" (tên thẻ thưởng, `_topic.md` còn `[CẦN KIỂM]` "Cabbage white" hay "Small white"). Nếu đổi tên thẻ, `fact` đổi sang câu thay "This butterfly lays tiny eggs on cabbage.".
7. **Ảnh (luật 7, chưa mở được ảnh Commons):** #7/3 ô A tree is a plant nói cành bàng toả tầng; designer xem ảnh `explore_tree` có thấy không (nếu không, dùng câu thay "Indian almond trees often grow near the sea.", ảnh chụp ở bãi biển). Các ô khác ghi dòng `>` khi câu nói điều ảnh không thấy.
8. **SK-071 bước 2** (sửa khay #7, #8) chưa mở; lô 3 không sửa khối `### tray`, bảng hệ quả không lấy kệ Chơi làm căn cứ duy nhất.
9. `validate`: chưa chạy. Phiên chính chạy cho #7, #8 và ba file lượt sửa đầu.

### Quyết định PM trước TTS lô 3 (26/11)

PM chốt theo chế độ auto (Duy 17/11, 22/11). Không mục nào là quyết định của Duy: cả năm mục là luật soạn `fact` trong phạm vi SK-070, không đụng giá, pháp lý, phạm vi sản phẩm hay chốt thiết kế. Căn cứ: Quyết định 21, 26, 29, 30; SK-051 và SK-053 tiêu chí An toàn; hai `_topic.md` mục An toàn; G1.

33. **`more_water_is_better` (#7/2 q6): chọn (b).** Đổi `fact` ô No water (`explore_wilt`) thành "Pots have holes so extra water drains out." · "Chậu cây có lỗ để nước thừa chảy ra."
   - Lý do: câu q6 là DOK 2 nên cần ít nhất một bằng chứng ở Học. Câu chính và ảnh ô này chỉ nói chuyện thiếu nước, không đổi được. Câu (b) cho bé một bằng chứng để suy ("nước thừa phải thoát ra"), không nói mệnh đề sửa. Câu này nối thẳng với gợi ý q6 ("a pot that stays soaking wet") và với ảnh chậu đất nung của ô.
   - Không chọn (a): q6 sẽ thành câu bắt quan niệm sai thuần, ý đúng chỉ dạy sau khi bé đã trả lời. Không chọn (c): q6 thành nhớ lại, trái Quyết định 26.
   - Bỏ câu cũ "Most of a green plant is water.". Câu này có thể đẩy bé về phía "tưới càng nhiều càng tốt" (content-editor mục 8 câu hỏi 5), nên câu hỏi 5 về câu này cũng hết.
   - **Bổ sung Quyết định 26:** khi câu chính, tên ô và ảnh ô đều không mang được bằng chứng, `fact` được mang **bằng chứng**, không bao giờ mang **mệnh đề sửa**. Dòng `>` ở ô ghi rõ đây là ngoại lệ theo Quyết định 33. Các ô `winter_means_snow`, `touch_only_hands`, `egg_hatches_adult` vẫn giữ như đã soạn.
   - Điều kiện: nguồn mở được (extension hay tổ chức làm vườn, về lỗ thoát nước chậu). Soát Quyết định 30: nếu "extra" và "drains" đều ngoài Starters/Movers (hai từ) thì viết lại, giữ ý "nước thừa thoát ra", tối đa tám từ, không chữ "too much", "weak", "bad". Ảnh chậu không thấy lỗ thì ghi dòng `>` luật 7.
34. **Lời dặn "đừng nhét hạt vào mũi, tai" (#7/1 ô Seeds): bỏ, giữ `fact` "Each seed has a tiny baby plant inside."** SK-051 chỉ buộc "không câu nào rủ bé cho hạt vào miệng, mũi, tai" và bài vẫn đạt. Quyết định 29 chỉ cho lời dặn vào `fact` khi lời dặn đó là bắt buộc. G1 cũng nghiêng về sự thật tự nhiên.
35. **Lời dặn "cành hoa giấy có gai" (#7/7 ô Colours): bỏ (phương án a), giữ `fact` "Picked flowers wilt fast, so leave them growing."** Không câu nào rủ bé chạm hoa giấy, và `_topic.md` đã ghi hoa giấy chỉ để nhìn. Không chọn (b), vì lý do "có gai nên đừng hái" chỉ đúng với hoa có gai, trong khi câu q3 nói về hoa nói chung.
36. **#8/1 ô Have young lệch Quyết định 21: chấp nhận**, giống ba câu lệch của lô 2. Câu mang ý chính ba (vòng mới) mà trước đó chỉ có ở `examples` (ngoại lệ hai). Content-editor đã thử thêm chi tiết bất ngờ, nhưng câu mới nói về tuổi, ngoài phạm vi SK-053.
37. **Bốn lời dặn an toàn trong `fact`: giữ ba, đổi một.** Thước đo là Quyết định 29: lời dặn chỉ vào `fact` khi ticket chủ đề hoặc `_topic.md` **buộc** có, câu chính chưa mang, và tối đa một câu mỗi bài. G1 nói về bài, không cấm một lời dặn trong bài (tiền lệ ở Quyết định 29).
   - **#7/3 Roots "Soil can have germs, so wash your hands.": giữ.** SK-051 tiêu chí buộc "có lời rửa tay sau khi sờ đất".
   - **#7/5 Flowers "Many flowers are not safe to eat.": giữ.** Ô này dạy "ta ăn hoa" (câu chính súp lơ), nên cần một câu đối trọng để giữ tiêu chí SK-051 "không câu nào rủ bé ăn hoa lạ". `_topic.md` cũng ghi rau quả bài 5 "luôn là món người lớn nấu, người lớn đưa".
   - **#8/2 Kittens "Washing hands after touching kittens keeps germs away.": giữ.** SK-053 tiêu chí buộc "có lời rửa tay sau khi chạm con vật".
   - **#8/4 Caterpillar "Some caterpillars have hairs that make skin itch.": đổi sang một sự thật tự nhiên.** SK-053 chỉ buộc "không câu nào rủ bé sờ sâu", tức là cùng mức với lời dặn hạt ở Quyết định 34. Câu này còn nói về loài sâu không có trong ảnh (sâu bướm cải trắng xanh, nhẵn, không lông) và lệch quy ước "con sâu này" của chủ đề.
   - Hướng đề xuất cho câu mới: sâu lớn lên bằng cách lột da, hợp chủ đề *Lớn lên*, ví dụ "Caterpillars shed their skin as they grow.". Content-editor chốt câu theo năm điều kiện:
     - tối đa tám từ, tối đa một từ ngoài Starters/Movers;
     - đúng với mọi sâu bướm, hoặc nói "this caterpillar";
     - khớp ảnh sâu xanh trên lá cải;
     - không nói ý sửa của q6 ("A baby animal always looks like its parents.");
     - không trùng "Many caterpillars eat their own eggshell first." (#3/2) hay thẻ "Butterflies taste food with their feet.".
   - Câu "Picked flowers wilt fast, so leave them growing." (#7/7) mang ý chính ba (ngoại lệ hai). Đây không phải lời dặn an toàn, nên không tính vào luật này.

**Việc content-editor làm trước lượt TTS lô 3:**
1. **#7/2 `explore_wilt`** (`cay-quanh-em/02-cay-can-gi-de-lon.md`):
   - thay `fact.en` / `fact.vi` theo Quyết định 33;
   - thêm dòng `[CẦN KIỂM]` có nguồn mở được;
   - sửa dòng `>` dưới ô (`:144`), dòng `>` đầu mục Học, dòng `>` câu q6 (`:528`: bằng chứng nay ở `fact` ô No water) và ghi chú misconception ở `cay-quanh-em/_topic.md`.
2. **#8/4 `explore_caterpillar`** (`lon-len/04-con-vat-doi-hinh-dang.md`):
   - thay `fact` theo Quyết định 37, kèm dòng `[CẦN KIỂM]`;
   - sửa các dòng `>` `:107`, `:173`, `:184`;
   - sửa `lon-len/_topic.md:404`, ghi lời dặn sâu bỏ, vẫn giữ "không câu nào rủ bé sờ sâu".
3. **`cay-quanh-em/_topic.md:422` (hạt) và `:424` (gai):** đổi "chờ PM" thành "PM chốt bỏ 26/11, Quyết định 34" và "…Quyết định 35".
4. **Bàn giao:**
   - cập nhật bảng `fact` (mục 2), bảng hệ quả B4 (mục 5) và `SK-070-lo3-nguon.md` cho hai câu mới;
   - dòng B4 "#8/4 Caterpillar (3) không sờ sâu" ghi lại thành: bỏ, không câu nào rủ;
   - đo lại số từ, chữ in và thời lượng VI của hai trang.

   Số clip không đổi: vẫn 53 `fact` × 2 = 106.
5. **Không đổi:** 51 câu `fact` còn lại, mọi câu chính, câu hỏi, gợi ý.

Tester lô 3 kiểm thêm ba việc:
- câu mới ô No water không nói mệnh đề sửa và q6 vẫn phải suy;
- câu mới ô Caterpillar khớp ảnh;
- `rg -n "noses|thorn|itch" content/explorer/{cay-quanh-em,lon-len}` không còn ở `fact`.

### Chốt nguồn lô 3 (26/11)

Content-editor (nháp AI). Làm bốn việc PM ở "Quyết định PM trước TTS lô 3" (33–37) và chốt 53 dòng `[CẦN KIỂM]` theo kết quả agent web (scratchpad phiên chính: `sk070-lo3-nguon-1.md`, `sk070-lo3-nguon-2.md`, `sk070-lo3-tet-nguon.md`). Mỗi dòng nay ghi "Nguồn (đã mở 26/11)", tên trang, link cuối, câu trích. `docs/backlog/SK-070-lo3-nguon.md` viết lại thành bảng chốt (chỉ link đã mở). Bảng `fact` (mục 2), bảng "ví dụ bắt buộc" (mục 4), bảng hệ quả (mục 5) và bảng thời lượng (mục 6) của "Content-editor lô 3" đã sửa theo. Không chạy lệnh, không commit.

**Kết quả:** 38 khớp không đổi; 1 giữ câu, ghi chữ nới (7/4 `explore_parts`, "tiny"); **14 đổi câu**; còn **1 đỡ một phần** (8/4 `explore_like`).

**Câu đổi** (mỗi câu đã soát lại: EN tối đa tám từ; chữ in tối đa mười lăm; khay Chơi; không chữ khoá câu DOK 2; Quyết định 26, 29, 30, 33, 37; không trùng lô 0–2 và trong lô; VI dưới mười giây)

| id | Cũ | Mới (EN · VI) | Chữ in | VI (giây) | Lý do |
| --- | --- | --- | --- | --- | --- |
| 7/2 `explore_wilt` | Most of a green plant is water. | Pots have holes to let extra water out. (8) · Chậu cây có lỗ để nước thừa chảy ra. | 14 | 6,8 | Quyết định 33 (bằng chứng cho q6, không câu sửa). Bản PM "… drains out." có hai từ ngoài Starters/Movers (extra, drains), viết lại "let … out". Illinois Extension, RHS |
| 7/2 `explore_dark` | Bean sprouts slowly turn green in sunlight. | Bean sprouts turn green in sunlight. (6) · Ra chỗ có nắng, giá đỗ chuyển xanh. | 13 | 7,9 | "slowly" không có nguồn (vài giờ) |
| 7/4 `explore_stem` | Every tree trunk was once a soft stem. | Tree trunks are stems made of wood. (7) · Thân cây to là một loại thân làm bằng gỗ. | 14 | 6,8 | Đỡ một phần. Không dùng câu thay agent "A tree trunk is a big, hard stem." vì gần nguyên văn ví dụ hai. NC State, Science Learning Hub |
| 7/5 `explore_eat_flowers` | Many flowers are not safe to eat. | Not all flowers are safe to eat. (7) · Không phải hoa nào cũng ăn được. | 14 | 6,8 | Nguồn nói "not all", "some" |
| 7/7 `explore_bougainvillea` | Picked flowers wilt fast, so leave them growing. | Picked flowers lose water and soon wilt. (7) · Hoa bị hái mất nước nên mau héo. | 13 | 6,8 | Vế lời khuyên không nguồn. Câu q3 nay dựa vào lý do (hái thì héo) và gợi ý; dòng `>` q3 đã sửa |
| 8/1 `explore_old` | Old dogs go grey, just like people do. | Old dogs often get grey faces. (6) · Chó già thường bạc lông ở mặt. | 12 | 7,2 | Vế "giống người" chỉ Hill's đỡ. Không dùng "around the mouth" (gần nguyên văn ví dụ một) |
| 8/1 `explore_plants_too` | Old trees can still grow fruit and seeds. | Big old trees keep growing every year. (7) · Cây to già vẫn lớn thêm mỗi năm. | 12 | 6,8 | Không đỡ: nguồn nói sức ra hạt giảm ở cây già. Stephenson 2014 (*Nature*), Science News |
| 8/3 `explore_grow` | Chicks warm up under their mum's wings. | Chicks warm up under their mum. (6) · Gà con chui vào dưới gà mẹ cho ấm. | 14 | 9,3 | Nguồn nói "under the hen", không nói cánh |
| 8/4 `explore_like` | Buffalo mums and calves know each other's calls. | A buffalo calf drinks mum's milk for months. (8) · Nghé con bú sữa trâu mẹ trong nhiều tháng. | 14 | 7,9 | Không có nguồn ở trâu; phương án "Cow mums …" lệch ảnh trâu. Câu mới khớp ảnh nghé đang bú. **Mới một tổ chức (FAO): cần nguồn hai** |
| 8/4 `explore_caterpillar` | Some caterpillars have hairs that make skin itch. | This caterpillar sheds its skin as it grows. (8) · Con sâu này lột da khi lớn dần. | 15 | 8,6 | Quyết định 37. Viết "this caterpillar" theo quy ước chủ đề (nguồn một nói riêng *Pieris rapae*). Animal Diversity Web, Florida Museum |
| 8/5 `explore_seedling` | Bean seeds can sprout in just two days. | Bean sprouts grow in just a few days. (8) · Giá đỗ mọc lên chỉ trong vài ngày. | 15 | 7,2 | Không đỡ (nguồn ghi 3–7 ngày). Khác ý 7/2 (màu) và thẻ giá đỗ (từ hạt đậu xanh) |
| 8/6 `explore_food` | Cats cannot taste sweet food at all. | Cats cannot taste sweet food. (5) · Loài mèo không nếm được vị ngọt. | 11 | 7,5 | "at all" mạnh hơn nguồn |
| 8/6 `explore_water` | A dog's tongue scoops water like a spoon. | Dogs curl their tongue back to drink. (7) · Chú chó cong lưỡi về phía sau để uống nước. | 12 | 7,2 | Không đỡ, dễ hiểu sai (chó kéo cột nước, không múc) |
| 8/6 `explore_air` | Small animals breathe faster than big ones. | A cow breathes much slower than a mouse. (8) · Con bò thở chậm hơn chú chuột rất nhiều. | 14 | 8,2 | Đỡ một phần. Đảo vế so với đề xuất agent để khỏi lặp khuôn "a mouse … much faster than" của `fact` lô 2 #6/3 |

**Bảng hệ quả làm lại cho các ô đổi:** chỉ ba dòng đổi căn cứ (đã sửa ở mục 5): #7/2 No water (3) (q6 nay có bằng chứng ở `fact`), #7/7 Colours (2) (q3 dựa vào lý do và gợi ý), #8/4 Caterpillar (3) (lời dặn bỏ). #8/1 Grow old vẫn mang ý ví dụ một (gợi ý q4, #8/2 w2). Các ô còn lại không có câu nào cần ý cũ. Câu q5 #8/1 ("Which plant is old?"): `fact` mới ô Plants, too không thêm đường tắt (câu chính đã nối "to" với "già").

**Lượt sửa đầu, 5/5 `explore_tet`:** thêm vào dòng `[CẦN KIỂM]` hai nguồn mới, cả hai yếu (bài tạp chí nhóm ĐH Cần Thơ chỉ gọi tên "Mai vàng 5 cánh"; nhãn tiêu bản Bishop Museum "petals 5"). Flora of China nay trả 403. Vẫn "đỡ một phần", giữ "usually".

**Ghi chú khác (không đổi câu):** 7/3 `explore_tree` link NParks đúng là `3/1/3181`. Các câu giữ, có chữ nới ghi trong dòng `>`: 7/1 jackfruit ("to hơn đầu em" suy từ dài năm mươi xăng-ti-mét), 7/4 parts ("tiny"), 7/6 banana ("rolled leaves" thay bẹ lá), 7/5 eat_fruits (có giống chín vàng), 7/7 sunflower (hai báo khoa học tường thuật bài *Science*), 8/3 ducklings ("by themselves" suy từ hai trang).

**Ghi chú cập nhật các file:** dòng `>` đầu Học, dưới ô và dưới câu q6 ở `cay-quanh-em/02`. Ghi chú misconception và An toàn ở `cay-quanh-em/_topic.md`: hạt (Quyết định 34), gai (Quyết định 35). Dòng `>` đầu Học, dòng `>` dưới ô Caterpillar ở `lon-len/04`. Mục An toàn ở `lon-len/_topic.md` (Quyết định 37).

**Chữ nên nghe, cập nhật mục 7:**
- VI thêm: "chậu cây", "nước thừa", "làm bằng gỗ", "không phải hoa nào", "mất nước", "bạc lông ở mặt", "lớn thêm mỗi năm", "chui vào dưới gà mẹ", "nghé con bú sữa trâu mẹ", "lột da", "giá đỗ mọc lên", "cong lưỡi", "con bò", "chậm hơn".
- VI bỏ (không còn trong `fact`): "chiếm", "bạc tóc", "múc nước", "cái thìa", "ngứa da", "tiếng kêu", "dưới cánh", "không hề", "hai ngày".
- EN thêm: "holes", "extra", "wood", "faces", "sheds", "calf", "mum's", "curl", "slower".
- EN bỏ: "germs" ở #8/4 (vẫn còn ở #7/3, #8/2), "itch", "scoops", "calls", "each other's".

**Còn mở cho phiên chính, PM:**
1. 8/4 `explore_like` "A buffalo calf drinks mum's milk for months." mới có một tổ chức (FAO, "suck their dams … to about four months of age"). Agent web tìm nguồn hai (tìm "water buffalo calf weaning age"). Không có thì PM chọn: giữ "đỡ một phần" như 5/5 Tet, hoặc dùng "Cow mums and calves know each other's calls." (lệch ảnh trâu, hai nguồn cùng một nhóm tác giả).
2. 7/3 `explore_tree`: designer xem ảnh Commons có thấy cành bàng toả tầng.
3. Số clip không đổi: 53 `fact` × 2 = 106.

## Phiên chính: đóng gói và chạy thử lô 3 (26/11)

- **Mở link:** hai agent web mở link của 53 câu. #7: 24 đỡ đủ, 4 đỡ một phần; câu dự phòng ô No water đỡ đủ (Illinois Extension, RHS). #8: 19 đỡ đủ, 2 đỡ một phần, 4 không đỡ; câu sâu lột da mới đỡ đủ (ADW *Pieris rapae*, Florida Museum). Kết quả có trích nguyên văn ở scratchpad `sk070-lo3-nguon-1.md`, `-2.md`. Hoa mai #5/5 có thêm hai nguồn yếu (bài tạp chí nhóm ĐH Cần Thơ, nhãn tiêu bản Bishop Museum), ghi ở `sk070-lo3-tet-nguon.md`. Câu nghé bú sữa #8/4 có nguồn hai ADW *Bubalus bubalis* ("Females nurse their calves from 6 to 9 months."); dòng trong bài chưa cập nhật (tester NS2).
- PM chốt Quyết định 33–37 trước TTS. Content-editor chốt nguồn: 14 câu đổi.
- `validate content`: 0 lỗi, 152 cảnh báo cũ. TTS `cay-quanh-em`, `lon-len`: exit 0. Whisper vẫn nghe lệch "mọng" → "mỏng" và "nghé … trâu" → "nghẽ … châu". Build gói exit 0, `check-pack` OK. Bản Release build OK (chưa cài máy thật).
- **Chạy thử một lần trên iPhone 16** (bản Debug, gói mới; ảnh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l3-shots/`). Simulator kẹt lúc khởi động lần đầu (`simctl install` treo), nên tắt rồi khởi động lại một lần; sau đó chạy bình thường, xong thì tắt.
  - #8 bài 1 *Vật sống nào cũng có vòng đời*, Cả hai:
    - Trang 1/6 *Sinh ra*: ảnh chụp lúc nút còn khoá, thấy loa và dải "đang nghe" (`01-…`).
    - Trang 2/6, khi còn khoá: vuốt từ bong bóng → **đứng yên** (`02-…`). Sau khi nghe xong, nút → mở.
    - Trang 3/6 và 4/6 hiện `fact` đúng chữ, trong đó có câu đã đổi "Old dogs often get grey faces." (khớp ảnh chó mặt bạc) (`03-…`, `04-…`).
  - Chế độ chỉ Tiếng Việt, #5 bài 2 (rà lô 2):
    - Câu q2 mới "Hoa sen mọc ở đâu?" và phản hồi "cái ao" hiện đúng (`05-…`).
    - Màn Học trang 1/5 hiện `fact` VI "Mình đang mùa hè thì nước Úc đang mùa đông.", không có chip VI; vuốt từ bong bóng khi còn khoá → đứng yên (`06-…`, `07-…`).
    - Nhãn "Did you know?" vẫn là tiếng Anh: đây là câu chữ khung đang chờ Duy (A/B/C).
    - Sau lượt thử, chế độ học đã trả về "Cả hai".
  - Chưa kiểm: VoiceOver, Giảm chuyển động, iPad.

## Tester lô 3 (26/11)

Phạm vi: F1, F2 cho **53 `fact`** của #7 *Cây quanh em* (28) và #8 *Lớn lên* (25), cộng **ba việc PM giao thêm** ("Quyết định PM trước TTS lô 3") và **rà lại lượt sửa lô 2**. **Không chạy simulator, không `xcodebuild`** (phiên chính đang dùng máy). Không sửa `content/`, không commit. Mọi số dưới đây là tôi chạy lại, không chép.

Lệnh đã chạy (script ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/t-l3/`):
- `npx tsx src/cli.ts validate ../../content` → 163 file (21 topic, 142 bài), **0 lỗi**, 152 cảnh báo (toàn `md_needs_check`). Không có `fact_words_en`, `fact_same_as_sentence`, `fact_same_as_reward`, `fact_not_explorer`.
- `parse.py`: đọc 13 file markdown, đếm từ như `countWords`, kiểm vị trí `fact` và dòng `[CẦN KIỂM]`, đếm số, đọc mọi dòng `>`.
- `audio.py`: đọc `content/.build/pack/topics/*/*/pack.json`, đối chiếu chữ gói với markdown, `afinfo` đo **318 clip** (53 trang × tên ô, câu chính, `fact` × EN, VI).
- `fetch.sh` + `verify2.py`: `curl -sL --compressed` **109 link khác nhau** (110 chỗ dẫn), lọc HTML / `pdftotext -layout`, tìm **163 chuỗi trích nguyên văn** và gán mỗi chuỗi cho đúng trang đứng trước nó trong dòng.
- `dup.py`: Jaccard trên từ (bỏ hư từ, giữ dấu tiếng Việt) giữa **53 `fact` lô 3 và 353 `fact` của cả gói**, và giữa mỗi `fact` với **16.609** chuỗi khác của chính bài (câu chính, ví dụ, ý chính, nhãn Chơi, câu hỏi, gợi ý, giải thích, phản hồi, thẻ thưởng, câu ví dụ từ vựng); rồi soát lại bằng mắt. Thêm phép đo "chung hơn nửa số từ" của bài học lô 2 mục 6.
- `tray.py`: in khối `### tray`, Quiz (dok, đáp án, lựa chọn, gợi ý), Khởi động, thẻ thưởng, từ vựng của cả 13 bài rồi đọc tay (`trays-l3.txt`, 1.069 dòng).
- `rules.py`: số trong `fact`, chữ cấm, tỉ lệ dài EN/VI, chung chữ với câu hỏi DOK 2 cùng bài.
- `lo2.py`: rà lại gói cho tám câu đổi của lô 2, câu q2 #5/2 và đo lại hai trang VI.
- Đọc log Whisper `pipeline/tts-l3.log`, khớp từng dòng ⚑ với 53 câu VI; cắt clip.
- Đọc `LessonSpeech.swift:304–312` để chắc Explorer có `fact` thì **không** đọc `examples` (`if explorer, let fact = group.fact { return [group.label, group.sentence, fact] }`).
- Mở ba file ảnh đã có: `content/images/composed/lon-len/con-vat-doi-hinh-dang.learn.explore.explore_butterfly.jpg`, `content/images/own/cay-quanh-em/pot-drooping.jpg`, và nhãn ảnh `explore_old` (bài học lô 2 mục 7).

### Đạt

**Chữ (53 `fact`)**
- 53/53 `#### group` có `fact.en` / `fact.vi` **ngay sau `sentence.vi`** và **đúng một dòng `> [CẦN KIỂM]` ngay dưới `fact.vi`**. Không ô nào lệch.
- Số từ EN: 53/53 ≤ 8 (dài nhất đúng 8, 24 câu). **Chữ in 10–15, không trang nào vượt 15** (15 trang bằng đúng 15). Ngắn nhất `#8/1 explore_born` và `#8/2 explore_humans` (10).
- Con số: đúng ba câu có số, mỗi câu một số, đều ≤ 10 ("Ten o'clock" là tên hoa, "three days", "One day").
- Không câu nào có máu, cái chết, cảnh săn, thiên tai, giao phối, số lớn, hay so sánh cơ thể bé (quét 20 chuỗi cấm: 0).
- EN và VI cùng nội dung ở 53/53 (hai chỗ VI nói rộng hơn một chút, xem Góp ý 9).
- `rg -n "noses|thorn|itch"` (**việc PM số 3**): **không còn ở `fact` nào.** Còn ở `examples` (`cay-quanh-em/01:117`, `07:201` — không được đọc), một dòng liệt kê từ EN (`07:631`), dòng ghi quyết định (`lon-len/04:173`); "kitchens" chỉ là trùng chuỗi "itch". **Đạt.**

**Hai việc PM còn lại**
- **No water không nói mệnh đề sửa, q6 vẫn phải suy.** `fact` "Pots have holes to let extra water out." không có "too much", "weak", "bad", "more"; q6 (`cay-quanh-em/02:513`) vẫn là "The more water, the better for plants." (Sai, DOK 2) và gợi ý "Think of a pot that stays soaking wet." nối đúng với câu đó. **Đạt** (một dè dặt ở Góp ý 5).
- **Caterpillar khớp ảnh.** Ảnh ô là `explore_plant_food` dùng lại, nhãn nguồn ghi *Pieris rapae* trên lá họ cải (`content/images/explorer/chuoi-thuc-an/chuoi-thuc-an-la-gi.json`); tôi mở ảnh ghép và thấy sâu xanh nhẵn trên lá cải có vết khuyết. Câu "This caterpillar sheds its skin as it grows." không trái ảnh, không nói mệnh đề sửa của q6 ("A baby animal always looks like its parents."). **Đạt.**

**Nguồn**
- 109 link: **91 trả 200 và 1 trả 202**. 17 chặn hoặc lỗi máy (12× 403, 2× 429 vcahospitals, 2× 307 vòng lặp `ask.ifas.ufl.edu` — kể cả dạng `/en/publication/…`, 1× 500 ntbg.org); thêm **3 trang trả 200/202 nhưng là trang thử thách** (PMC4730119 và PMC1183522 trả reCAPTCHA, eurekalert trả AWS WAF). Danh sách đủ ở Chưa kiểm.
- **163 chuỗi trích**: mọi chuỗi gán cho một trang tôi mở được đều **tìm thấy nguyên văn**, sau khi trừ (a) chuỗi nằm trên trang chặn máy, (b) chuỗi là câu cũ / chữ bỏ đi / từ khoá tìm kiếm mà dòng ghi chú trích lại. Hai chuỗi đầu báo "không thấy" là lỗi của máy tôi (PDF hai cột và gạch nối cuối dòng), tôi tìm tay thấy đủ: LJMU "Once established, the teat order remains relatively stable, meaning that piglets mostly suckle at the same one or two teats"; Stephenson 2014 "for most species mass growth rate increases continu-ously with tree size".
- **51/53 ô có ít nhất một câu trích tôi tự xác nhận nguyên văn.** Hai ô còn lại (`#8/1 explore_old`, `#8/6 explore_food`) mọi trang đều chặn máy — xem Nên sửa 5.
- Các câu khoa học đáng ngờ nhất đều có câu đỡ đúng chữ trên trang tôi mở được: Illinois Extension ("A hole at the bottom of the container is critical…") và RHS ("It is essential to have drainage holes in the base of a container") cho chậu có lỗ; NC State ("A trunk is the main stem of a woody plant.") và Science Learning Hub ("Trees typically have a permanently woody stem or trunk.") cho thân gỗ; Nebraska Extension ("you can 'green them up' by placing the jar in a sunny window for a few hours.") cho giá đỗ; ADW *Pieris rapae* ("the larvae undergo five instars and four molts.") và Florida Museum ("This is called molting and occurs several times as the larva grows.") cho lột da; UC IPM ("lay whitish, elongated eggs singly on the undersides of leaves.") và UMaine ("laid singly on the underside of leaves") cho trứng bướm; NASA ("A bank of light emitting diodes (LEDs) above the plants…"); MSD ("Dairy cow | 26–50") và UMCG ("90 - 180 breaths/min") cho nhịp thở; NParks ("Plant Shape Tiered") cho cành bàng toả tầng.
- Trích trong bài khớp **nguyên văn** kết quả agent web ở `sk070-lo3-nguon-1.md`, `-2.md` (tôi đối chiếu từng dòng); các chỗ agent ghi "không đỡ" hay "đỡ một phần" đều đã được đổi câu hoặc ghi chữ nới.

**Gói đã build (`content/.build/pack`)**
- Chữ `fact` lô 3 trong gói **khớp 53/53 với markdown** (đúng bản chốt nguồn 26/11, kể cả 14 câu đổi).
- **318/318 clip** của 53 trang (tên ô, câu chính, `fact`; EN và VI) có file thật trong `assets/`, **0 thiếu**.
- Thời lượng giọng đầu (`afinfo`): **53/53 trang ≤ 9,93 s**, cách trần 12 s rất xa. Dài nhất VI **9,93 s** (`#7/4 explore_changes`: 1,95 + 4,04 + 3,94), rồi 8,66 (`#8/5 explore_dry`), 8,61 (`#8/3 explore_grow`, `#8/4 explore_frog`). Dài nhất EN **8,30 s** (`#7/4 explore_parts`). Ngắn nhất VI 5,87 s (`#7/5 explore_eat_flowers`).
- Cả gói (**211 trang Học có `fact`**, lô 0–3): **không trang nào quá 12 s**; dài nhất 10,50 s (`sinh-vat-song-o-dau/2 explore_not_alive`), rồi 10,31 (`sinh-vat-song-o-dau/1 explore_things`), 9,93 (lô 3).
- Không clip `fact` VI nào cụt: giây/âm tiết trung vị **đúng 0,350**, nhỏ nhất 0,312, lớn nhất 0,405 — 0/53 ngoài khoảng 0,20–0,45. Công thức 0,35 s/âm tiết của content-editor vẫn đúng cho tổng (ước max 9,7 s, thật 9,93 s), nhưng lệch nhiều ở từng trang (Góp ý 10).

**Soát gần trùng**
- 53 `fact` lô 3 so với **353 `fact` của cả gói** (ô Học + thẻ thưởng, lô 0–3): **0 cặp Jaccard ≥ 0,40** ở cả EN và VI. Ba cặp duy nhất ≥ 0,40 trong gói đều là cặp cũ giữa thẻ thưởng lô 3 và `fact` lô 0 (bướm nếm bằng chân, dương xỉ trước khủng long, mít), không phải câu lô 3.
- 16.609 cặp trong cùng bài: 41 cặp ≥ 0,40, tôi đọc hết. Hai cặp vượt luật "chung hơn nửa số từ" của bài học lô 2 mục 6 (Nên sửa 4 và Góp ý 8); các cặp còn lại là trùng danh từ riêng với nhãn Chơi hoặc lựa chọn Quiz (ví dụ "Bean pods", "Ten o'clock flowers", "Baby sea turtles"), không phải trùng câu.
- `#7/3 explore_branches` ("Leaves are like kitchens that make food." với ví dụ một) ở **đúng** một nửa số từ — bằng ngưỡng, và là ngoại lệ chủ đề đã ghi. Giữ được.

**Khay Chơi, Quiz, Khởi động**
- Đọc khối `### tray` của cả 13 bài: **không `fact` nào đẩy bé xếp sai.** Không câu nào gọi tên một món thuộc nhóm khác với nhóm nó phải vào. Hai câu còn **đỡ** phần Chơi: `#8/4 explore_like` khớp món "Calf" ở nhóm "Like mum"; `#7/5 explore_eat_leaves` khớp ý thân/lá của kệ bài 5.
- Mười tám câu Khởi động trỏ sang #7, #8: tôi đọc cả mười tám và đối chiếu với căn cứ ở bảng hệ quả. Tất cả còn căn cứ sau khi `examples` thôi được đọc; hai câu dựa thẳng vào `fact` (#7/3 w1 "Bean sprouts grow green in the dark." ← `fact` ô No light; #9/5 w2 "Baby sea turtles crawl to the sea." ← `fact` ô Ducklings) đều còn đúng sau khi đổi câu.
- Mười ba câu q6 misconception: không `fact` nào nói mệnh đề sửa. Quét chung chữ giữa `fact` và câu DOK 2 cùng bài: ba cặp chung ≥ 2 chữ, cả ba vô hại ("Start with…" của `order_sequence`, "grown-ups", "seeds from").
- Ba ô cố ý **không** mang ý sửa (`egg_hatches_adult`, `more_water_is_better` chỉ mang bằng chứng, `young_look_like_parents`): tôi đọc q6 và ảnh của ba ô, cách làm nhất quán với Quyết định 26 và 33.

**Giọng VI (máy tự kiểm)**
- Lượt TTS lô 3 sinh **28 clip mới cho #7 và 25 cho #8 ở mỗi thứ tiếng = đúng 106 clip `fact`**; tự kiểm chạy trên 673 và 580 clip, nên **cả 53 câu VI đều đã qua Whisper hai lượt**.
- Chỉ **2/53 clip `fact` bị đánh dấu (3,8%; lô 2 là 4/66)**, đúng hai câu phiên chính báo: `#7/4 explore_look` "lá **mọng**" → "lá mỏng"; `#8/4 explore_like` "**nghé** … **trâu**" → "nghẽ … châu". Ba mươi ba dòng ⚑ còn lại là câu chính, nhãn, ví dụ, gợi ý, giải thích — không phải `fact`.
- Không clip `fact` nào bị "cụt cuối" hay "ngắt quá 0,8 s".

**Rà lại lượt sửa lô 2**
- **8/8 câu đổi đã vào gói đúng chữ:** `#3/2` "The arrow shows where the food goes."; `#5/4` "Small raindrops are round, like tiny balls."; `#5/5` "Yellow apricot blossoms usually have five petals."; `#6/3` "Your lungs are spongy, like a kitchen sponge."; bốn câu VI đổi (`#5/2` "đàn ong", `#5/4` "nhìn tối", `#6/2` "co được về một phía", `#5/6` "hắt lại nhiều nắng hơn").
- **Câu q2 #5/2 mới đúng như bảng:** `true_false`, DOK 1, đáp án Đúng, `id` giữ nguyên `c0198258-…`; `prompt` "In summer, lotus flowers open in ponds." · "Mùa hè, hoa sen nở trong ao."; hình là ao làng ("A pond in a village"), **không** phải ảnh sen của lựa chọn q1 → luật một ảnh một lần trong lượt Quiz vẫn đúng cho ảnh sen. Bằng chứng ở Học có thật: `fact` ô Summer "Lotus flowers open in summer, too.". **LC1 của lô 2 đóng.**
- **Nguồn hai câu mới lô 2 tôi mở lại được, có đúng câu trích:** NASA GPM ("retain a roughly rounded shape"), Met Office ("almost perfect spheres"), Cleveland Clinic ("spongy, pinkish-gray tissue"), NHLBI ("the pair of spongy, pinkish-gray organs in your chest").
- **NS7 (link Oak) đã làm đúng:** dòng `co-the-cua-em/04:123` nay có link **bài học** `…/units/light-and-how-it-travels/lessons/light-enters-our-eyes` (không phải trang chương trình); tôi mở, 200, có cả "We need light to see things." và "We see things when light enters the eye.".
- **NS8 (tên trang) đã sửa đủ mười chỗ:** mười tên mới đều có mặt, mười tên cũ không còn chỗ nào.
- **NS1 đã sửa:** không còn dòng `>` nào lấy câu ví dụ từ vựng làm căn cứ; các dòng ghi "app không đọc câu ví dụ từ vựng" và dùng ảnh ô, câu chính, kệ Chơi (kiểm `cay-quanh-em/05` w1, `co-the-cua-em/06` q1 và q3, `thoi-tiet` 01/02/04/05/06).
- **Đo lại hai trang VI:** `#6/2 explore_bend` **9,61 s** (1,98 + 4,64 + 2,99; ước 9,5, cũ 9,15) · `#5/6 explore_clothes` **8,76 s** (ước 9,6). Cả hai dưới trần.

### Lỗi chặn

Không có.

### Nên sửa

1. **`#8/4 explore_butterfly` trái ảnh đã có (luật 7).** `lon-len/04-con-vat-doi-hinh-dang.md:197–198`, ảnh `content/images/composed/lon-len/con-vat-doi-hinh-dang.learn.explore.explore_butterfly.jpg`.
   - Bước tái hiện: mở #8 bài 4 → Học → ô Butterfly. Bé nhìn hình vòng bốn phần và nghe "Cabbage white butterflies **hide** eggs **under** leaves." · "Bướm cải trắng **giấu** trứng ở **mặt dưới** lá."
   - Mong đợi: câu không nói điều ngược với ảnh (luật 7; bài học lô 2 mục 7 "mở file ảnh nếu đã có").
   - Thực tế: ảnh ghép **đã tồn tại** và phần trứng (ảnh thật Tom Wess, CC BY 2.5) cho thấy **ba quả trứng vàng nhạt nằm rõ trên mặt lá nhìn thấy được**, không hề bị giấu. Dòng `>` chỉ ghi "Hình vòng bướm có trứng trên lá cải" — đúng chữ nhưng không nhận ra mâu thuẫn với "giấu … mặt dưới". `image.brief` cũng viết "trứng bướm cải trắng **trên mặt lá cải**".
   - Đề nghị: dùng chi tiết hai nguồn đều có và ảnh **thấy được** là đẻ từng quả một — ví dụ "Cabbage white butterflies lay eggs one by one." (7 từ; UC IPM "lay … eggs **singly**", UMaine "laid **singly**"). Giữ được tên "cabbage white" cho câu q3 và vẫn là chi tiết bất ngờ.
2. **`#8/4 explore_like` mới có một tổ chức, mà nguồn hai đã có và mở được.** `lon-len/04-con-vat-doi-hinh-dang.md:112` (dòng `[CẦN KIỂM]` chỉ có FAO `x6512e`). Luật 3 đòi hai tổ chức, và đây là ô duy nhất của lô 3 có một link. Tôi mở `https://animaldiversity.org/accounts/Bubalus_bubalis/` (200) và trang có đúng câu **"Females nurse their calves from 6 to 9 months."** — Animal Diversity Web, Bảo tàng Động vật học ĐH Michigan, đúng loài *Bubalus bubalis*. Đề nghị content-editor thêm nguồn này vào dòng và bỏ chữ "đỡ một phần" ở ticket, `SK-070-lo3-nguon.md` và "Còn mở" mục 1.
3. **`#8/4 explore_like` trùng ảnh và trùng ý với `#8/2 explore_calf`, lại không nói ý của ô.** `lon-len/04:111` và `lon-len/02:158`.
   - Ảnh ô Like mum là **chính ảnh** ô Milk (`content/images/explorer/lon-len/con-vat-doi-hinh-dang.json:140` `"same_as": "learn.explore.explore_calf"`), `alt` giống hệt "A buffalo calf drinking milk" · "Nghé đang bú sữa".
   - Hai `fact` nay cùng nói nghé bú sữa mẹ: #8/2 "A calf's first milk helps keep it healthy." · #8/4 "A buffalo calf drinks mum's milk for months." Máy không bắt (chung ít chữ), nhưng nghe cách nhau hai bài thì lặp.
   - Thêm nữa, ô Like mum dạy "con non giống bố mẹ" (câu chính "Some babies look like their parents.", bảng hệ quả nối sang q5 "Which baby looks like its parents?"), mà câu mới nói chuyện bú sữa — không thêm gì cho ý của ô; lý do ghi ở ticket chỉ là "khớp ảnh nghé đang bú".
   - Đề nghị: đổi sang một chi tiết về **giống mẹ** ở nghé (ví dụ sừng, màu lông lúc nhỏ) rồi tìm nguồn, hoặc đổi ảnh ô. Nếu giữ câu thì nên đổi câu `#8/2` ô Milk để hai bài không cùng một cảnh.
4. **`#8/3 explore_ducklings` chép quá nửa số từ của ví dụ hai cùng ô.** `lon-len/03-con-vat-de-trung.md:189`. `fact` "Baby sea turtles find the sea by themselves." so với `examples.2` "baby sea turtles crawl to the sea": **chung 5 trên 8 từ** ("baby", "sea", "turtles", "the", "sea"), Jaccard EN 0,50. Bài học lô 2 mục 6 (từ NS4 ô Arrow) nói rõ: ngoại lệ một luật 4 cho mang **ý**, "chung hơn nửa số từ với một ví dụ hay ý chính thì viết lại". Bảng soát mục 3 không có dòng nào cho cặp này. Đề nghị viết lại, vẫn giữ ý cho #9/5 w2 (ví dụ "Baby turtles head for the brightest light." — cần nguồn mới và đếm lại từ; hai trang hiện có NOAA, NPS đều nói về chuyện tìm biển).
5. **`#8/1 explore_old` và `#8/6 explore_food`: không trang nguồn nào mở được bằng máy.** `lon-len/01:144` (vetmed.tamu.edu 403, hillspet.com 403) và `lon-len/06:133` (eurekalert trả 202 kèm trang AWS WAF, pmc.ncbi.nlm.nih.gov trả 200 kèm reCAPTCHA). Lô 2 giữ chuẩn "mỗi ô có ít nhất một link mở được"; hai ô này không đạt. Trích trong bài khớp đúng kết quả agent web (`sk070-lo3-nguon-2.md` dòng 14 và 32), nên tôi không nâng thành lỗi chặn, nhưng người duyệt chuyên môn sẽ gặp đúng bức tường này. Đề nghị thêm một nguồn mở được bằng máy cho mỗi ô (với mèo: trang Monell gốc hay PLoS Genetics bản PDF; với chó già: một trang trường thú y không chặn).
6. **Bảng soát gần trùng (ticket mục 3) chưa làm lại sau khi chốt nguồn: sáu dòng vẫn dùng câu cũ.** `#7/4 Stem` ("Every tree trunk was once a soft stem."), `#8/3 Grow up` ("…under their mum's wings."), `#8/6 Air` ("Small animals breathe faster than big ones."), `#8/6 Food` ("Cats cannot taste sweet food at all."), `#7/2 No water` ("Most of a green plant is water."), `#8/6 Water` (mô tả "lưỡi chó múc nước"). Mục "Chốt nguồn lô 3" ghi đã sửa bảng mục 2, 4, 5, 6 — **không có mục 3**. Tôi đã soát lại bằng máy và không thấy trùng (xem Đạt), nhưng bảng trong ticket đang nói về chữ không còn tồn tại, và lô 4 sẽ chép lại cách làm. Đề nghị làm lại sáu dòng.
7. **Hai số nhỏ trong bảng mục 2 lệch file nội dung.** (a) `#7/2 No light` ghi chữ in **13**, thật là **12** (câu chính "With no light, leaves turn pale." 6 + `fact` 6) — 52/53 dòng còn lại khớp đúng cả câu, số từ và chữ in. (b) Câu mở đầu mục 2 ghi "Hai con số, đều nhỏ: 'three days' (7/7), 'two days' (8/5)" — "two days" đã bỏ khi chốt nguồn, còn "Ten o'clock" (7/4) và "One day" (8/1) không được kể; thật là ba câu có số.

### Góp ý

1. **`#8/6` hai trong bốn ô nói con vật không có trong ảnh ô.** Ô Food: ảnh **con trâu gặm cỏ**, câu "Cats cannot taste sweet food."; ô Air: ảnh **chú chó thở hổn hển**, câu "A cow breathes much slower than a mouse.". Cả hai có dòng `>` luật 7 nên không sai luật, nhưng nghe liền ba trang (trâu/mèo → chó/chó → chó/bò+chuột) thì dễ lẫn. Đây đúng loại lô 2 Góp ý 4 (#6/1 trâu, ếch) mà PM đã biết; nếu muốn gọn thì ô Air đổi sang một ý về chó thở.
2. **`#8/6 explore_air` hơi kéo về phía quan niệm sai của q6 cùng bài.** q6 là "Each animal needs different things to live." (Sai, DOK 2), mà `fact` ô Air lại nhấn **khác nhau giữa con vật** ("A cow breathes much slower than a mouse."). Dòng `>` ô Food có ghi chú chống đúng chuyện này ("Không nói con vật cần thứ khác nhau (gần misconception câu q6)"), ô Air thì không. Không sai Quyết định 26 (câu nói nhịp thở, không nói nhu cầu), nhưng nên ghi một dòng cho nhất quán.
3. **Dòng `>` của `#8/6 explore_air` lặp một câu hai lần**: `lon-len/06-muon-lon-len-con-vat-can-gi.md:174` kết thúc bằng "Luật 7: ảnh một chú chó, không có bò, chuột. **Luật 7: ảnh một chú chó, không so con vật.**" — sót của lượt viết lại.
4. **`#8/6 q4` có lựa chọn sai "mouse", mà `fact` ô Air nay đưa "a mouse" vào chữ bé nghe.** q4 (DOK 2) "A buffalo and a cat both need what?" với ba lựa chọn cỏ / nước (đúng) / chuột. Chuột vẫn là lựa chọn sai rõ ràng, nhưng trước lô 3 bé không nghe chữ "chuột" ở Học. Ưu tiên thấp.
5. **`#7/2` q6 nay chỉ còn một bằng chứng nói về thứ bé không nhìn thấy.** Tôi mở `content/images/own/cay-quanh-em/pot-drooping.jpg`: chậu đất nung vẽ nhìn ngang, **không có lỗ đáy, không có đĩa hứng**, đặt thẳng trên mặt tủ. Dòng `>` đã ghi đúng điều này (luật 7). Chuỗi suy của bé khá dài cho 7–9 tuổi: "chậu có lỗ" → "nước thừa phải thoát ra" → "nhiều nước chưa chắc tốt", mà bước đầu không thấy được. Đề nghị (không chặn): nhờ designer vẽ thêm một lỗ đáy hoặc cái đĩa hứng vào bộ ba chậu `q4_fresh` / `explore_wilt` / `q4_dry`, như vậy câu q6 có cả câu lẫn hình đỡ.
6. **`#7/2 explore_dark` gọi đúng tên đáp án của câu q5 cùng bài.** `fact` "Bean sprouts turn green in sunlight." và q5 (DOK 2) "Which plant grew in the dark?" có lựa chọn đúng là **"bean sprouts"**. Dòng `>` lo đúng chuyện chữ "dark", nhưng chính cái tên "bean sprouts" đã là đường tắt: bé chỉ cần nhận ra tên vừa nghe. Nếu muốn giữ DOK 2 chặt thì câu nên nói chung ("Sprouts turn green in sunlight.") hay đổi sang một chi tiết khác.
7. **`#7/6 explore_almond_leaf` lạc đề của ô.** Bài dạy **hình lá**, ô tên "Round leaves", ảnh là lá; `fact` lại nói "Indian almond **fruits** can float on the sea.". Không sai luật nào (có dòng `>`), nhưng là ô duy nhất của bài nói về bộ phận khác. Chủ đề đã có ba câu khác về cây bàng (#7/3 cành, #7/6 quả, lô 1 #2/3 lá đỏ).
8. **`#8/3 explore_lay` chung 4 trên 7 từ với ví dụ một cùng ô** ("Most **ducks lay eggs** in the morning." với "ducks lay eggs near the pond"). Dưới ngưỡng "hơn nửa" nên không vào Nên sửa, nhưng bảng mục 3 không có dòng nào cho cặp này và "ducks lay eggs" là nguyên văn ba chữ liền.
9. **Hai chỗ VI nói rộng hơn EN một chút** (cùng loại lô 1 Góp ý 10): `#8/3 explore_hatch` EN "…to hatch" · VI "…**để phá vỏ trứng**" (VI 13 âm tiết, EN 8 từ); `#7/2 explore_dark` EN là câu kể "Bean sprouts turn green in sunlight." · VI mở bằng một vế sai khiến "**Ra chỗ có nắng**, giá đỗ chuyển xanh.". Cả hai đều dễ hiểu hơn trong tiếng Việt; chỉ ghi để lô 4 nhất quán.
10. **Bảng thời lượng ước (mục 6) đúng ở tổng nhưng lệch nhiều ở từng trang.** Ước trang dài nhất là `#8/5 Grow old` 9,7 s — thật 8,66 s; trang dài nhất thật là `#7/4 Bud, flower, fruit` 9,93 s — ước 9,3 s. Lệch từng trang tới ±1,1 s. Hệ số 0,35 s/âm tiết thì đúng (trung vị thật 0,350); chỗ lệch là phần cộng 0,4 s mỗi đoạn. Không ảnh hưởng kết luận (trần 12 s).
11. **Chữ EN ngoài Starters/Movers vẫn chưa có cách kiểm bằng máy** (lô 2 Góp ý 3, còn mở): trong repo không có danh sách từ Starters/Movers (`content/rules.json` không có, chỉ `TEMPLATE.md` nhắc tên). Cột "Từ ngoài" của bảng mục 2 là ước lượng của content-editor. Lô 3 có một số từ đáng rà khi có danh sách: `soak`, `lamps`, `germs`, `bark`, `kitchens`, `chillies`, `sugarcane`, `giant`, `rolled`, `float`, `faraway`, `lasts`, `curled`, `snail`, `favourite`, `beak`, `sheds`, `curl`, `breath`, `piglet`, `wilt`, `extra`, `spot`.
12. **`#7/1 explore_jackfruit_seeds`**: ảnh ô là **hạt mít**, câu nói **hạt cọ** ("Some palm seeds are bigger than your head." · "Có loại hạt cọ còn to hơn cả đầu em."). Có dòng `>` nên đúng luật, và ô tên "Shapes and sizes" cho phép nói loài khác; chỉ lưu ý ở chế độ chỉ nghe bé không có chỗ bám cho chữ "hạt cọ".
13. **`#7/6 explore_coconut_leaf` và thẻ thưởng cùng bài đều nói lá dừa** ("Coconut palms grow leaves only at the top." và thẻ "Coconut palm: Its leaves can be longer than a bed."). Khác ý nên `fact_same_as_reward` không bắt; chỉ là hai điều bất ngờ về cùng một cây trong một bài.

### Chưa kiểm

- **Nghe clip VI**: phiên này không có loa. Tôi cắt **40 clip** vào `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l3-nghe-vi/` kèm `README.txt` (chữ EN và VI, thời lượng, lý do): 01–02 hai clip máy còn đánh dấu ("lá mọng", "nghé … trâu"); 03–16 mười bốn câu đổi khi chốt nguồn (chữ mới nhất); 17–22 tiếng đầu câu khó ("Những hạt giống", "Cành bàng", "Lớp vỏ cây", "Thân mía", "Rửa tay") và một clip **EN** (`#8/3` "Chicks warm up under their mum."); 23–40 chữ khó khác ("hạt cọ", "vũ trụ", "căn bếp", "cuộn lại", "bông sen", "xoay theo", "dương xỉ", "ngụm sữa", "trên mỏ", "rùa biển con", "nòng nọc", "bướm cải trắng", "gieo lại", "hơi thở", câu có dấu chấm than).
- **Clip EN**: máy không tự kiểm EN. Danh sách content-editor đề nghị nghe ("palm", "soak", "sprout", "o'clock", "chillies", "sugarcane", "faraway", "beak tooth", "sheds", "curl", "slower"…) chưa ai nghe; tôi chỉ cắt một clip EN.
- **Cân âm lượng (LUFS)** clip `fact` so với câu chính: chưa đo (như lô 0–2).
- **Ảnh thật của phần lớn ô lô 3**: chưa có file. Tôi chỉ mở được ba chỗ (`explore_butterfly` ghép, `explore_frog` ghép, `pot-drooping.jpg`) cộng nhãn nguồn ở `content/images/explorer/{cay-quanh-em,lon-len}/*.json`; các ô khác tôi chỉ đọc `image.brief` và `alt`. Hai chỗ cần nhìn ảnh mới kết luận được: cành bàng có toả tầng không (`#7/3 explore_tree`, "Còn mở" mục 2) và hoa ớt trong ảnh có trắng không (`#7/4 explore_changes`).
- **17 trang chặn hoặc lỗi máy, cộng 3 trang trả mã 200/202 nhưng là trang thử thách** — người duyệt chuyên môn mở bằng trình duyệt: kew.org (403), uc.pt coco-de-mer (403), ask.ifas.ufl.edu `MG216` và `MG040` (307 vòng lặp, cả dạng `/en/publication/…`), issnationallab.org (403), extension.umn.edu ×2 (403), cdc.gov ×2 (403), ntbg.org (500), extension.okstate.edu (403), vcahospitals.com ×2 (429), vetmed.tamu.edu (403), hillspet.com (403), tadpoles.wp.st-andrews.ac.uk (403), nationalacademies.org (403); pmc.ncbi.nlm.nih.gov ×2 (reCAPTCHA), eurekalert.org (AWS WAF). Trừ hai ô ở Nên sửa 5, mỗi ô còn lại đều có một trang khác tôi mở được.
- **Mọi ca cần máy**: bố cục mẩu "Bé có biết?" với 13 bài mới, Dynamic Type, iPad, VoiceOver, Giảm chuyển động, luồng Học → Chơi → Quiz thật. Phiên này không bật simulator theo luật một máy (Duy chốt 29/10; phiên chính đang dùng).

### Sửa theo tester lô 3 (content-editor, 26/11)

Nháp AI. Một lượt, trước TTS lại. Không chạy lệnh, không commit. Đã sửa bảng mục 2, 3, 6 của "Content-editor lô 3" và `SK-070-lo3-nguon.md`.

**Câu đổi** (đã soát lại: EN tối đa tám từ, chữ in tối đa mười lăm, khay Chơi, không chữ khoá câu DOK 2, Quyết định 26, 30, 33, 37, không trùng lô 0–2 và trong lô, VI dưới mười giây)

| Mục | id | Cũ | Mới (EN · VI) | Chữ in | VI ước (giây) | Nguồn |
| --- | --- | --- | --- | --- | --- | --- |
| NS1 | 8/4 `explore_butterfly` | Cabbage white butterflies hide eggs under leaves. · Bướm cải trắng giấu trứng ở mặt dưới lá. | Cabbage white butterflies lay eggs one by one. (8) · Bướm cải trắng đẻ trứng từng quả một. | 13 | 7,5 | Giữ hai nguồn đã mở (UC IPM, UMaine, cả hai có "singly"). Khớp ảnh: ba quả trứng nằm rời trên mặt lá |
| NS2, NS3 | 8/4 `explore_like` | A buffalo calf drinks mum's milk for months. · Nghé con bú sữa trâu mẹ trong nhiều tháng. | Buffalo calves grow horns, just like mum. (7) · Nghé con lớn lên cũng mọc sừng giống trâu mẹ. | 13 | 8,2 | **Cần mở** (bên dưới) |
| NS4 | 8/3 `explore_ducklings` | Baby sea turtles find the sea by themselves. · Rùa biển con tự mình tìm đường ra biển. | Little turtles find the ocean on their own. (8) · Rùa con tự mình tìm đường ra biển. | 14 | 7,9 | Giữ hai nguồn đã mở (NOAA "find their way to the ocean", NPS "find the ocean"). Chung hai chữ với ví dụ hai. Dòng `>` câu w2 ở `nui-song-va-bien/05` đã sửa theo |

Ô Like mum: câu mới nói đúng ý của ô (con lớn lên giống mẹ), có chi tiết bất ngờ (trâu **mẹ** cũng có sừng), khớp ảnh trâu mẹ có sừng đứng cạnh nghé. Câu không nói mệnh đề sửa câu q6 (`young_look_like_parents`). Không trùng ý ô Milk bài 2 nữa, nên `#8/2 explore_calf` giữ nguyên. Nguồn ADW "Females nurse their calves from 6 to 9 months." không dùng vì đã bỏ ý bú sữa. Câu thay nếu nguồn không đỡ "con cái có sừng": "Buffalo mums have horns, and calves grow them." (tám từ).

**Link cần mở** (phiên chính giao agent web):
1. 8/4 `explore_like` "Buffalo calves grow horns, just like mum." Cần trang nói trâu nước con cái cũng có sừng, và nghé mọc sừng khi lớn.
   - Animal Diversity Web, *Bubalus bubalis*: https://animaldiversity.org/accounts/Bubalus_bubalis/ (tìm "Both sexes have horns"; trang mở được bằng máy).
   - FAO, *Water buffalo* (mục mô tả loài): https://www.fao.org/4/x6512e/X6512E00.htm (tìm "both sexes are horned", "horn buds"). Nếu không có, thử một trang tổ chức khác về trâu nước (extension, cơ quan chăn nuôi).
2. 8/1 `explore_old` (NS5, thêm một nguồn mở được bằng máy; câu giữ):
   - American Kennel Club: https://www.akc.org/expert-advice/health/signs-of-aging-in-dogs/ (tìm "graying muzzle"; akc.org đã mở được ở ô Born);
   - hoặc Cornell University College of Veterinary Medicine, Riney Canine Health Center: https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/ (tìm "gray muzzle", "senior dog"; vet.cornell.edu đã mở được ở ô Have young).
3. 8/6 `explore_food` (NS5, thêm một nguồn mở được bằng máy; câu giữ):
   - PLoS Genetics, bài Li và cộng sự 2005 trên trang tạp chí: https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.0010003;
   - hoặc Scientific American, bài về mèo không nếm vị ngọt (tìm "cats lack the ability to taste sweetness").

   Nếu link thay của hai ô 8/1, 8/6 cũng không mở được bằng máy: content-editor đề xuất giữ câu, ghi "nguồn chỉ mở bằng trình duyệt" cho người duyệt chuyên môn; PM chốt.

**NS6:** bảng soát gần trùng (mục 3) làm lại. Mọi dòng dùng chữ sau chốt nguồn và sau lượt này. Thêm dòng cho các câu đổi (7/2 No light, 8/5 Seedling, 7/5 Flowers, 7/7 Colours, 8/1 Grow old, Plants too, 8/4 Like mum, Caterpillar) và cặp "ducks lay eggs" (Góp ý 8).

**NS7:** mục 2 sửa chữ in `#7/2 No light` thành 12. Câu mở đầu nay ghi ba câu có số ("Ten o'clock", "three days", "One day").

**Góp ý đã làm** (rẻ, rõ):
- Góp ý 3: xoá câu lặp ở dòng `>` ô Air (`lon-len/06`).
- Góp ý 2: thêm dòng `>` ô Air (câu nói nhịp thở, không nói nhu cầu khác nhau).
- Góp ý 8: ghi vào bảng soát.

**Góp ý để PM** (đổi chữ hoặc cần nguồn mới, không rẻ):
- 1 và 4: ô Air #8/6 nói bò, chuột trên ảnh chó. Nếu đổi sang một ý về chó thở thì cần nguồn mới.
- 5: designer vẽ lỗ đáy hay đĩa hứng cho bộ ba chậu bài 2.
- 6: `#7/2 explore_dark` gọi tên "bean sprouts" (đáp án q5). Phương án "Sprouts turn green in sunlight." · "Ra chỗ có nắng, mầm cây chuyển xanh." giữ nguồn Nebraska, WSU, nhưng VI mất chữ "giá đỗ" mà bé thấy ở ảnh. Content-editor nghiêng giữ, vì q5 vẫn phải nối màu nhợt với chỗ tối.
- 7: ô Round leaves nói quả bàng.
- 9: hai chỗ VI rộng hơn EN.
- 10: hệ số cộng mỗi đoạn trong công thức ước thời lượng.
- 11: danh sách từ Starters/Movers.
- 12: hạt cọ trên ảnh hạt mít.
- 13: hai điều về cây dừa trong một bài.

**Clip cần sinh lại:** 3 `fact` × EN, VI = **6 clip**:
- `lon-len/04` `explore_butterfly`, `explore_like`;
- `lon-len/03` `explore_ducklings`.

Không đổi câu chính, câu hỏi, gợi ý nào. Hai ô NS5 chỉ đổi dòng `[CẦN KIỂM]`, không cần clip.

**Chữ nên nghe:**
- VI thêm: "đẻ trứng từng quả một", "mọc sừng", "rùa con". Vẫn nghe "nghé … trâu" (Whisper từng nghe thành "nghẽ … châu" ở câu cũ, câu mới vẫn có hai chữ này).
- VI bỏ: "giấu trứng", "mặt dưới lá", "bú sữa trâu mẹ".
- EN thêm: "one by one", "horns", "ocean". EN bỏ: "hide".

**Chốt sau lượt mở link cuối (26/11).** Bảng mục 2, 3, 6 và `SK-070-lo3-nguon.md` đã sửa theo. Lô 3 không còn câu "cần mở" hay "đỡ một phần".

| id | Câu chốt (EN · VI) | Chữ in | VI ước (giây) | Nguồn (đã mở bằng máy) | Ghi |
| --- | --- | --- | --- | --- | --- |
| 8/4 `explore_like` | Buffalo mums have horns, too. (5) · Trâu mẹ cũng có sừng đấy. | 11 | 6,5 | ADW *Bubalus bubalis* ("Both sexes bear horns, although those of the female are smaller…"); National Geographic, "Water buffalo" ("they also have horns") | Thay bản nháp "Buffalo calves grow horns, just like mum.": ý nghé mọc sừng không có nguồn tổ chức. Câu chốt khớp ảnh (trâu mẹ có sừng cạnh nghé), hợp ô "Like mum", không nói ý sửa câu q6 |
| 8/1 `explore_old` | Old dogs often get grey faces. (6) · Chó già thường bạc lông ở mặt. | 12 | 7,2 | Hill's, Texas A&M Vet Med (agent mở lại được cả hai) | Câu giữ; bỏ hai link "cần mở" (AKC, Cornell 404) |
| 8/6 `explore_food` | Cats can hardly taste sweet food. (6) · Loài mèo hầu như không nếm được vị ngọt. | 12 | 8,2 | PLoS Genetics, Li và cộng sự 2005 (mở được); Monell trên EurekAlert (chặn máy, giữ làm link hai) | "cannot" → "can hardly" · "hầu như không" cho sát "may be unable" của bài gốc. Quyết định 30: "hardly" là từ ngoài duy nhất. Không viết tắt "can't" |

**Clip cần sinh lại: 4 `fact` × EN, VI = 8 clip:**
- `lon-len/04` `explore_butterfly`, `explore_like`;
- `lon-len/03` `explore_ducklings`;
- `lon-len/06` `explore_food`.

**Chữ nên nghe, cập nhật:**
- VI thêm: "Trâu mẹ cũng có sừng", "hầu như không nếm". VI bỏ: "mọc sừng", "nghé … trâu" (câu mới không còn chữ "nghé").
- EN thêm: "hardly". "horns" vẫn có trong câu mới.

## Phiên chính sau sửa theo tester lô 3 (26/11)

- Agent web mở nguồn cho các câu đổi:
  - 8/4 `explore_like`: ý "nghé mọc sừng khi lớn" không có nguồn tổ chức nào. Ý "trâu cái cũng có sừng" đỡ đủ (ADW *Bubalus bubalis*, National Geographic), nên câu chốt là "Buffalo mums have horns, too."
  - 8/1 `explore_old`: thêm hai trang máy mở được (Hill's, Texas A&M Vet Med).
  - 8/6 `explore_food`: PLoS Genetics mở được nhưng nói dè dặt, nên câu đổi thành "Cats can hardly taste sweet food."
- `validate content`: 0 lỗi, 152 cảnh báo cũ. TTS lại `lon-len`: exit 0. Build gói exit 0, `check-pack` OK, câu mới có trong gói. Bản Release build OK (chưa cài máy thật).
- Thư mục nghe `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l3-nghe-vi/`: lấy lại clip từ gói mới. Bốn clip đổi chữ: 02, 13, 34, 36. `README.txt` đã cập nhật.
- Không chạy lại simulator: lượt này chỉ đổi chữ và nguồn, không đổi code.

## Nghiệm thu PM lô 3 (26/11)

Chế độ auto (Duy 17/11, 22/11). PM chốt theo khuyến nghị và ghi vào "Quyết định đã ghi" (38–41). Việc thuộc Duy ghi ở "Câu hỏi còn mở" (10), không chặn lô 4.

**Kết luận: lô 3 đạt, done 26/11 (chờ Duy commit / nghe clip VI).** Ticket vẫn `in_progress` cho lô 4.

Lô 3 đạt đủ điều kiện ở dòng "Các lô 1–4":
- 53/53 nhóm có `fact` và một dòng `[CẦN KIỂM]` đã mở nguồn. PM grep `^fact.en:` ở 13 bài: #7 28 câu nhóm, #8 25 câu nhóm (không tính 13 `fact` thẻ thưởng), khớp bảng mục 2 và `SK-070-lo3-nguon.md`. Không còn câu "cần mở" hay "đỡ một phần" của lô 3;
- `validate` 0 lỗi (phiên chính, sau lượt sửa theo tester);
- có bảng hệ quả, kèm 18 câu Khởi động; tester đọc cả 18, còn căn cứ;
- tester 0 lỗi chặn; 7 "Nên sửa" đã sửa (bảng 1);
- gói `check-pack` OK sau TTS lại: 211 trang có `fact`, không trang nào quá 12 s (lô 3 dài nhất 9,93 s);
- đã mở #8 bài 1 trên iPhone 16, có ảnh lúc nút còn khoá (`sk070-l3-shots/`).

Tester **chưa rà lại** bốn câu đổi sau tester (`#8/4 explore_butterfly`, `explore_like`, `#8/3 explore_ducklings`, `#8/6 explore_food`). PM đã mở bài, đọc dòng `[CẦN KIỂM]`, đếm từ và mở ảnh `explore_like` (bảng 1). Phiên chính đã chạy `validate`, TTS, build, `check-pack`. Tester rà lại ở đầu vòng lô 4, như lô 1, lô 2.

Lượt rà lại lô 2 (brief lô 3 mục 6) đã xong: tám câu đổi đúng trong gói, câu q2 #5/2 đúng (LC1 đóng), NS1, NS7, NS8 đạt, hai trang VI đo lại 9,61 s và 8,76 s. Chế độ chỉ Tiếng Việt với #5 bài 2 đã chạy trên iPhone 16.

### 1. "Nên sửa" của tester lô 3

PM mở bài đối chiếu ngày 26/11.

| Mục | Kết | Bằng chứng (PM đọc bài) |
| --- | --- | --- |
| NS1 · `#8/4 explore_butterfly` trái ảnh ("hide eggs under leaves") | đã sửa, đúng | `lon-len/04:193–196` "Cabbage white butterflies lay eggs one by one." · "Bướm cải trắng đẻ trứng từng quả một." (8 từ). Hai nguồn đều có chữ "singly" (UC IPM, UMaine). Khớp phần trứng của hình vòng (ba quả trứng rời trên mặt lá, tester mô tả). Vẫn mang ý q3 qua tên "cabbage white" |
| NS2 · `explore_like` mới một tổ chức | đã sửa | `lon-len/04:126`: ADW *Bubalus bubalis* ("Both sexes bear horns…") và National Geographic ("they also have horns"). Câu đã đổi nên nguồn FAO cũ bỏ |
| NS3 · `explore_like` trùng ảnh, trùng ý ô Milk, không nói ý ô | đã sửa phần chữ; ảnh còn một việc | `:124–125` "Buffalo mums have horns, too." · "Trâu mẹ cũng có sừng đấy." (5 từ, chữ in 11). Hết trùng ý với `#8/2 explore_calf`, hợp ý "Like mum", không nói ý sửa q6. **PM mở ảnh trong gói** (`content/.build/pack/assets/39b83a2a….jpg`, chung với ô Milk): chỉ thấy thân sau trâu mẹ và nghé đang bú, không thấy đầu, không thấy sừng. Dòng `>` `:127` ghi "khớp ảnh (trâu mẹ có sừng đứng cạnh nghé)" là sai. Không chặn: câu không trái ảnh, đúng nguồn. Quyết định 39: content-editor sửa dòng `>`, designer xem cắt riêng ảnh |
| NS4 · `#8/3 explore_ducklings` chép 5/8 từ ví dụ hai | đã sửa | `lon-len/03:187–190` "Little turtles find the ocean on their own." (8 từ), chung hai chữ với ví dụ hai. Nguồn NOAA, NPS giữ. Dòng `>` w2 ở `nui-song-va-bien/05:98` đã theo câu mới; chữ cũ "by themselves" chỉ còn trong dòng ghi lịch sử |
| NS5 · `explore_old`, `explore_food` không trang nào mở được bằng máy | đã sửa | `lon-len/01:173`: Texas A&M Vet Med, Hill's, agent web mở lại được cả hai. `lon-len/06:132`: PLoS Genetics mở được; câu đổi "Cats can hardly taste sweet food." cho sát "may be unable". Quyết định 30: "hardly" là từ ngoài duy nhất |
| NS6 · bảng soát gần trùng dùng câu cũ | đã sửa | Mục 3 "Content-editor lô 3" nay dùng chữ chốt (Stem, Grow up, Air, Food, No water, Water, Like mum, Butterfly, Ducklings), có dòng "ducks lay eggs" (góp ý 8). Sót một chữ cũ ở mục 4 dòng #7/5 Flowers ("Many flowers…"): PM sửa ngay trong ticket |
| NS7 · hai số nhỏ ở bảng mục 2 | đã sửa | #7/2 No light chữ in 12; câu mở đầu ghi ba câu có số ("Ten o'clock", "three days", "One day") |

Ba việc PM giao thêm trước TTS (No water, Caterpillar, `noses|thorn|itch`): tester xác nhận đạt.

### 2. Góp ý của tester lô 3

| Góp ý | Kết |
| --- | --- |
| 2, 3, 8 | Content-editor đã làm. PM xem `lon-len/06:174`: dòng `>` ô Air còn một câu luật 7, có câu "không nói con vật cần thứ khác nhau" |
| 1, 4 · ô Food, Air #8/6 nói con vật không có trong ảnh; "mouse" ở q4 | Giữ (Quyết định 38). Có dòng `>` luật 7; chuột vẫn là lựa chọn sai rõ của q4 (trâu không ăn chuột). Thành luật lô 4 (Quyết định 40) |
| 5 · lỗ đáy hay đĩa hứng cho bộ ba chậu | Không làm trong SK-070 (Quyết định 38). Bộ ba chậu là hình của q3, q4, `order_sequence`; thêm đĩa hứng ở một chậu có thể thành dấu hiệu lạ. Bằng chứng q6 nay là câu bé nghe, đủ theo Quyết định 33. Designer xem lại khi Duy góp ý #7 (SK-051) |
| 6 · `explore_dark` gọi tên "bean sprouts" (đáp án q5) | Giữ (Quyết định 38, lý do ở đó) |
| 7 · ô Round leaves nói quả bàng | Giữ. Thành luật lô 4 (Quyết định 40) |
| 9 · VI rộng hơn EN | Giữ (Quyết định 41) |
| 10 · ước thời lượng lệch từng trang | Giữ hệ số, đổi cách dùng (Quyết định 41) |
| 11 · chưa có danh sách Starters/Movers | Làm ở lượt rà chung sau lô 4 (Quyết định 30, 41) |
| 12 · hạt cọ trên ảnh hạt mít | Giữ. Ô tên "Shapes and sizes" nói chung; có dòng `>` |
| 13 · hai điều về cây dừa trong một bài | Giữ. Khác ý; thẻ chỉ hiện ở Thưởng |

### 3. Câu content-editor còn để PM

| Câu | Quyết định |
| --- | --- |
| "Chốt nguồn" còn mở 1 (`explore_like` nguồn hai) | Hết: câu đã đổi, hai nguồn đã mở |
| "Chốt nguồn" còn mở 2 (`#7/3 explore_tree` cành bàng toả tầng) | Designer xem ảnh ở lô 4 (mục 4). Không thấy tầng thì content-editor ghi dòng `>` luật 7; câu không trái ảnh nên giữ |
| Mục 8 câu 6 · tên thẻ "Cabbage white" hay "Small white" | Giữ "cabbage white" (tên quen của UC IPM, UMaine). Nếu người chuyên môn đổi tên thẻ thì đổi `fact` ô Butterfly cùng lượt, câu thay đã sẵn |
| Mục 8 câu 5 · các câu cần chuyên môn xem | Chuyển vào danh sách `[CẦN KIỂM]` (mục 4) |

### 4. Chưa kiểm

**Cần máy thật của Duy** (không chặn lô 4):
- nghe 40 clip VI lô 3 (mục 5);
- VoiceOver, Giảm chuyển động, iPad: như lô 0–2, xem thêm một bài lô 3 (đề xuất #8 bài 1, trang 5 nhóm);
- bản Release lô 0–3 trên iPhone của Duy (đã build OK, chưa cài).

**Agent làm được, chuyển sang lô 4:**
- tester rà lại bốn câu đổi sau tester lô 3 (đầu vòng lô 4);
- designer xem ba ảnh: `explore_like` (Quyết định 39), `#7/3 explore_tree` (cành bàng có toả tầng không), `#7/4 explore_changes` (hoa ớt có trắng không);
- clip EN lô 3 (content-editor đề nghị nghe "palm", "soak", "o'clock", "chillies", "sugarcane", "faraway", "beak tooth", "sheds", "curl", "slower", "hardly"): chưa ai nghe; ghi vào danh sách nghe cho Duy;
- LUFS clip `fact`: chưa đo, như lô 0–2.

**Chờ chuyên môn** (`[CẦN KIỂM]`): 53 dòng `fact` lô 3. Tester lô 3 tự xác nhận nguyên văn ở 51/53 ô; hai ô còn lại đã có nguồn mở lại được ở lượt sửa. **Hai mươi trang chặn máy** phải mở bằng trình duyệt (danh sách ở "Tester lô 3", Chưa kiểm: kew.org, ask.ifas.ufl.edu, extension.umn.edu, cdc.gov, vcahospitals.com, PMC, EurekAlert…). Chuyên môn nên đọc:
- "Banana stems are made of rolled leaves." (bẹ lá);
- "A calf's first milk helps keep it healthy." (nguồn nói bê, áp cho nghé);
- "Seeds from dry pods can be planted again.";
- "Young sunflowers follow the Sun across the sky." (hai báo khoa học tường thuật bài *Science*);
- "Tree trunks are stems made of wood.", "A cow breathes much slower than a mouse." (đỡ một phần lúc chốt nguồn, nay đỡ đủ);
- "Some palm seeds are bigger than your head." (suy từ cỡ hạt).

### 5. Câu cho Duy (không chặn lô 4)

1. **Nghe 40 clip VI lô 3** ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l3-nghe-vi/` (có `README.txt`; clip 22 là EN).
   - `01` "lá **mọng**": máy nghe thành "lá mỏng", tức nghĩa ngược với EN "thick". Nếu anh nghe sai, PM đề xuất đổi thành "lá dày" (khớp "thick").
   - `02` "**Trâu** mẹ cũng có sừng đấy.": máy nghe "châu". Nếu sai, đề xuất "Con trâu mẹ cũng có sừng đấy." (thêm chữ dẫn, như lô 3 đã làm ở câu khác).
   - Rồi `03`–`16`: mười bốn câu đổi khi chốt nguồn.

   Clip nào sai thì content-editor đổi chữ ở lượt sửa đầu lô 4.
2. **Commit lô 3.** PM đề xuất một commit SK-070 lô 3, gồm:
   - `content/explorer/cay-quanh-em/`, `lon-len/` (13 bài và hai `_topic.md`);
   - lượt sửa đầu: `thoi-tiet-va-cac-mua/_topic.md`, `05-muoi-hai-thang.md`, `co-the-cua-em/05-nhin-ngui-va-nghe.md`;
   - dòng `>` câu w2 ở `nui-song-va-bien/05-bai-bien-dao-va-vinh.md`;
   - `tools/content-cli/tts-vi/variants.json` (đổi trong lượt TTS; anh xem diff);
   - `docs/backlog/SK-070-lo3-nguon.md` (file mới), ticket này, `docs/backlog/README.md`, `docs/tasks.md`.

   `apps/ios/Packages/SKKit/Package.resolved` (chưa theo dõi) không thuộc lô 3.
3. Các câu cũ vẫn còn: chữ khung ở chế độ Tiếng Việt (A/B/C, PM đề xuất B); nghe clip VI lô 0–2; xem trên máy (bản Release lô 0–3), VoiceOver, Giảm chuyển động, iPad; bạn đồng hành lên header; `fact` cho Discoverer; SK-053 (tên EN #8, `level`, ảnh c12, c15), SK-058 (#9), SK-061 (#10) chờ anh review.

### 6. Kế hoạch lô 4 (#9 *Núi, sông và biển* 6 bài, #10 *Bầu trời ngày và đêm* 6 bài)

12 bài, **48 nhóm** `explore_groups` (PM đếm `#### group explore_` ngày 26/11: mỗi bài 4). Thư mục: `content/explorer/nui-song-va-bien/`, `bau-troi-ngay-va-dem/`. Đây là lô cuối của bảng B7: xong lô 4 thì 64 bài, 259 nhóm Explorer đều có `fact`.

**Thứ tự** (như lô 3):
1. **Content-editor, lượt sửa đầu** (dòng ghi chú; chữ bé nghe chỉ đổi khi Duy báo clip sai):
   - sửa dòng `>` `lon-len/04:127` theo Quyết định 39 (ảnh không thấy sừng);
   - clip VI Duy báo sai ("mọng", "trâu"), nếu có.
2. **Designer, song song với 1:** xem ba ảnh ở mục 4; với `explore_like` làm theo Quyết định 39. Ghi kết quả vào ticket; ảnh đổi thì phiên chính đóng gói lại #8 cùng lượt lô 4.
3. **Content-editor soạn `fact`:** #9 trước, rồi #10. Mỗi câu kèm 2 link, ghi vào `docs/backlog/SK-070-lo4-nguon.md`.
4. **Phiên chính giao agent có web mở link** (song song với 3). Content-editor chốt `[CẦN KIỂM]` từ kết quả mở link. Câu nào đổi thì làm lại **mọi** bảng bàn giao của ô đó.
5. **Phiên chính:** `validate`, rồi `tts` EN, VI, rồi `build --require-lang en,vi`, rồi `check-pack`. Đo thời lượng giọng đầu.
6. **Tester:** F1–F2 cho lô 4, cộng rà lại bốn câu đổi sau tester lô 3. Cắt clip VI cần nghe **sau** lượt TTS cuối.
7. **Phiên chính, một lượt chạy thử trên iPhone 16** (luật G):
   - mở một bài lô 4 (đề xuất #10 bài 1, có ô Keep eyes safe);
   - chế độ chỉ Tiếng Việt: mở #8 bài 4 trang Like mum (câu và ảnh có thể đã đổi);
   - chụp ít nhất một ảnh lúc nút còn khoá.
8. **PM nghiệm thu lô 4**, rồi rà tiêu chí còn lại của cả ticket. Sau lô 4: lượt rà chung từ EN ngoài Starters/Movers cho lô 0–4 (Quyết định 30, 41) thành một việc riêng.

**Phụ thuộc:**
- SK-058 (#9) và SK-061 (#10) đang chờ Duy review: ảnh làng #9 bài 3, khung c1/c7, tên Phong Nha; #10 giữ hay đổi bài 3, bài 6 PM thay. `fact` không dựa vào phần đang chờ. **Làm #10 bài 3 và bài 6 sau cùng**; nếu Duy đổi bài thì content-editor soạn lại `fact` của bài đó.
- Việc "Dọn 'Dùng lại hình' trỏ qua hai chặng" (`docs/tasks.md` mục 4: 18 chỗ #9, 10 chỗ #10) và SK-071 bước 2 sửa cùng file: hai phiên không sửa cùng file một lúc.
- `#9/5` câu w2 dựa vào `fact` `#8/3 explore_ducklings`: giữ, không đổi.

**Bài học từ lô 3** (cộng 12 bài học lô 2 ở "Nghiệm thu PM lô 2" mục 6, 9 bài học lô 1, 8 bài học lô 0)
1. **Mở ảnh đúng khung bé thấy, trong gói** (`content/.build/pack/assets/<asset>.jpg`), không chỉ đọc `image.brief`, `alt` hay ảnh gốc. Ảnh `same_as` dùng chung khung của ô kia. Lô 3: `explore_butterfly` nói trứng giấu dưới lá mà ảnh thấy trứng trên mặt lá (NS1); `explore_like` ghi "khớp ảnh" mà khung không thấy sừng.
2. **Mỗi ô có ít nhất một nguồn mở được bằng máy** (`curl`), không chỉ trình duyệt (NS5). Tránh làm nguồn duy nhất: PMC, EurekAlert, vcahospitals, cdc.gov, extension.umn.edu, ask.ifas.ufl.edu, kew.org.
3. **Đổi câu ở bất kỳ lượt nào thì làm lại mọi bảng bàn giao của ô đó:** bảng `fact`, soát gần trùng, ví dụ bắt buộc, hệ quả, thời lượng (NS6, NS7).
4. **Đếm từ chung với `examples` của chính ô trước khi bàn giao,** ghi mọi cặp chung từ ba chữ liền trở lên vào bảng soát (NS4, góp ý 8).
5. **Hai ô dùng chung ảnh không có `fact` cùng ý; `fact` nói ý của tên ô** (NS3, góp ý 7).
6. **Vật không có trong ảnh ô: tối đa một ô mỗi bài,** trừ khi câu hỏi hay Khởi động cần (Quyết định 40).
7. **VieNeu lô 3:** "mọng" → "mỏng", "trâu" → "châu", "nghé" → "nghẽ". Tránh chữ mà đọc sai một dấu thành nghĩa ngược; chọn từ an toàn hơn từ đầu (ví dụ "dày" thay "mọng").
8. **Ước thời lượng chỉ để lọc** (Quyết định 41): trang ước ≥ 10 s thì rút trước TTS.

**Brief cho content-editor (lô 4)**

> **SK-070 lô 4, Explorer #9 rồi #10, 12 bài, 48 nhóm.**
>
> **Đọc trước:**
> - `content/TEMPLATE.md` đoạn `fact`; `content/rules.json`; memory G1–G5;
> - 13 bài lô 3 làm mẫu (`cay-quanh-em/`, `lon-len/`);
> - ticket SK-070 mục B, Quyết định 21–41, "Bài học" ở "Nghiệm thu PM lô 0" mục 4, "lô 1" mục 7, "lô 2" mục 6, "lô 3" mục 6;
> - `nui-song-va-bien/_topic.md` và `bau-troi-ngay-va-dem/_topic.md`, nhất là mục An toàn và mục "Không dùng".
>
> 1. **Lượt sửa đầu:** dòng `>` `lon-len/04:127` (Quyết định 39: ảnh không thấy sừng, bỏ chữ "khớp ảnh"); clip VI Duy báo sai, nếu có.
> 2. **Soạn `fact`** cho mọi `#### group` của block `explore_groups` ở `nui-song-va-bien/` (6 bài), rồi `bau-troi-ngay-va-dem/` (6 bài; bài 3, 6 làm sau cùng vì SK-061 chờ Duy). Mỗi câu kèm **2 link** từ hai tổ chức, ít nhất một link mở được bằng máy, ghi vào `docs/backlog/SK-070-lo4-nguon.md`. Chỉ chốt `[CẦN KIỂM]` sau khi có kết quả mở link.
>    - *Núi, sông và biển:* không thiên tai, lũ, sóng dữ, đuối nước, người ở mép vực (`_topic.md` An toàn). Ví dụ chung của thế giới (G5): không thêm địa danh Việt Nam mới vào `fact`. Không số lớn (độ cao, chiều dài sông): so với vật quen hoặc bỏ số. Giữ nguyên chữ các nhãn "High land", "Flat land", "Water", "Made by people".
>    - *Bầu trời ngày và đêm:* lời dặn "không nhìn thẳng vào Mặt Trời" đã ở câu chính ô Keep eyes safe bài 1, nên `fact` ô đó **không** nhắc lại và không nói mệnh đề sửa câu q6 `safe_to_look_at_sun` (Quyết định 26, 29). Ở bài 6 ô Day sky, ví dụ một (lời dặn) thôi được đọc: xử lý theo Quyết định 29 và ghi vào bảng. Không nhắc thứ ở `_topic.md` mục "Không dùng" (nhật thực, nguyệt thực, kính thiên văn, phi hành gia, chòm sao nối nét, dải Ngân Hà). Không số khoảng cách, nhiệt độ Mặt Trời, tuổi sao.
>    - Soát với 211 `fact` lô 0–3 cùng ý (lô 1 có cú, dơi, đom đóm; lô 0 có rùa biển, biển; lô 2 có mùa, mưa, nắng).
>    - Liệt kê và xử lý "ví dụ bắt buộc" và lời dặn an toàn của hai `_topic.md` (bài học lô 2 mục 2).
> 3. **Đọc khối `### tray` và mở ảnh trong gói trước khi viết** (bài học lô 3 mục 1). Không sửa khối `### tray`.
> 4. **Bảng hệ quả B4 cho 12 bài,** gồm 18 câu Khởi động trỏ sang #9, #10 (PM grep `recall_from.lesson`, đều nằm trong #9, #10). Căn cứ theo bài học lô 2 mục 1.
> 5. **Bàn giao** ở mục "Content-editor lô 4" của ticket, cùng sáu bảng như lô 3 (bảng `fact` kèm cột "Từ ngoài"; soát gần trùng; ví dụ bắt buộc; hệ quả; thời lượng; chữ nên nghe). Câu đổi ở lượt nào thì sửa mọi bảng ở lượt đó.
>
>    Không chạy lệnh (phiên chính chạy `validate`). Không commit.

**Brief cho tester (lô 4)**

> F1–F2 của SK-070 cho 12 bài lô 4, như tester lô 3: mở mọi link và tìm câu trích nguyên văn; soát gần trùng bằng máy rồi bằng mắt (với 211 `fact` lô 0–3 và mọi chuỗi của chính bài); đối chiếu `fact` với khay Chơi, Quiz, Khởi động; **mở ảnh trong gói** của mọi ô có câu nói điều nhìn thấy được; đo giọng đầu bằng `afinfo`; đọc log Whisper.
>
> Thêm phần rà lại lượt sửa lô 3: bốn câu `#8/4 explore_butterfly`, `explore_like`, `#8/3 explore_ducklings`, `#8/6 explore_food` (chữ trong gói, nguồn, ảnh, Quyết định 26, 30); dòng `>` `lon-len/04:127` sau lượt sửa đầu; nếu designer đổi ảnh `explore_like` thì kiểm câu với ảnh mới.
>
> Cắt clip VI cần nghe từ gói **sau** lượt TTS cuối; ghi kèm clip EN nên nghe. Không chạy simulator. Ghi vào mục "Tester lô 4".

**Brief cho designer (lô 4, việc nhỏ)**

> Xem ba ảnh trong gói, ghi kết quả vào ticket SK-070 mục "Designer lô 4":
> 1. `lon-len/04 explore_like` (đang `same_as` `lon-len/02 explore_calf`): mở ảnh gốc Commons `Water_buffalo_suckling_calf,_Bario,_Sarawak_1.jpg`. Có khung vuông thấy đầu trâu mẹ có sừng cạnh nghé thì cắt riêng cho `explore_like` (bỏ `same_as`, `alt` mới báo content-editor); không có thì giữ, ghi lý do.
> 2. `cay-quanh-em/03 explore_tree`: cành bàng có toả thành tầng không.
> 3. `cay-quanh-em/04 explore_changes`: hoa ớt trong ảnh có trắng không.
>
> Chỉ sửa mục chọn ảnh ở `content/images/explorer/lon-len/` (như lượt ảnh SK-053) và báo phiên chính đóng gói lại. Không sửa chữ bài.

## Bổ sung brief lô 4 (PM 27/11)

PM rà lại kế hoạch lô 4 (mục 6 ở trên) ngày 27/11 sau khi Duy trả lời bản rà template. **Kế hoạch và ba brief vẫn đúng**, trừ bốn điểm dưới đây (Quyết định 42–44). Lô 4 là đợt 1 của [SK-074](SK-074-update-old-lessons-to-template.md).

**Đã kiểm lại ngày 27/11:**
- Lô 3 vẫn chưa commit: các file `cay-quanh-em/*`, `lon-len/*` còn ở trạng thái `M`. Lô 4 sửa trên bản hiện tại; không chờ commit.
- Duy chưa báo clip VI sai ("mọng", "trâu"). Mục 1 của lượt sửa đầu vẫn "nếu có".
- SK-058 (#9) và SK-061 (#10) vẫn chờ Duy. Giữ luật "#10 bài 3, bài 6 làm sau cùng".
- Dòng `>` cần sửa ở `lon-len/04-con-vat-doi-hinh-dang.md` vẫn là dòng 127. Chữ sai ở đó là "nhìn thấy được trong ảnh (trâu mẹ có sừng đứng cạnh nghé)", không phải "khớp ảnh" như brief cũ ghi.

**1. Thêm vào brief content-editor (lô 4):**

> **5′. Dọn "Dùng lại hình" hai chặng** (Quyết định 43), làm **trước** khi soạn `fact` của từng bài.
> - Ở 12 bài #9, #10, với mỗi dòng `image.brief: Dùng lại hình \`<key>\` ở bài \`<chủ đề>/<bài>\``, mở chỗ được trỏ tới. Nếu chỗ đó cũng bắt đầu bằng "Dùng lại hình", đi tiếp tới mục có ảnh thật, rồi viết lại dòng brief trỏ thẳng tới mục đó. Viết theo TEMPLATE đoạn **Dùng lại hình**; bài ở nhóm tuổi khác thì ghi cả nhóm tuổi, ví dụ `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Chép lại phần từ khoá của chỗ gốc.
> - Danh sách đã biết: #9 có 18 chỗ (SK-058 n5 có 14 chỗ trỏ `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` `explore_fields`, gốc thật là `discoverer/khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice`). #10 có 10 chỗ (SK-061 n5: `02:275`, `02:383`, `03:101`, `03:111`, `03:255`, `03:342`, `03:450`, `03:527`, `06:118`, `06:348`, trỏ `co-the-cua-em/nam-giac-quan-cua-em`, gốc thật ở `discoverer/nao-bo-va-giac-quan/…`). Số dòng có thể đã lệch; tìm bằng nội dung.
> - **Không đổi** key, `image.alt` hay `same_as` trong `content/images/`. Riêng `alt` của chỗ gốc mà khác `alt` đang dùng thì giữ `alt` đang dùng, ghi một dòng vào bảng.
> - Bàn giao bảng "Dọn Dùng lại hình": file:dòng, trỏ cũ, trỏ mới. Tổng phải là 28 chỗ, hoặc ghi lý do nếu khác.
>
> **6′. #9 bài 3** (Quyết định 44): `fact` của bài `03-dong-bang-va-ruong-lua.md` nói về đồng bằng nói chung (đất phẳng, sông bồi đất, cây cỏ, con vật), không nhắc lúa, ruộng hay Việt Nam. Không sửa tên bài hay ý chính trong lô 4; SK-075 sẽ sửa.
>
> **Sửa mục 1 của brief:** dòng `>` `lon-len/04:127` bỏ cụm "nhìn thấy được trong ảnh (trâu mẹ có sừng đứng cạnh nghé)" và ghi theo luật 7: khung ảnh chỉ thấy thân sau trâu mẹ và nghé, không thấy sừng.

**2. Thêm vào brief tester (lô 4):**

> Chạy lại máy kiểm "Dùng lại hình" như tester SK-058 (`reuse.py`) trên cả `content/explorer/`. Kết quả phải là 0 chỗ trỏ hai chặng và mọi chỗ trỏ tới key có thật. Đối chiếu bảng "Dọn Dùng lại hình" của content-editor (28 chỗ). *(Đổi 27/11, Quyết định 52: 0 chỗ hai chặng ở #9, #10; bảng 24 dòng. Máy chạy trên cả `content/explorer/` vẫn báo 18 chỗ ở chủ đề khác, ghi lại danh sách, không tính là lỗi lô 4.)* Kiểm `fact` #9 bài 3 theo Quyết định 44.

**3. Brief designer:** không đổi.

**4. Phiên chính:** phần dọn hình không cần thêm bước, vì dòng brief không phải chữ bé đọc hay nghe và không đổi ảnh. `validate` phải 0 lỗi như cũ. Đóng gói lô 4 như mục 6 bước 5. PM chưa kiểm `image.brief` có vào gói hay không: nếu `check-pack` báo ảnh khác so với trước lượt dọn thì dừng và ghi vào ticket.

**Tiêu chí thêm cho lô 4** (PM nghiệm thu cùng dòng "Các lô 1–4"):
- [ ] `content/explorer/nui-song-va-bien/`, `bau-troi-ngay-va-dem/` có 0 chỗ "Dùng lại hình" trỏ hai chặng (máy của tester); bảng dọn hình có trong ticket. *(Đổi 27/11, Quyết định 52: bảng là 24 dòng, không phải 28; 18 chỗ hai chặng ở chủ đề khác làm trong SK-074.)*
- [ ] `fact` #9 bài 3 không có "rice", "lúa", "ruộng", "Vietnam", "Việt Nam".

## Designer lô 4 (27/11)

Xem ba ảnh theo brief designer lô 4 (mục 6). Mở ảnh đúng khung bé thấy trong gói (`content/.build/pack/assets/<asset>.jpg`) và ảnh gốc trên Commons. Ảnh xem trước (khung mới `explore_like`: `like_crop.jpg`) ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l4-img/`.

| Ô | Ảnh trong gói | Kết | Việc |
| --- | --- | --- | --- |
| `lon-len/04 explore_like` "Like mum" · fact "Buffalo mums have horns, too." | `39b83a2a….jpg` (chung khung ô Milk bài 2): thân sau trâu mẹ và nghé đang bú, không thấy đầu, không thấy sừng | **Đã cắt riêng.** Ảnh gốc Commons `Water_buffalo_suckling_calf,_Bario,_Sarawak_1.jpg` (3072×2304) thấy rõ đầu trâu mẹ cúi gặm cỏ với hai sừng cong màu ngà; lượt 2 SK-053 đã cắt bỏ đầu này cho ô Milk. Khung vuông mới `left 0.06, top 0.01, width 0.735, height 0.98` thấy cả trâu mẹ (đầu, hai sừng ở góc trái dưới) và nghé đứng bú phía sau. Mẹ và con cùng dáng, cùng màu, nên khớp cả ý ô "Like mum" lẫn `fact` | Đã sửa `content/images/explorer/lon-len/con-vat-doi-hinh-dang.json`: bỏ `same_as`, thêm mục ảnh riêng (cùng nguồn, tác giả watchsmart, CC BY 2.0, kiểm lại trên Commons 27/11). `checkSelection` 0 lỗi. Không mục nào khác trỏ `same_as` tới `explore_like`. Ô Milk bài 2 giữ nguyên khung |
| `cay-quanh-em/03 explore_tree` "A tree is a plant" · fact "Indian almond branches grow out like steps." | `7e1d70f6….jpg`: một cây bàng đứng riêng trên bãi biển, tán rộng và dẹt, cành toả ngang | **Không thấy tầng.** Tán là một khối lá liền, bị gió biển uốn; bé thấy cành "toả ra" nhưng không thấy "bậc thang". Câu không trái ảnh. Đây là ảnh gốc của cả chủ đề (q1, q4, q5, q6, `vocab.tree`, bài 6 w1, w2, q1, q5 dùng lại), nên không đổi ảnh. Đã tìm thêm trên Commons (CC0, PD, CC BY) mà chưa thấy ảnh cây bàng nào thấy tầng rõ trên nền sạch. Ảnh gần nhất là `Tropical_almonda_tree.jpg` (CC0 theo kết quả tìm): cây bàng non có hai tầng cành, nhưng nền rối (nhà, tấm tôn, cây to phía sau). Không đề xuất | Theo "Nghiệm thu PM lô 3" mục 3: content-editor ghi dòng `>` luật 7 ở `cay-quanh-em/03:108` (khung ảnh thấy cành toả ngang thành một tán rộng, không thấy tầng; câu không trái ảnh). Nếu PM muốn câu khớp hẳn ảnh: câu thay đã có sẵn ở dòng 108 (cần nguồn mới) |
| `cay-quanh-em/04 explore_changes` "Bud, flower, fruit" · fact "Most chillies start as small white flowers." | `e3401648….jpg`: cành ớt có hai quả ớt xanh dài, một bông hoa ớt năm cánh **trắng**, nhị tím, ở giữa tiền cảnh; nụ xanh nhỏ ở cành trái | **Khớp.** Hoa trắng, nhỏ, rõ; đủ nụ, hoa, quả cho ý ô. Một điểm nhỏ: nền mờ hai bên có hoa vàng to của cây khác (giống hướng dương). Hoa ớt trắng ở tiền cảnh rõ hơn nhiều nên không cần cắt lại | Không. Dòng `>` `:189` ("hoa trắng nhỏ, đúng ảnh") đúng |

**Việc giao content-editor** (ảnh `explore_like` đã đổi; designer không sửa chữ bài):
1. `lon-len/04-con-vat-doi-hinh-dang.md` ô `explore_like`, dòng `image.brief`: thôi "Dùng lại hình `explore_calf`…". Đề xuất: "[ảnh] Trâu mẹ có hai sừng cong cúi gặm cỏ, nghé đứng phía sau bú sữa, thấy cả hai con; đồng cỏ, trời sáng; không người, không chữ. Khung vuông ô Học, cắt riêng từ cùng ảnh gốc của ô `explore_calf` bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): water buffalo mother horns calf; water buffalo cow and calf grazing". Dòng phải kết thúc bằng "Từ khoá tìm ảnh (EN): …" (luật `image_brief_keywords`).
2. `image.alt`: "A buffalo calf drinking milk" / "Nghé đang bú sữa" vẫn đúng, nhưng chưa nói trâu mẹ. Đề xuất "A buffalo mum and her calf" / "Trâu mẹ và nghé". `alt` không qua TTS nên chữ "trâu", "nghé" không vướng VieNeu.
3. Dòng `>` luật 7 `:128`: khung mới thấy đầu trâu mẹ có hai sừng và nghé, nên câu nay nói điều nhìn thấy được. Bỏ ý "không thấy sừng" và "designer xem ảnh gốc".
4. Không đổi `fact`, câu chính, ví dụ. Ví dụ một "a calf looks like a small buffalo" nay khớp ảnh hơn (thấy cả hai con).

**Phiên chính:** `images fetch` cho `lon-len/con-vat-doi-hinh-dang` (tải lại cùng ảnh gốc, cắt khung mới), rồi `build`, `check-pack` cùng lượt lô 4. Asset `explore_like` sẽ khác `39b83a2a…`; ô Milk bài 2 giữ asset cũ. **Tester:** kiểm câu "Buffalo mums have horns, too." với asset mới (sừng phải thấy rõ ở cỡ ô Học trên iPhone 16); đây là mục "nếu designer đổi ảnh `explore_like`" trong brief tester.

**Còn chưa chắc:** chưa xem khung mới qua `images fetch` thật (chỉ xem bản cắt từ ảnh 1280 px của Commons; khung mới ra khoảng 940 px, lớn hơn ô Milk 620 px). Chưa xem trên máy.

## Content-editor lô 4 (27/11)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Làm theo "Nghiệm thu PM lô 3" mục 6 và "Bổ sung brief lô 4 (PM 27/11)", Quyết định 21–45, bài học lô 0–3. Không chạy lệnh (phiên chính chạy `validate`). **Chưa mở link nào** (phiên này không có công cụ web): mọi dòng `[CẦN KIỂM]` lô 4 ghi "Nguồn đề xuất (chưa mở)"; danh sách cho agent web ở `docs/backlog/SK-070-lo4-nguon.md` (ý trang cần nói, hai tổ chức, cột "Máy", độ chắc, câu thay). **Chưa mở ảnh trong gói** cho từng ô (bài học lô 3 mục 1): content-editor đọc `image.brief`, `alt` và ghi chú "Ảnh đã chọn" của designer; mọi câu nói điều nhìn thấy được có dòng `>` luật 7 để tester mở ảnh. Không sửa khối `### tray`, không đụng `content/images/`. Không commit.

**File đã sửa**
- `content/explorer/nui-song-va-bien/01`…`06`, `_topic.md` (mục An toàn).
- `content/explorer/bau-troi-ngay-va-dem/01`…`06`, `_topic.md` (mục An toàn).
- Lượt sửa đầu: `content/explorer/lon-len/04-con-vat-doi-hinh-dang.md`.
- Theo "Designer lô 4" (phiên chính chuyển 27/11): `lon-len/04` ô `explore_like` (`image.brief` riêng, `alt` mới, dòng `>` ảnh); `cay-quanh-em/03-cay-to-re-than-canh-la.md` dòng `>` luật 7 ô `explore_tree`. `cay-quanh-em/04 explore_changes`: khớp, không sửa.
- `docs/backlog/SK-070-lo4-nguon.md` (mới), mục này.

Mỗi bài có một dòng `> SK-070 lô 4` ở đầu mục Học (ý nào chuyển, ý nào không, vì sao); dòng "Chữ cần dạy trước khi hỏi" cũ nay ghi "(trước SK-070)"; các dòng `>` dưới câu hỏi từng nói "ví dụ …" đã sửa ở `nui-song-va-bien/01` q4, `02` q5, `05` w3.

### 1. Lượt sửa đầu

| Chỗ | Đã làm | Clip |
| --- | --- | --- |
| `lon-len/04:127` (Quyết định 39) | Bỏ cụm "nhìn thấy được trong ảnh (trâu mẹ có sừng đứng cạnh nghé)", thay "một chi tiết bất ngờ về trâu mẹ" | không |
| `lon-len/04` ô `explore_like` (sau "Designer lô 4") | `image.brief` riêng theo đề xuất designer (kết thúc "Từ khoá tìm ảnh (EN): water buffalo mother horns calf; water buffalo cow and calf grazing"); `alt` "A buffalo mum and her calf" · "Trâu mẹ và nghé"; dòng `>` ảnh: khung mới thấy đầu trâu mẹ, hai sừng, nghé bú phía sau, câu nói điều nhìn thấy được. `fact`, câu chính, ví dụ không đổi | không (`alt` không qua TTS) |
| `cay-quanh-em/03:108` ô `explore_tree` | Dòng `>` luật 7: khung thấy cành toả ngang thành một tán rộng, không thấy tầng; câu không trái ảnh; giữ câu, câu thay ghi sẵn | không |
| Clip VI Duy báo sai ("mọng", "trâu") | Chưa có báo | |

### 2. Dọn "Dùng lại hình" (Quyết định 43)

Content-editor đi lại từng chỗ "Dùng lại hình" của 12 bài, mở mục được trỏ tới (cả trong bài, sang bài khác, sang Discoverer) và xem mục đó có phải "Dùng lại hình" nữa không. **Kết quả khác con số 28 của brief:**

- **#10: 7 chỗ trỏ hai chặng thật** (không phải 10). SK-061 n5 kê 10 chỗ; ba chỗ của bài 3 (`tray_rooster` `03:255`, `q2_rooster` `03:342`, `q5_rooster` `03:450`) nay là `[hình vẽ]` riêng (lượt vẽ lại kệ bài 3, designer 20/11), không còn "Dùng lại hình".
- **#9: 0 chỗ trỏ hai chặng.** 14 chỗ ruộng lúa của SK-058 n5 đã được trỏ thẳng về `khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice` ở lượt sửa 19/11 (SK-058 "Rà chữ tester lượt 2" n5 đóng, `reuse.py` 0 chỗ hai chặng), nhưng chưa ghi nhóm tuổi. Content-editor thêm `discoverer/` cho 14 chỗ này và 3 chỗ `explore_land` cũng trỏ sang Discoverer (`be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`), theo TEMPLATE đoạn Dùng lại hình và brief ("bài ở nhóm tuổi khác thì ghi cả nhóm tuổi"). `parseReuse` (`tools/content-cli/src/images/slots.ts`) đọc được đường ba phần (lấy hai phần cuối), nên không đổi kết quả máy.
- Con số "18 chỗ ở #9" của `docs/tasks.md` có lẽ lấy từ ghi chú SK-058 n5 lượt 2 ("script tìm thấy 18 chỗ trỏ hai chặng ở sáu chủ đề khác": `thoi-tiet-va-cac-mua`, `cay-quanh-em`, `thoi-tiet-va-thien-tai`, `an-uong-lanh-manh`), không phải #9. Mười tám chỗ đó ngoài phạm vi lô 4 (đề xuất PM đưa vào một đợt SK-074 sau).

Tổng đã sửa: **24 dòng** (7 hai chặng + 17 thêm nhóm tuổi). Không đổi key, `alt`, `same_as`; mọi chỗ gốc có `alt` trùng `alt` đang dùng (đã so: "A rooster crowing", "An eye", "An ear", "A rainbow over green fields", "A green rice field", "Hills, mountains and a village"). Số dòng là số **trước khi thêm `fact`** (sau khi thêm, dòng lệch xuống; tìm bằng nội dung).

| File:dòng | Mục | Trỏ cũ | Trỏ mới |
| --- | --- | --- | --- |
| `bau-troi-ngay-va-dem/02:270` | `tray_rooster` | `tray_rooster` ở `co-the-cua-em/nam-giac-quan-cua-em` (mục đó trỏ tiếp `w1` Discoverer) | `w1` ở `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the` |
| `bau-troi-ngay-va-dem/02:379` | `q3_rooster` | như trên | như trên |
| `bau-troi-ngay-va-dem/03:101` | `w2_eye` | `explore_see` ở `co-the-cua-em/nam-giac-quan-cua-em` (trỏ tiếp `w1_eye`) | `w1_eye` ở `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the` |
| `bau-troi-ngay-va-dem/03:111` | `w2_ear` | `explore_hear` ở `co-the-cua-em/nam-giac-quan-cua-em` (trỏ tiếp `w1_ear`) | `w1_ear` ở `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the` |
| `bau-troi-ngay-va-dem/03:533` | từ `morning` | `tray_rooster` ở `co-the-cua-em/nam-giac-quan-cua-em` | `w1` ở `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the` |
| `bau-troi-ngay-va-dem/06:118` | `w3_rooster` | như trên | như trên |
| `bau-troi-ngay-va-dem/06:346` | `q1_rainbow` | `tray_rainbow` ở `co-the-cua-em/nam-giac-quan-cua-em` (trỏ tiếp `tray_rainbow` Discoverer) | `tray_rainbow` ở `discoverer/nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao` |
| `nui-song-va-bien/01:123`, `:354`, `:516` | `explore_high`, `q2`, từ `land` | `explore_land` ở `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` | `explore_land` ở `discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` |
| `nui-song-va-bien/01:141`, `:254`, `:343`, `:400`, `:539` | `explore_flat`, `tray_fields`, `q1_fields`, `q3_fields`, từ `flat` | `q2_rice` ở `khung-long/trai-dat-rat-lau-ve-truoc` | `q2_rice` ở `discoverer/khung-long/trai-dat-rat-lau-ve-truoc` |
| `nui-song-va-bien/02:281`, `:349`, `:427`, `:471` | `tray_fields`, `q1_fields`, `q4_fields`, `q5_fields` | như trên | như trên |
| `nui-song-va-bien/03:86`, `:175`, `:249`, `:374`, `:491` | `w2`, `explore_rice`, `tray_fields`, `q3`, từ `rice_field` | như trên | như trên |

Các chỗ khác content-editor đã mở và thấy trỏ thẳng về mục có ảnh thật: mọi `w1` hàng rào tre; `oc-bach-tuoc` `q3`; `nam-cuc` `explore_land`; `ca-va-luong-cu` `q1`; `thoi-tiet-hom-nay` `explore_cold`, `tray_tshirt`, `explore_cloudy`; `chuoi-thuc-an-la-gi` `tray_straw`; `noi-song-cua-cay` `tray_rice`; `rung-ngap-man-va-dam-lay` `explore_swamp`; `con-vat-de-trung` `tray_turtles`; `cay-can-gi-de-lon` `explore_needs`; `dong-vat-co-vu` `explore_fur`, `tray_bat`; `con-vat-doi-hinh-dang` `q4_butterfly`; `mua-lai-ve` `star_lantern_card`; mọi chỗ trỏ trong #9, #10. Tester chạy `reuse.py` xác nhận.

### 3. Bốn mươi tám câu `fact`

Số từ đếm như câu chính (tách theo khoảng trắng; "grown-up", "grown-ups", "Moon's" là một từ). "Chữ in" = câu chính cộng `fact` (tối đa mười lăm). "Mang ý": `fact` mang ý của ví dụ, lời dặn an toàn hay bằng chứng. "Ngoài ảnh": câu nói vật không có trong ảnh ô (Quyết định 40: tối đa một ô mỗi bài, trừ khi câu hỏi cần). Cột cuối: từ EN ngoài Starters/Movers và ngoài từ của chính bài (ước lượng; Quyết định 30, tối đa một). Một câu có số: "six" (10/1), không quá mười (sửa 27/11 theo tester lô 4 Ghi chú 1; bản trước ghi nhầm "Hai câu"). Không câu nào có số khoảng cách, nhiệt độ, tuổi sao.

*Núi, sông và biển*

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý / ghi chú | Từ ngoài |
| --- | --- | --- | --- | --- | --- |
| 1 · From up high | In a cup, sea water looks clear. (7) | Đựng trong cốc, nước biển trông trong veo. | 15 | | clear (?) |
| 1 · High land | Tea for drinking often grows on hills. (7) | Chè để pha nước uống thường được trồng trên đồi. | 13 | | tea (?) |
| 1 · Flat land | On some plains, grass grows taller than you. (8) | Ở vài đồng bằng, cỏ mọc cao hơn cả em. | 13 | ngoài ảnh (cỏ đồng cỏ) | |
| 1 · Water on land | River water is not salty like the sea. (8) | Nước sông không mặn như nước biển. | 15 | | salty (có ở w1) |
| 2 · Mountain | Mountain goats can stand on very steep rocks. (8) | Dê núi đứng vững được trên vách đá rất dốc. | 15 | ngoài ảnh (dê) | goats (?) |
| 2 · Hill | Tea plants can grow into tall trees. (7) | Cây chè có thể mọc thành cây cao to. | 14 | đổi 27/11 (Quyết định 50; cũ "Tea bushes …") | tea (?) |
| 2 · Fansipan | Fansipan stands in a long row of mountains. (8) | Phan Xi Păng nằm giữa một dãy núi dài. | 15 | | row (?) |
| 2 · Cool up high | Some mountain tops are above the clouds. (7) | Có những đỉnh núi cao hơn cả mây. | 15 | đổi 27/11 (Quyết định 51; cũ "People call this a sea of clouds."); bám ảnh, mang ý ví dụ hai | |
| 3 · Plain | Some zebras are called plains zebras. (6) | Có loài ngựa vằn tên là ngựa vằn đồng bằng. | 12 | ngoài ảnh (ngựa vằn) | zebras (?) |
| 3 · Near rivers | On flat land, rivers bend like a snake. (8) | Ở chỗ đất bằng, sông uốn lượn như con rắn. | 14 | | bend (?) |
| 3 · Villages and towns | Seen from up high, towns glow at night. (8) | Ban đêm, nhìn từ trên cao, phố sáng đèn. | 15 | ban đêm (luật 7) | glow (?) |
| 3 · Rice fields | Many farms grow food on plains. (6) | Nhiều nông trại trồng lương thực trên đồng bằng. | 13 | Quyết định 44; đổi 27/11 (chốt nguồn; cũ "Lots of our food grows on plains." đỡ một phần) | |
| 4 · River | Rivers can be deep; stay with grown-ups. (7) | Sông có chỗ rất sâu, em nhớ đi cùng người lớn nhé. | 15 | lời dặn an toàn bắt buộc (ví dụ ba); đổi 27/11 (Quyết định 46; cũ "Stay with a grown-up on slippery banks.") | deep (?) |
| 4 · Lake | Calm lakes show the trees like a mirror. (8) | Mặt hồ lặng in bóng cây như tấm gương. | 15 | | mirror (?) |
| 4 · The Mekong | Some catfish here grow longer than a bed. (8) | Có loài cá tra dầu ở đây dài hơn chiếc giường. | 15 | ngoài ảnh (cá) | catfish |
| 4 · By the river | Many old cities grew up beside big rivers. (8) | Nhiều thành phố xưa mọc lên bên sông lớn. | 15 | | cities (?) |
| 5 · Sandy beach | Some white sand is made of tiny shells. (8) | Có loại cát trắng làm từ vỏ sò tí xíu. | 15 | | shells (?) |
| 5 · Rocky beach | Wet rocks are slippery, so stay with grown-ups. (8) | Đá ướt rất trơn, em nhớ ở cạnh người lớn nhé. | 15 | lời dặn an toàn bắt buộc (gộp ví dụ ba ô Sandy beach và ví dụ ba ô Rocky beach) | slippery |
| 5 · Island | Seabirds come back to the same island. (7) | Chim biển bay về đúng hòn đảo cũ. | 14 | **bằng chứng q6** `islands_float` (ngoại lệ Quyết định 33, Quyết định 48); ngoài ảnh (chim), câu hỏi cần; đổi 27/11 (cũ "Seabirds return to the same island each year.") | seabirds |
| 5 · Bay | Over many years, waves can make bays. (7) | Qua rất nhiều năm, sóng biển có thể tạo nên vịnh. | 15 | đổi 27/11 (tester lô 4 Nên sửa 1; cũ "This bay is round, like a bowl." trái ảnh); không chỉ trỏ ảnh; **nguồn chưa mở** | |
| 6 · Cave | In dark caves, stay with a grown-up. (7) | Trong hang tối, em nhớ ở cạnh người lớn nhé. | 15 | lời dặn an toàn bắt buộc (ví dụ ba) | |
| 6 · Dark and cool | Some cave fish have no eyes. (6) | Có loài cá sống trong hang không có mắt. | 14 | ngoài ảnh (cá) | |
| 6 · Stalactites | Stalactites grow much slower than your nails. (7) | Nhũ đá lớn chậm hơn móng tay em rất nhiều. | 14 | | nails (?) |
| 6 · Huge caves | People still find new caves every year. (7) | Mỗi năm, người ta vẫn tìm ra những hang mới. | 15 | VI sửa 27/11 (cũ "Đến nay, …"; khớp "every year") | |

*Bầu trời ngày và đêm* (bài 3, bài 6 làm sau cùng; SK-061 chờ Duy giữ hay đổi bài)

| Bài · ô | `fact.en` (từ) | `fact.vi` | Chữ in | Mang ý / ghi chú | Từ ngoài |
| --- | --- | --- | --- | --- | --- |
| 1 · Light | Morning sunlight helps your body wake up. (7) | Nắng buổi sáng giúp cơ thể em tỉnh táo. | 13 | | sunlight (?) |
| 1 · Warm sunshine | Lizards warm up by sitting in the sun. (8) | Thằn lằn nằm phơi nắng cho ấm người. | 14 | ngoài ảnh (thằn lằn) | lizards |
| 1 · Keep eyes safe | A wide hat keeps sun off your face. (8) | Nón rộng vành che nắng cho mặt em. | 14 | ý ví dụ ba ("wear a hat outside") bằng một sự thật; không nhắc lời dặn mắt | wide (?) |
| 1 · Plants need sun | Most vegetables need six sunny hours a day. (8) | Phần lớn rau cần sáu tiếng có nắng mỗi ngày. | 13 | số "six" | |
| 2 · Day | Bees visit flowers in the daytime. (6) | Ong bay đi tìm hoa vào ban ngày. | 14 | ngoài ảnh (ong) | bees (?) |
| 2 · Night | In the dark, colours look grey to us. (8) | Lúc trời tối, mọi màu trông như xám cả. | 14 | VI tránh chữ "bóng" | grey (?) |
| 2 · Night animals | An owl flies with almost no sound. (7) | Cú bay gần như không phát ra tiếng động. | 14 | | |
| 2 · Bedtime | Children need more sleep than grown-ups. (6) | Trẻ em cần ngủ nhiều hơn người lớn. | 12 | | |
| 3 · Sunrise | At sunrise, grass is often wet with dew. (8) | Lúc bình minh, cỏ thường ướt đẫm sương. | 15 | | dew |
| 3 · Noon | Many animals rest in the shade at noon. (8) | Nhiều con vật nghỉ ở chỗ râm mát lúc trưa. | 15 | ngoài ảnh (con vật); VI tránh "bóng" | shade |
| 3 · Sunset | Many birds fly home to sleep at sunset. (8) | Lúc Mặt Trời lặn, nhiều loài chim bay về ngủ. | 14 | ví dụ hai ("birds fly home", câu q5 DOK 2 cần; ngoại lệ một luật 4) | |
| 3 · Lights on | The sky stays light a while after sunset. (8) | Trời vẫn còn sáng một lúc sau khi Mặt Trời lặn. | 14 | đổi 27/11 (chốt nguồn; cũ "Soon after sunset, the sky turns deep blue." đỡ một phần) | while (?) |
| 4 · Full Moon | The Moon always shows us the same face. (8) | Mình luôn thấy cùng một mặt của Mặt Trăng. | 15 | VI không "quay" (chữ cấm) | face (?) |
| 4 · Thin Moon | We often see thin Moons near sunset. (7) | Trăng mảnh hay hiện ra lúc chạng vạng. | 15 | | |
| 4 · Moon by day | Grey rock and dust cover the Moon. (7) | Mặt Trăng phủ đầy đá và bụi màu xám. | 14 | | dust (?) |
| 4 · Mid-Autumn | Many places in Asia have a Moon festival. (8) | Nhiều nơi ở châu Á cũng có tết ngắm trăng. | 15 | G5: ví dụ chung | festival |
| 5 · Starry night | Stars are still there in the daytime. (6) | Ban ngày, các vì sao vẫn ở trên trời đấy. | 14 | | |
| 5 · Twinkle | Stars can look red or blue. (6) | Có ngôi sao trông hơi đỏ hay hơi xanh. | 12 | đổi EN 27/11 (tester lô 4 Nên sửa 4, Ghi chú 8; cũ "Some stars look a little red or blue."); VI giữ | |
| 5 · Very far | Wait a while, and you see more stars. (8) | Đứng ngắm một lúc, em sẽ thấy thêm nhiều sao. | 15 | | |
| 5 · City lights | Some parks keep their skies dark for stars. (8) | Có những công viên giữ trời tối để ngắm sao. | 13 | ngoài ảnh (công viên) | parks (?) |
| 6 · Day sky | Wind blows the clouds across the sky. (7) | Gió thổi mây trôi ngang bầu trời. | 15 | | |
| 6 · Night sky | It is dark, so stay with grown-ups. (7) | Trời tối, em nhớ ở cạnh người lớn nhé. | 15 | lời dặn an toàn bắt buộc (ví dụ ba ô này, cũng là ví dụ ba ô Very far bài 5); lý do "trời tối"; đổi 27/11 (Quyết định 47; cũ "Watch the night sky with a grown-up." không lý do) | |
| 6 · Near us | Kites need wind to stay up high. (7) | Diều cần có gió mới bay lên cao được. | 13 | | |
| 6 · Far away | The Sun is bigger than the Moon. (7) | Mặt Trời to hơn Mặt Trăng đấy. | 15 | đổi 27/11 (Quyết định 49 hướng b; cũ "Starlight travels a long time to us."); ngoài ảnh (Mặt Trời, Mặt Trăng); gần ý thẻ `sun_card` | |

**Lời dặn an toàn trong `fact`** (Quyết định 29: chỉ khi `_topic.md` buộc, câu chính chưa mang; một câu mỗi bài): #9/4 River, #9/5 Rocky beach, #9/6 Cave, #10/6 Night sky. *Sau Quyết định 46, 47 (27/11):* mỗi câu một lý do: #9/4 sông có chỗ sâu, #9/5 đá ướt trơn, #9/6 hang tối, #10/6 trời tối. Khuôn "stay with grown-up(s)" ở đúng bốn câu **lời dặn**, cả bốn do `_topic.md` buộc, PM chấp nhận. *Ghi rõ 27/11 (tester lô 4 Ghi chú 2):* chữ "grown-up(s)" · "người lớn" có ở **năm** dòng `fact` của lô 4; câu thứ năm, #10/2 Bedtime "Children need more sleep than grown-ups.", là sự thật về giấc ngủ, không phải lời dặn. Lượt rà sau đếm "bốn câu lời dặn", không đếm "bốn câu grown-up".

**Lệch Quyết định 30** (hai từ ngoài): *sau 27/11 không còn câu nào* (#9/4 River, #9/5 Island, #10/6 Far away đã đổi).

**Ngoài ảnh nhiều hơn một ô** (Quyết định 40): không bài nào; #10/3 có Noon (con vật) và Sunset (chim, câu q5 cần; ảnh có thể có đàn chim, tester xem). #10/6 Far away (Mặt Trời, Mặt Trăng, sau 27/11) là ô ngoài ảnh duy nhất của bài 6.

### 4. Bảng soát gần trùng

Soát với câu chính, ví dụ, câu ví dụ từ vựng, ý chính, `fact` thẻ thưởng **của chính bài**, rồi với `fact` lô 0–3 (grep `^fact.en:` ở `content/explorer/` 27/11), câu Khởi động, và giữa các câu lô 4. Không câu nào trùng chữ. Các cặp gần, giữ có lý do:

| Câu lô 4 | Câu gần | Kết |
| --- | --- | --- |
| #9/1 High land "Tea for drinking often grows on hills." | #9/2 ô Hill ví dụ một "tea grows on green hills" (thôi được đọc); #9/2 Hill `fact` "Tea plants can grow into tall trees." (27/11) | Chung "tea grows on hills" với ví dụ bài 2 (bốn trên bảy từ, hơn nửa): ví dụ đó không còn đọc, ý nay nằm ở bài 1. Hai câu chè ở hai bài liền, khác ý (chè ở đồi / chè thành cây); PM giữ cả hai (Quyết định 50) |
| #9/1 Water on land "River water is not salty like the sea." | lô 0 #4/4 câu chính "Swamp water is fresh, like a pond."; #9/1 w1 "Sea water tastes salty." | Cùng mạch (nước ngọt, nước mặn), khác nơi; nối với w1 có chủ ý |
| #9/1 Flat land (cỏ cao) · #9/3 Plain (ngựa vằn đồng bằng) | nhau | Hai câu về đồng cỏ thế giới ở hai bài, khác ý (cỏ / con vật) |
| #9/2 Cool "Some mountain tops are above the clouds." (27/11; cũ "People call this a sea of clouds.") | lô 2 #5/3 "Fog is a cloud that touches the ground."; #9/2 ví dụ hai "clouds float below you"; câu dự phòng ô Fansipan "Some mountains reach above the clouds." (chưa bật) | Khác ý câu lô 2. Mang ý ví dụ hai, được phép (Quyết định 51); chung một chữ "clouds", không ba chữ liền. Gần câu dự phòng ô Fansipan (chung "Some", "above the clouds"): câu dự phòng chưa bật (ảnh đúng nơi đã có); bật thì viết lại câu ô Cool (Quyết định 51) |
| #9/3 Villages "Seen from up high, towns glow at night." | #10/5 câu chính "City lights hide many stars."; #10/5 City `fact` (công viên trời tối) | Khác chủ đề, khác ý (thấy phố từ trên cao / đèn che sao) |
| #9/3 Near rivers "…rivers bend like a snake." | #9/4 q5 gợi ý "Rivers are long, like a ribbon." | Khác hình so sánh (rắn / dải ruy băng); cùng ý sông dài uốn lượn, bài 3 nói trước, có ích cho q5 bài 4 |
| #9/3 Rice fields "Many farms grow food on plains." (27/11) | câu chính ô đó "Many rice fields grow on the plains."; #9/3 câu chính ô Villages "Many villages and towns are on plains." | Cùng khuôn "Many … plains" với hai câu chính của bài; không chung ba chữ liền; `fact` nói rộng hơn (nông trại, thức ăn), không lúa, ruộng (Quyết định 44). Câu nhẹ, chấp nhận vì đỡ đủ nguồn |
| #9/4 River · #9/5 Rocky beach · #9/6 Cave · #10/6 Night sky (khuôn "stay with grown-up(s)") | nhau | Khuôn lời dặn lặp bốn lần, đều do `_topic.md` buộc; sau Quyết định 46, 47 mỗi câu một lý do (sông sâu, đá ướt trơn, hang tối, trời tối), không còn hai bài liền cùng lý do "trơn". #10/6 Night sky và #9/6 Cave cùng ý "tối + người lớn" nhưng khác chủ đề (Quyết định 47 chọn cùng cách). Xem mục 3 |
| #9/4 By the river "Many old cities grew up beside big rivers." | #9/3 câu chính "Many villages and towns are on plains." | Chung "Many", khác ý |
| #9/5 Island (chim biển) | lô 0 #4/5 "Sea turtles swim very far across the sea." | Khác con, khác ý |
| #9/6 Dark "Some cave fish have no eyes." | lô 2 #3/3 "An owl sees well in the dark." | Khác ý |
| #10/1 Warm "Lizards warm up by sitting in the sun." | #10/2 w1 "Cats lie in the sun to keep warm."; #10/1 ví dụ một "a cat naps in the warm sun" | Bản nháp "Lizards lie in the sun to warm up." chung năm chữ liền với w1, đã đổi; nay chung "in the sun" (với w1 và với ví dụ hai "farmers dry rice in the sun"; ghi rõ 27/11) |
| #10/1 Keep eyes safe "A wide hat keeps sun off your face." | ví dụ ba "wear a hat outside"; lô 2 #5/1 "Looking at the Sun can hurt your eyes." | Mang ý ví dụ ba bằng câu sự thật, khác chữ; khác ý câu lô 2 (không nói mắt) |
| #10/1 Plants "Most vegetables need six sunny hours a day." | lô 3 #7/2 "In space, plants grow under lamps."; #10/1 q5 `explanation_correct` "Plants need sunshine to grow well." | Chung "need", "sun…" với lời giải thích q5 (chỉ nghe sau khi chọn); thêm chi tiết bao lâu |
| #10/2 Night animals "An owl flies with almost no sound." | lô 2 #3/1 "An owl turns its head to look back.", #3/3 "An owl sees well in the dark."; thẻ `night_sky_card` | Bốn câu về cú trong bộ, bốn ý khác |
| #10/2 Bedtime "Children need more sleep than grown-ups." | lô 1 #2/1 "You breathe air, even when you sleep."; ví dụ một "sleep helps us grow" | Khác ý |
| #10/3 Sunrise (sương) | lô 2 #5/3 (sương mù) | Khác (sương đọng / sương mù) |
| #10/3 Lights on "The sky stays light a while after sunset." (27/11) · #10/4 Thin Moon "We often see thin Moons near sunset." | nhau; câu chính ô Lights on "After sunset, the streetlights come on." | Chung chữ "sunset" với #10/4, khác ý, khác bài. Với câu chính: chung "after sunset" (hai chữ); đã đảo vế để không lặp ba chữ đầu "After sunset, the"; VI không mở đầu "Mặt Trời lặn rồi" như câu chính VI |
| #10/4 Moon by day "Grey rock and dust cover the Moon." | câu chính "Sometimes we see the Moon by day." | Khác ý; không nói câu sửa q6 |
| #10/4 Mid-Autumn | thẻ `mid_autumn_moon_card` "Families eat mooncakes under this Moon."; lô 2 #5/6 thẻ đèn ông sao | Khác ý |
| #10/5 Starry "Stars are still there in the daytime." | #10/4 câu chính ô Moon by day | Cùng kiểu "trên trời ban ngày vẫn có", khác vật |
| #10/5 Very far · #10/6 Far away (cùng hình `explore_far`) | nhau | Hai ý khác (mắt quen tối / Mặt Trời to hơn Mặt Trăng, 27/11), theo bài học lô 3 mục 5 |
| #10/6 Far away "The Sun is bigger than the Moon." (27/11) | thẻ `sun_card` bài 1 "The Sun is huge, but very far away." | **Gần ý** (cùng nói Mặt Trời to); `fact` so với Mặt Trăng, không nói xa; chung ba chữ mở đầu "The Sun is" (khuôn câu). Thẻ ở bài 1, `fact` ở bài 6. PM xem (Quyết định 49 yêu cầu không trùng ý thẻ) |
| #10/6 Day sky "Wind blows the clouds across the sky." | lô 2 #5/1 Cloudy "Clouds are made of tiny water drops." (cùng ảnh `explore_cloudy`); ví dụ hai "white clouds float by" | Cùng ảnh, khác ý (gió đẩy mây / mây là giọt nước); chung một chữ "clouds" với ví dụ |
| #10/6 Near us "Kites need wind to stay up high." | ví dụ một "we hold the kite string" | Khác ý |
| #10/5 Twinkle, bản 27/11 "Some stars look a little red or blue." | ví dụ một ô Twinkle "some stars look brighter" | **Thêm 27/11 (tester lô 4 Nên sửa 4; bản trước bảng sót).** Chung ba chữ liền "some stars look" (Jaccard EN 0,43). **Đổi chữ EN** sang "Stars can look red or blue." (sáu từ): còn chung "stars", "look" nhưng không liền nhau; gỡ luôn chữ "little" đứng trước q6 `stars_are_tiny` (Ghi chú 8). VI giữ. Sinh lại một clip (`fact` EN) |
| #9/6 Cave "In dark caves, stay with a grown-up." | ví dụ ba ô Cave "go into caves with a grown-up" | **Thêm 27/11 (tester lô 4 Nên sửa 4; bản trước bảng sót).** Chung ba chữ liền "with a grown-up", chung bốn trên bảy từ. **Giữ chữ:** ví dụ ba là lời dặn an toàn bắt buộc của `_topic.md` (An toàn, SK-061 quyết định 3); từ khi `examples` thôi được đọc, `fact` là chỗ duy nhất mang lời dặn này, và Quyết định 29 cho `fact` mang đúng lời dặn đó (một câu mỗi bài), Quyết định 46 giữ khuôn "stay with a grown-up" có chủ ý, thêm lý do "hang tối". Chung chữ là hệ quả của việc mang lời dặn, không phải chép một ý thường. Cùng loại #9/4 River, #9/5 Rocky beach (lời dặn mang ý ví dụ ba, khác chữ hơn) |
| #9/5 Bay, đổi 27/11 "Over many years, waves can make bays." | ví dụ ô Bay ("land wraps around the water", "the water is often calm", "Ha Long Bay has many rocky islands"); câu chính bài; w3 `explanation_correct` "Waves wash up onto the sand."; từ `wave` "Big waves splash on the rocks."; #9/6 Huge caves "People still find new caves every year."; thẻ `ha_long_bay_card` | Không chung chữ nào với ba ví dụ. Chung một chữ "waves" với lời giải thích w3 và câu ví dụ từ `wave`, khác ý (sóng vỗ / sóng tạo vịnh). Gần khuôn thời gian ("many years" / "every year") với #9/6, khác ý (vịnh hình thành / người tìm hang). Khác ý thẻ Hạ Long (số đảo) |

Đếm chữ chung với `examples` của chính ô (bài học lô 3 mục 4): chung ba chữ liền trở lên có bốn cặp (khớp phép đếm của tester lô 4): #10/3 Sunset với ví dụ hai ("birds fly home", ba chữ, có chủ ý vì câu q5 cần), #10/1 Warm với ví dụ hai "farmers dry rice in the sun" ("in the sun", cụm giới từ thường, khác ý; dòng #10/1 Warm ở trên), #9/6 Cave với ví dụ ba ("with a grown-up", lời dặn bắt buộc, giữ) và #10/5 Twinkle bản trước với ví dụ một ("some stars look", đã đổi chữ 27/11). *Sửa 27/11 theo tester lô 4 Nên sửa 4: bản trước ghi "không cặp nào … trừ #10/3 Sunset", sót hai cặp sau.* Không cặp nào chung hơn nửa số từ, trừ #9/6 Cave (bốn trên bảy, lời dặn).

### 5. Bảng "ví dụ bắt buộc" và lời dặn an toàn của hai `_topic.md`

| Chỗ | Ví dụ | Xử lý | Ghi |
| --- | --- | --- | --- |
| #9/4 ô River, ví dụ ba (`_topic.md` An toàn; SK-061 quyết định 3 giữ) | "go to rivers only with a grown-up" | `fact` kèm lý do: sông có chỗ sâu (27/11; trước là "bờ trơn") | PM chốt, Quyết định 46 |
| #9/5 ô Sandy beach, ví dụ ba (như trên) | "go to the sea with a grown-up" | Gộp vào `fact` ô Rocky beach (một lời dặn mỗi bài) | PM xác nhận gộp, Quyết định 46 |
| #9/5 ô Rocky beach, ví dụ ba (`_topic.md` "lời nhắc nhẹ") | "rocks can be slippery" | `fact` (lý do của lời dặn trên) | |
| #9/6 ô Cave, ví dụ ba (như #9/4) | "go into caves with a grown-up" | `fact` kèm lý do (tối) | |
| #9/6 ô Stalactites, ví dụ ba ("lời nhắc nhẹ" giữ hang) | "look, but do not touch" | Bỏ (không bắt buộc; không câu nào rủ bé chạm; khuôn này dừng ở hai lần, Quyết định 22; như Quyết định 34, 37) | PM xác nhận bỏ, Quyết định 46 |
| #10/1 ô Keep eyes safe, ví dụ một | "it can hurt your eyes" | Không vào `fact` (brief lô 4; Quyết định 26: đây là vế sửa của q6). Bé nghe ở `explanation_correct` q6 và câu `correction` ở Tổng kết | |
| #10/1 ô Keep eyes safe, ví dụ hai (`_topic.md` An toàn, `[CẦN KIỂM]`) | "even with sunglasses on" | Bỏ | PM xác nhận bỏ, Quyết định 47 |
| #10/1 ô Keep eyes safe, ví dụ ba | "wear a hat outside" | `fact` nói sự thật ("A wide hat keeps sun off your face.") | |
| #10/5 ô Very far, ví dụ ba (`_topic.md` An toàn khuyến nghị 3) | "go stargazing with a grown-up" | Không vào `fact` bài 5; lời dặn nằm ở `fact` ô Night sky bài 6 (một lần trong chủ đề). Hình ô bài 5 đã có người lớn đi cùng | PM xác nhận, Quyết định 47 |
| #10/6 ô Day sky, ví dụ một (`_topic.md` An toàn; brief lô 4 "xử lý theo Quyết định 29") | "never look right at the Sun" | Bỏ ở bài 6 (một lời dặn mỗi bài; giữ lời "cùng người lớn"). Lời dặn mắt vẫn ở câu chính, ý chính ba, q6 bài 1 và w3 bài 5 | PM chốt bỏ ở bài 6, Quyết định 47 |
| #10/6 ô Night sky, ví dụ ba | "go stargazing with a grown-up" | `fact` kèm lý do "trời tối": "It is dark, so stay with grown-ups." (27/11) | PM chốt, Quyết định 47 |
| #10/6 ô Night sky, ví dụ bốn (tester SK-061 n12) | "sometimes the Moon is out by day" | Bỏ: thẻ `day_moon_card` của bài tự nói ý đó; câu chính bài 4 dạy | PM xác nhận bỏ, Quyết định 47 |
| #9/3 ô Villages, #9/4 ô Lake, By the river, #9/5 ô Island (tên nơi chỉ ở lời) | "Hanoi lies on a plain", "Hoan Kiem Lake", "Red River", "Cat Ba, Phu Quoc, Ly Son" | Bỏ (G5; không `fact` nào thêm tên nơi Việt Nam) | |

### 6. Bảng hệ quả B4 (lô 4)

Ý bé cần mà trước chỉ ở `examples`, và chỗ mới. Căn cứ: tên ô, câu chính, `fact`, ảnh ô, hiểu biết đời thường (bài học lô 2 mục 1). Câu ví dụ từ vựng và ý chính (chỉ ở Tổng kết) không là căn cứ; kệ Chơi chỉ ghi kèm. Ý chỉ ở giải thích, phản hồi (bé nghe sau khi chọn) không ghi.

| Bài | Ô (ví dụ) | Ý | Câu cần | Cách xử lý |
| --- | --- | --- | --- | --- |
| #9/1 | From up high (2) | bãi biển là chỗ đất gặp biển | q4 (DOK 2); #9/5 w3 (DOK 1) | q4: câu chính ("we see land and sea"), ba hình vẽ (chỗ cát gặp nước nhìn thấy), gợi ý. w3: ảnh câu (cát bên nước), gợi ý; vẫn nhìn ảnh mà trả lời được |
| #9/1 | High land (1, 2) | núi rất cao, đồi thấp tròn | q1, q3 (lựa chọn sai) | Câu chính ô High land, kệ Chơi (ngọn núi, quả đồi ở nhóm Đất cao); bài 2 dạy kỹ |
| #9/1 | Flat land (1, 2) | ruộng lúa trên đất bằng; phẳng như mặt bàn | q3 (DOK 1) | Ảnh ô Flat land là ruộng lúa, `alt`, món "Rice fields" ở nhóm Đất bằng của kệ Chơi (ghi kèm); gợi ý q3 là cách so |
| #9/1 | Water on land (2, 3) | hồ có đất bao quanh; biển rộng hơn | bài 4 q1, q4 | Bài 4 dạy (câu chính ô Lake); q4 bài 4 có gợi ý |
| #9/2 | Mountain (1) | "peak" | từ `peak` | Thẻ từ có câu ví dụ; không câu hỏi nào cần |
| #9/2 | Cool up high (3) | mùa hè trên núi vẫn mát | q5 (DOK 2) | Câu chính ô đó, ảnh biển mây; bé áp sang mùa hè (đúng DOK 2) |
| #9/2 | Cool up high (1) | mang áo ấm | lời khen q5 | Lời khen nghe sau khi chọn; w2 bài này ôn áo ấm |
| #9/2 | Fansipan (1) | gần Sa Pa | q3 (DOK 1) | Câu chính ô Fansipan; "Sa Pa" chỉ ở `explanation_correct` |
| #9/3 | Plain (3) | đất bằng đi bộ dễ | q4 (DOK 2) | Câu chính ô Plain ("wide, flat land"), ảnh lựa chọn đồi dốc, gợi ý (đi lên dốc, đi đất bằng); thành suy luận thật |
| #9/3 | Rice fields (1) | lúa cần ruộng phẳng, có nước | q3 (DOK 1) | q3 đúng chữ câu chính ô Rice fields |
| #9/3 | Villages (1–3) | Hà Nội, đường nối làng, nhiều người ở đồng bằng | q6 `plain_is_one_field` | Câu chính ô Villages ("Many villages and towns are on plains."), ảnh làng; `fact` không nói câu sửa |
| #9/4 | River (1, 2) | lá trôi theo sông; gợn sóng là nước chảy | q6 `river_water_still` | Câu chính ô River ("its water flows"), ảnh sông gợn; gợi ý q6 là cảnh quen |
| #9/4 | River (3) | chỉ ra sông cùng người lớn | An toàn | `fact` |
| #9/4 | Lake (1, 2) | nước hồ đứng yên; ao như hồ nhỏ | q1 (DOK 1), q4 (DOK 2) | q1: câu chính ô Lake ("land all around"). q4: ba ảnh (ao, hồ, biển), gợi ý ("The sea is the biggest."), hiểu biết đời thường về ao |
| #9/4 | By the river (1) | thuyền chở người | q3 (DOK 1) | Câu chính ô By the river ("travel … by rivers"), ảnh bờ sông có thuyền |
| #9/4 | (bài 1 ô Water on land) | sông nhìn từ trên cao | q5 (DOK 2) | Ảnh `explore_water` (đã gặp bài 1, 3), gợi ý "like a ribbon"; `fact` #9/3 Near rivers ("rivers bend like a snake") đỡ thêm |
| #9/5 | Sandy beach (2) | xây lâu đài cát | q4 (DOK 2) | Câu chính ô Sandy beach ("soft, fine sand"), câu chính ô Rocky beach ("big, hard rocks"), gợi ý ("what a sandcastle is made of") |
| #9/5 | Sandy beach (3), Rocky beach (3) | đi biển cùng người lớn; đá trơn | An toàn | `fact` ô Rocky beach (gộp) |
| #9/5 | Rocky beach (3) | đá trơn | q2 lời giải thích | Nghe sau khi chọn; nay cũng ở `fact` |
| #9/5 | Island (1) | ra đảo phải đi thuyền | q1 (DOK 1) | Câu chính ô Island ("water all around it"); "boat" chỉ ở `explanation_correct` |
| #9/5 | Island (3) | đảo đứng yên một chỗ | q6 `islands_float` (DOK 2) | **`fact` mang bằng chứng** ("Seabirds come back to the same island.", 27/11), không câu sửa (ngoại lệ Quyết định 33, Quyết định 48); q6 vẫn phải suy; gợi ý (thuyền trôi theo gió) đỡ thêm |
| #9/5 | Bay (1) | đất ôm lấy nước | q3 (DOK 1) | Câu chính ô Bay ("sea curving into the land"), ảnh, gợi ý q3 ("land that curves around water"). *27/11:* `fact` cũ (vịnh tròn như cái bát) bỏ vì trái ảnh; `fact` mới (sóng tạo vịnh) không đỡ q3, câu vẫn là DOK 1 nhìn ảnh |
| #9/5 | (#8/3 Ducklings `fact`) | rùa con ra biển | w2 (DOK 1) | Không đổi (lô 3) |
| #9/6 | Cave (1, 2) | cửa hang; hang trong núi đá | q1, q5 | Câu chính ô Cave ("a big space inside rock"), ảnh cửa hang đá |
| #9/6 | Cave (3) | vào hang cùng người lớn | An toàn | `fact` |
| #9/6 | Dark and cool (1) | mang đèn pin | q2 lời giải thích, từ `torch` | Nghe sau khi chọn; thẻ từ |
| #9/6 | Stalactites (1) | như giọt đá dài | q3 (DOK 1) | Câu chính ô ("hang down from the cave roof"), ảnh |
| #9/6 | Huge caves (1–3) | to hơn nhà; người bé xíu; thuyền vào hang | q6 `caves_are_small` (DOK 2) | Câu chính ô ("huge, like a big hall"), ảnh người bé xíu; gợi ý q6 nói "boats going into a cave" mà bé chưa nghe ở Học (gợi ý vẫn là cảnh dễ hình dung; ghi để tester xem) |
| #10/1 | Light (1–3) | nhìn rõ ban ngày; nắng vào nhà; trời sáng xanh | q1 | Câu chính ô Light |
| #10/1 | Warm sunshine (1, 2) | mèo sưởi nắng; phơi thóc | kệ Chơi, q4 (DOK 2) | Kệ Chơi (ảnh món, ghi kèm); q4 dựa vào câu chính ("dries clothes") và gợi ý |
| #10/1 | Keep eyes safe (1) | làm đau mắt | q6 `safe_to_look_at_sun` (DOK 2) | Câu chính ("Never look right at the Sun."); vế "hurts your eyes" chỉ ở `explanation_correct` (Quyết định 26, brief lô 4) |
| #10/1 | Plants need sun (1–3) | cây lớn trong vườn nắng | q3, q5 | Câu chính ô Plants need sun, ảnh vườn rau, `fact` |
| #10/2 | Day (1) | Mặt Trời trên trời | q2 (DOK 1) | Hình ô Day (Mặt Trời tròn), câu chính |
| #10/2 | Night (1) | thấy trăng và sao | q5 (DOK 2) | Câu chính ô Night ("the sky is dark"), hình đêm (trăng, sao, không Mặt Trời) |
| #10/2 | Night animals (1–3) | cú, dơi, đom đóm | q3, q6, kệ Chơi | Câu chính ("Owls and bats wake up at night."), ảnh cú; ba món kệ Chơi (ghi kèm) |
| #10/2 | Bedtime (3) | đi ngủ | q4 (DOK 2) | Câu chính ô Bedtime ("we sleep in bed") |
| #10/3 | Sunrise (1) | gà trống gáy | q2 lựa chọn sai, kệ Chơi | Kệ Chơi (món "Rooster crowing", ghi kèm); thẻ thưởng `sunrise_card`; q2 dựa vào câu chính ô Noon |
| #10/3 | Sunrise (2) | trời hồng, vàng | q1 lời giải thích | Ảnh ô (trời hồng) |
| #10/3 | Noon (1) | nắng rất gắt | q2 (DOK 1) | Câu chính ô Noon ("the Sun is high up"), gợi ý ("when the sunshine is strongest") |
| #10/3 | Sunset (1) | trời cam, đỏ | q3 (DOK 1) | Ảnh ô Sunset (trời cam), câu q3 có hình |
| #10/3 | Sunset (2) | chim bay về | q5 (DOK 2) | `fact` ô Sunset (ngoại lệ một luật 4) |
| #10/3 | Lights on (2, 3) | sao đầu tiên; về nhà | không câu nào | |
| #10/3 | (bài 2 ô Day) | hình ngày | w1 (DOK 1) | Hình câu là chính hình ô Day bài 2 |
| #10/3 | (*Cơ thể của em*) | mắt để nhìn | w2 (DOK 1) | Không đổi (lô 2) |
| #10/4 | Full Moon (1–3) | trăng tròn soi sáng; như cái đĩa; vệt sẫm | q1 | Câu chính ("big and round"), ảnh |
| #10/4 | Thin Moon (1) | như quả chuối | q2 (DOK 1), kệ Chơi | Ảnh và câu chính ("curved, like a smile"); câu q2 tự nói "like a banana" và có hình; món chuối là bẫy kệ |
| #10/4 | Thin Moon (2) | nửa vầng trăng | q4 (DOK 2) | Ba hình (mảnh, nửa, tròn), câu chính hai ô Full, Thin, gợi ý ("The full Moon comes last.") |
| #10/4 | Mid-Autumn (3) | trăng to, sáng | q3 (DOK 1) | q3 đúng ý câu chính ô Mid-Autumn ("we watch the round Moon") |
| #10/4 | Moon by day (1–3) | trăng nhạt; nhìn buổi sáng; khó thấy | q6 `moon_only_at_night` (DOK 2) | Câu chính, ảnh trăng trên trời xanh; `fact` không nói câu sửa |
| #10/4 | (bài 3) | Mặt Trời lặn chiều tối | w1 | Câu chính ô Sunset bài 3 |
| #10/4 | (bài 1) | cây cần nắng | w2 | Câu chính ô Plants need sun bài 1 |
| #10/5 | Starry night (2) | mây che sao | q5 (DOK 2) | Câu chính ô Starry night ("On clear nights…"), gợi ý (mây che Mặt Trời) |
| #10/5 | Starry night (1, 3) | sao hiện sau hoàng hôn; đêm tối thấy nhiều sao | q1 | Câu chính, ảnh |
| #10/5 | Twinkle (3) | ánh sao nhấp nháy | q2 (DOK 1) | Câu chính ô Twinkle ("Stars twinkle") |
| #10/5 | Very far (1, 2) | vật xa trông nhỏ; xa hơn trăng | q4, q6 `stars_are_tiny`; #10/6 q5 | Câu chính ô Very far ("big, but very far away"); #10/6 q5 dựa vào câu chính ô Far away |
| #10/5 | Very far (3) | ngắm sao cùng người lớn | An toàn | Chuyển sang `fact` ô Night sky bài 6 |
| #10/5 | City lights (1) | ở quê thấy nhiều sao hơn | q3 (DOK 1) | Câu chính ô City lights ("City lights hide many stars."); #10/6 w1 đúng câu đó |
| #10/5 | (bài 4, 3, 1) | trăng lưỡi liềm; đèn đường sau hoàng hôn; nắng làm đau mắt | w1, w2, w3 | w1: ảnh, câu chính ô Thin Moon bài 4. w2: câu chính ô Lights on bài 3. w3: câu chính và ý chính ba bài 1 |
| #10/6 | Day sky (1) | không nhìn thẳng vào Mặt Trời | An toàn | Bỏ ở bài 6 (mục 5), PM chốt, Quyết định 47 |
| #10/6 | Night sky (3) | ngắm sao cùng người lớn | An toàn | `fact` kèm lý do "trời tối" (27/11, Quyết định 47) |
| #10/6 | Day sky (2) | mây trắng | q3 (DOK 1) | Câu chính ô Day sky ("the Sun and clouds"), `fact` |
| #10/6 | Night sky (1, 2, 4) | trăng đổi hình; sao lấp lánh xa; trăng ban ngày | q1 | Câu chính ô Night sky; ý trăng ban ngày ở thẻ `day_moon_card` |
| #10/6 | Near us (1) | cầm dây diều | q2 (DOK 1) | Câu chính ô Near us ("kites fly near us"); gợi ý q2 |
| #10/6 | Near us (3) | máy bay trên cao trông nhỏ | q4 (DOK 2) | Ba hình (diều, máy bay, trăng), gợi ý, hiểu biết đời thường |
| #10/6 | Far away (1, 3) | không bao giờ với tới; đi đâu cũng thấy trăng | q5, q6 `moon_follows_me` (DOK 2) | Câu chính ô Far away; gợi ý q5, q6; vế "we see it everywhere" chỉ ở `explanation_correct` (Quyết định 26). `fact` mới (27/11, "The Sun is bigger than the Moon.") không đỡ, không lộ q4, q5, q6: căn cứ như cũ (Quyết định 49) |
| #10/6 | (bài 5, 2, 3) | đèn phố che sao; cú thức đêm; gà gáy sáng | w1, w2, w3 | w1: câu chính City lights bài 5. w2: câu chính Night animals bài 2. w3: kệ Chơi bài 3, thẻ `sunrise_card`, câu q2 bài 3 (ghi kèm; yếu, giống lô 3) |

**Câu Khởi động trỏ sang #9, #10** (grep `recall_from.lesson: (nui-song-va-bien|bau-troi-ngay-va-dem)/` 27/11): 18 câu, đều trong #9, #10 (khớp brief). Đã xét cả 18 ở bảng trên (#9/2 w1, #9/3 w1, #9/4 w1, #9/5 w1, w3, #9/6 w1, w2, w3; #10/2 w1, #10/3 w1, #10/4 w1, w2, #10/5 w1, w2, w3, #10/6 w1, w2, w3: căn cứ câu chính bài trước, ảnh câu). Không câu nào cần viết lại. Câu yếu nhất: #9/5 w3 (ví dụ bài 1, nay nhìn ảnh) và #10/6 w3 (gà gáy, dựa vào kệ, thẻ).

### 7. Thời lượng giọng đầu (ước lượng, chưa có clip)

VI 0,35 giây mỗi âm tiết, EN 0,4 giây mỗi từ, cộng 0,4 giây mỗi đoạn (tên ô, câu chính, `fact`). Ước chỉ để lọc (Quyết định 41). **Trang VI dài nhất khoảng 9,25 giây** (#9/1 From up high, #9/3 Villages, #9/4 The Mekong; sau 27/11 thêm #10/3 Lights on); không trang nào ước từ mười giây. EN dài nhất khoảng 8,4 giây. *Cập nhật 27/11 (chốt nguồn):* tám ô đổi câu tính lại theo số âm tiết chênh (0,35 giây mỗi âm tiết); ô đổi ghi "(27/11)".

| Bài | Trang (VI, giây) |
| --- | --- |
| #9/1 | From up high 9,25 · High land 8,2 · Flat land 8,55 · Water 8,2 |
| #9/2 | Mountain 7,5 · Hill 7,15 (27/11, VI không đổi) · Fansipan 8,9 · Cool 7,85 (27/11, cùng tám âm tiết) |
| #9/3 | Plain 8,9 · Near rivers 8,9 · Villages 9,25 · Rice fields 7,85 (27/11, từ 8,55) |
| #9/4 | River 8,2 (27/11, từ 7,5) · Lake 6,45 · Mekong 9,25 · By the river 8,9 |
| #9/5 | Sandy 7,85 · Rocky 8,9 · Island 6,1 (27/11, từ 7,15) · Bay 8,55 (27/11 sửa theo tester, từ 7,15; `fact` VI mười một âm tiết) |
| #9/6 | Cave 7,85 · Dark 7,5 · Stalactites 7,85 · Huge caves 8,9 (27/11, VI sửa, cùng mười âm tiết) |
| #10/1 | Light 7,5 · Warm 7,85 · Eyes safe 8,55 · Plants 7,85 |
| #10/2 | Day 7,15 · Night 6,8 · Night animals 8,55 · Bedtime 7,15 |
| #10/3 | Sunrise 8,55 · Noon 7,85 · Sunset 8,2 · Lights on 9,25 (27/11, từ 8,55) |
| #10/4 | Full 8,2 · Thin 8,2 · By day 7,85 · Mid-Autumn 7,85 |
| #10/5 | Starry 8,2 · Twinkle 7,5 · Very far 8,2 · City 8,55 |
| #10/6 | Day sky 7,5 · Night sky 7,85 (27/11, từ 7,5) · Near 7,5 · Far away 7,5 (27/11, từ 8,55) |

### 8. Chữ nên nghe

**Clip cần sinh:** 48 `fact` × EN, VI = 96 clip. Không đổi câu chính, câu hỏi, gợi ý nào. Lượt dọn hình và `alt` `explore_like` không sinh clip.

**VI** (VieNeu; bài học lô 3 mục 7): "trong veo", "chè", "pha nước", "dê núi", "vách đá", "cây chè", "Phan Xi Păng" (đã có clip cũ), "dãy núi", "biển mây", "ngựa vằn", "uốn lượn", "con rắn", "phố sáng đèn", "bờ sông trơn", "in bóng cây", "tấm gương", "cá tra dầu" (nghe kỹ "tra" ↔ "trà"), "chiếc giường", "vỏ sò tí xíu", "đá ướt rất trơn", "chim biển", "hòn đảo cũ", "cái bát", "hang tối", "không có mắt", "nhũ đá", "móng tay", "hang mới", "tỉnh táo", "thằn lằn", "nón rộng vành", "sáu tiếng", "ong", "xám", "cú", "tiếng động", "trẻ em", "ướt đẫm sương", "chỗ râm mát", "chạng vạng" (hai câu), "xanh thẫm", "Mặt Trăng", "đá và bụi", "châu Á", "tết ngắm trăng", "hơi đỏ hay hơi xanh", "công viên", "gió thổi mây", "diều", "ánh sao". Đầu câu một tiếng dễ đọc sai: "Chè…" (#9/1), "Cú…" (#10/2; lô 1 từng có "cú"), "Ong…" (#10/2): nếu sai, thêm chữ dẫn ("Cây chè…", "Con cú…", "Những chú ong…").

**EN** (Kokoro): "clear", "tea", "plains", "salty", "goats", "steep", "bushes", "Fansipan", "zebras", "snake", "glow", "slippery" (hai câu), "banks", "mirror", "catfish", "shells", "seabirds", "bowl", "stalactites", "nails", "sunlight", "lizards", "vegetables", "bees", "daytime" (hai câu), "grey", "owl", "dew", "shade", "deep blue", "face", "dust", "Asia", "festival", "parks", "kites", "starlight".

**Cập nhật 27/11 (chốt nguồn, tám câu đổi; số clip không đổi, vẫn 48 × 2 = 96):**
- VI thêm: "đỉnh núi cao hơn cả mây", "nông trại", "lương thực", "sông có chỗ rất sâu", "trời vẫn còn sáng một lúc", "sau khi Mặt Trời lặn", "trời tối, em nhớ ở cạnh người lớn", "Mặt Trời to hơn Mặt Trăng đấy". VI bỏ: "biển mây", "thức ăn của mình", "bờ sông trơn", "năm nào cũng", "xanh thẫm", "chạng vạng" (còn một câu, #10/4), "ngắm trời đêm", "ánh sao", "đi rất lâu".
- EN thêm: "tops", "above the clouds", "plants" (#9/2 Hill), "farms", "deep", "come back", "stays light a while", "It is dark", "bigger than the Moon". EN bỏ: "sea of clouds", "bushes", "Lots of our food", "slippery" (còn một câu, #9/5), "banks", "return", "each year", "deep blue", "Watch the night sky", "starlight", "travels".
- Nghe kỹ: "Rivers can be deep; stay with grown-ups." (dấu chấm phẩy: Kokoro nên ngắt nhẹ, không đọc liền "deep stay"); "light" (#10/3, tính từ "trời sáng") không đọc nhầm thành danh từ "đèn" trong bản VI (VI không có chữ "đèn").

**Cập nhật 27/11 (sửa theo tester lô 4; ba clip sinh lại):** #9/5 Bay EN + VI, #10/5 Twinkle EN. VI thêm "Qua rất nhiều năm", "sóng biển có thể tạo nên vịnh" (nghe "vịnh" không thành "vĩnh"); VI bỏ "cái bát". EN thêm "Over many years", "waves", "bays"; EN bỏ "bowl", "Some stars look a little".

### 9. Còn chưa chắc · câu hỏi cho PM

1. **Nguồn:** chưa mở link nào. Bảy câu dễ yếu ở cuối `SK-070-lo4-nguon.md` (chè trên đồi, biển mây, hang mới, "giờ xanh", Trung thu, nhũ đá và móng tay, dãy Hoàng Liên Sơn). Mỗi câu có câu thay đã đếm từ. Câu nào đổi thì content-editor làm lại mọi bảng của ô đó. *Đã chốt 27/11: xem "Chốt nguồn lô 4 (27/11)" dưới đây.*
2. **Ảnh:** chưa mở ảnh trong gói. Tester xem: #9/1 From up high (biển trong hình vẽ), #9/2 Hill (hàng chè), Fansipan (nhiều lớp núi), Cool (biển mây), #9/3 Near rivers (sông uốn khúc), #9/4 Lake (phản chiếu), #9/5 Bay (vịnh tròn: câu gắn chặt ảnh Lulworth), #9/6 Stalactites, #10/1 Keep eyes safe (nón), #10/3 Sunset (có đàn chim không), Lights on (trời xanh tím), #10/4 Full Moon (vệt sẫm), Thin Moon (chạng vạng), #10/6 Near us (diều).
*Câu hỏi 3–8 dưới đây: PM chốt, Quyết định 46–52 (27/11); đã áp ở "Chốt nguồn lô 4 (27/11)".*

3. **Lời dặn an toàn** (mục 5): PM xác nhận (a) gộp hai lời dặn #9/5 vào ô Rocky beach; (b) bỏ "look, but do not touch" (#9/6) và "even with sunglasses on" (#10/1); (c) #10 chỉ giữ một lời "cùng người lớn" ở #10/6 Night sky, bỏ lời dặn mắt ở #10/6 Day sky (hoặc ngược lại); (d) #10/6 Night sky không kèm lý do (lệch Quyết định 22); (e) khuôn "with a grown-up" bốn lần, #9/4 và #9/5 cùng ý "trơn".
4. **#9/5 Island: `fact` mang bằng chứng cho q6** `islands_float` (ngoại lệ Quyết định 33). PM chọn giữ, hay để q6 không có bằng chứng ở Học (câu thay "Some islands are just one big rock.").
5. **Lệch Quyết định 30** (hai từ ngoài): #9/4 River ("slippery", "banks"), #9/5 Island ("seabirds", "return"), #10/6 Far away ("starlight", "travels"). #10/6 Far away còn khái niệm "ánh sáng đi lâu" có thể mới với bé năm tuổi.
6. **#9/2 Cool "sea of clouds":** tên gọi có chữ "sea" (từ `core` bài 1); bé có thể lẫn. Câu thay chưa tốt (trùng ý ví dụ hai). PM chọn.
7. **Hai câu về chè** (#9/1 High land, #9/2 Hill) ở hai bài liền: khác ý, nhưng PM có thể muốn đổi #9/2 sang câu thay.
8. **Dọn hình:** 24 dòng, không phải 28 (mục 2). 18 chỗ hai chặng ở chủ đề khác (SK-058 n5 lượt 2) ngoài phạm vi lô 4. Tester chạy `reuse.py` trên cả `content/explorer/`.
9. **#10 bài 3, bài 6** soạn sau cùng, mọi dòng `>` có "SK-061 chờ Duy": Duy đổi bài thì soạn lại `fact` bài đó.
10. `validate`: chưa chạy. Phiên chính chạy cho 12 bài, `lon-len/04`, `cay-quanh-em/03` và hai `_topic.md`. Lưu ý `image.brief` mới của `lon-len/04 explore_like` là brief `[ảnh]` có "Từ khoá tìm ảnh (EN)" ở cuối dòng (luật `image_brief_keywords`).

### Quyết định PM trước TTS lô 4 (27/11)

PM chốt theo chế độ auto (Duy 17/11, 22/11; phiên chính giao 27/11: chốt hết, không hỏi Duy). Không mục nào là quyết định của Duy: cả bảy mục là luật soạn `fact` trong phạm vi SK-070, không đụng giá, pháp lý, phạm vi sản phẩm hay chốt thiết kế. Căn cứ: Quyết định 22, 26, 28, 29, 30, 33, 40, 41; `nui-song-va-bien/_topic.md` An toàn (SK-061 quyết định 3); SK-061 bảng bài 6 ("ngắm sao cùng người lớn"); G1–G5. Trả lời câu hỏi 3–8 ở mục 9 trên.

**Trần số từ** (chữ in ≤ 15, đếm theo câu chính hiện có): River, Night sky, Far away, Cool up high có câu chính 8 từ, nên `fact` tối đa **7** từ. Island, Hill có câu chính 7 từ, nên tối đa 8.

**Phụ thuộc agent web:** mục nào có "Điều kiện nguồn" thì content-editor chỉ chốt câu sau khi có kết quả mở link. Nguồn không đạt thì đi theo nhánh dự phòng ghi ngay trong mục, không cần hỏi lại PM. Câu đổi ở lượt nào thì làm lại mọi bảng bàn giao của ô đó (bài học lô 3 mục 3).

46. **Lời dặn an toàn #9 (bài 4, 5, 6): giữ ba câu, mỗi bài một câu. Khuôn "stay with a grown-up" được lặp có chủ ý; lý do thì mỗi bài một khác.**
   - Ba câu là bắt buộc (`_topic.md` An toàn, SK-061 quyết định 3) và câu chính chưa mang, nên đúng Quyết định 29. G1 nói về bài, không cấm một lời dặn trong bài (Quyết định 29, 37).
   - Cùng một khuôn ở ba bài là một quy tắc bé dễ nhớ. Điều cần tránh là hai bài liền nhau cùng một lý do ("trơn"). Sau quyết định này: bài 4 sông sâu, bài 5 đá ướt trơn, bài 6 hang tối.
   - **#9/4 River: đổi lý do "bờ trơn" thành "sông có chỗ sâu".** Cách này gỡ luôn lệch Quyết định 30 ("slippery", "banks") và trùng ý với #9/5. Điều kiện:
     - tối đa 7 từ, tối đa một từ ngoài Starters/Movers;
     - không nói nước chảy, chảy xiết, cuốn đi (mệnh đề sửa của q6 `river_water_still`, Quyết định 26; cũng tránh gây sợ); không chữ đuối nước, chìm.
     - Ví dụ hướng: "Rivers can be deep; stay with grown-ups." (7 từ) · "Sông có chỗ rất sâu, em nhớ đi cùng người lớn nhé."
     - Điều kiện nguồn: RLSSA "Rivers" hoặc RoSPA "Water safety" phải nói sông có chỗ sâu, độ sâu khó đoán. Không đạt: giữ lý do "trơn", viết lại cho còn một từ ngoài (bỏ "banks"), tối đa 7 từ, và ghi cặp trùng ý với #9/5 vào bảng soát.
   - **#9/5: xác nhận gộp vào ô Rocky beach, giữ nguyên câu "Wet rocks are slippery, so stay with grown-ups."** Câu khớp ảnh bãi đá, có lý do, một từ ngoài. Lời dặn "go to the sea with a grown-up" của ô Sandy beach thôi được đọc; ý "cùng người lớn" vẫn nằm trong câu này.
   - **#9/6 Cave: giữ "In dark caves, stay with a grown-up."** Lý do nằm ở chữ "dark".
   - **#9/6 Stalactites: xác nhận bỏ "look, but do not touch"** (Quyết định 22 dừng khuôn này ở hai lần; như Quyết định 34, 37). Không câu nào rủ bé chạm nhũ đá.

47. **Lời dặn an toàn #10: một câu ở bài 6 ô Night sky, phải có lý do.**
   - Giữ "ngắm sao cùng người lớn" ở bài 6, vì SK-061 bảng bài 6 có ý này và nếu bỏ thì bé không còn nghe nó ở đâu. Bỏ lời dặn mắt ở ô Day sky bài 6, vì bé vẫn nghe lời dặn mắt ở bốn chỗ: câu chính ô Keep eyes safe, ý chính ba, q6 bài 1, w3 bài 5.
   - **#10/6 Night sky: đổi câu, thêm lý do "trời tối"** (Quyết định 22), cùng cách với #9/6. Tối đa 7 từ, không từ ngoài. Câu chính đã nói "At night…" nên `fact` không cần nhắc lại trăng, sao. Ví dụ hướng: "It is dark, so stay with grown-ups." (7 từ) · "Trời tối, em nhớ ở cạnh người lớn nhé." Điều kiện nguồn: NPS "Night Skies" hoặc NASA Night Sky Network, như dòng hiện có.
   - **#10/5 Very far:** xác nhận không có lời dặn ở bài 5 (ảnh ô đã có người lớn đi cùng).
   - **#10/1:** xác nhận bỏ "even with sunglasses on"; câu chính "Never look right at the Sun." đã là lời dặn tuyệt đối, không cần ngoại lệ. Xác nhận `fact` nón ở ô Keep eyes safe.
   - **#10/6 Night sky ví dụ bốn** (trăng ban ngày): xác nhận bỏ.
   - SK-061 tiêu chí "không nhìn thẳng … ô Học bài 6": `examples` vẫn giữ trong dữ liệu nhưng app không đọc. PM đã ghi chú ở SK-061 cùng ngày.
   - Sau mục 46–47, lô 4 có đúng bốn câu "grown-up(s)" (#9/4, #9/5 Rocky beach, #9/6 Cave, #10/6 Night sky). Cả bốn là bắt buộc, mỗi câu một lý do. Chấp nhận.

48. **#9/5 Island: giữ `fact` mang bằng chứng cho q6 `islands_float` (ngoại lệ Quyết định 33), sửa cho đúng Quyết định 30.**
   - Lý do giữ: q6 là DOK 2 nên cần một bằng chứng ở Học. Câu chính ("water all around it"), tên ô và ảnh không mang được ý "đảo ở yên một chỗ". "Chim biển về đúng đảo cũ" là bằng chứng (đảo vẫn ở đó), không phải mệnh đề sửa. Nói vật ngoài ảnh được, vì câu hỏi cần (Quyết định 40).
   - Sửa: "return" thành "come back" (Starters), chỉ còn một từ ngoài ("seabirds"). Tối đa 8 từ. Giữ ý "đúng đảo đó"; giữ "mỗi năm" nếu vừa. EN và VI cùng ý: EN bỏ "each year" thì VI bỏ "năm nào cũng". Ví dụ hướng: "Seabirds come back to the same island." (7 từ) · "Chim biển bay về đúng hòn đảo cũ."
   - Không nói "islands do not float", "islands stay still" hay ý tương đương. Dòng `>` dưới ô và dòng `>` câu q6 ghi "ngoại lệ Quyết định 33, Quyết định 48".
   - Điều kiện nguồn: Audubon Project Puffin hoặc USFWS Midway Atoll phải nói chim về đúng đảo, đúng đàn hay đúng tổ mỗi năm. Không đạt cả hai: dùng câu thay "Some islands are just one big rock." Câu này cũng là bằng chứng (bé biết đá chìm, không nổi), cần nguồn tổ chức về đảo đá. Khi đó content-editor ghi lại dòng q6 trong bảng hệ quả.

49. **#10/6 Far away: đổi câu "Starlight travels a long time to us."**
   - Lý do: "ánh sáng phải đi lâu" là ý thời gian và khoảng cách trong vũ trụ, cùng họ với "số khoảng cách, tuổi sao" mà brief lô 4 đã loại. Bé năm tuổi chưa có khái niệm ánh sáng "đi". Câu lại có hai từ ngoài.
   - Điều kiện câu mới:
     - tối đa 7 từ, tối đa một từ ngoài, không số;
     - nói ý tên ô (Mặt Trời, Mặt Trăng, sao ở rất xa) bằng một điều bé hình dung được;
     - không "ánh sáng đi", "năm ánh sáng"; không "Mặt Trời là một ngôi sao" (để Discoverer, `_topic.md` #10 ghi chú `stars_are_tiny`);
     - không nói mệnh đề sửa q6 `moon_follows_me` (trăng ở xa nên đi đâu cũng thấy), kể cả nói vòng;
     - không nói "sao ở xa nhất" (đáp án q5), không nói "Mặt Trăng ở gần nhất" (ngược gợi ý q4 "The Moon is the farthest.");
     - không trùng ý `fact` ô Very far bài 5 (cùng ảnh `explore_far`) và thẻ `sun_card` ("The Sun is huge, but very far away.").
   - Hai hướng để content-editor chọn: (a) lên núi rất cao thì sao cũng không gần hơn (nối chủ đề #9); (b) trên trời Mặt Trời và Mặt Trăng trông to bằng nhau, mà Mặt Trời to hơn nhiều (soát kỹ với `sun_card`). Cả hai cần hai nguồn tổ chức (NASA Space Place, RMG hoặc tương đương). Nói vật ngoài ảnh thì đếm theo Quyết định 40 (tối đa một ô ngoài ảnh mỗi bài).
   - Bảng hệ quả: q5, q6 vẫn dựa vào câu chính ô Far away và gợi ý, như cũ.

50. **Hai câu chè (#9/1 High land, #9/2 Hill): giữ cả hai, đổi một chữ ở #9/2.**
   - Lý do: ảnh của cả hai ô đều là đồi chè (Mộc Châu, Long Cốc), nên câu chè là câu bám ảnh, đúng Quyết định 40. Hai bài đã dùng hết suất "ngoài ảnh" (#9/1 Flat land, #9/2 Mountain), bỏ chè thì không còn vật trong ảnh nào dễ nói. Hai câu khác ý (chè trồng ở đâu, cây chè lớn thế nào). Chè trồng trên đồi ở nhiều nước, không trái G5.
   - **#9/2 Hill:** "Tea bushes" thành "Tea plants" (bớt từ ngoài "bushes"). VI không đổi.
   - Điều kiện nguồn #9/1: cần một trang tổ chức mở được bằng máy nói chè trồng trên đồi, sườn dốc hay vùng cao. Chỉ có một tổ chức chuẩn thì ghi "đỡ một phần" theo Quyết định 28. Không có tổ chức nào thì content-editor viết câu khác về vật trong ảnh (núi xa, làng trên đồi), tối đa 7 từ, rồi báo PM.
   - Điều kiện nguồn #9/2: nguồn phải nói cây chè để tự nhiên sẽ thành cây cao (vài mét trở lên). Nguồn chỉ nói "cây bụi" hay "cây gỗ nhỏ" thì dùng câu thay "Tea plants are cut short for picking." (khớp hàng chè thấp trong ảnh).
   - VieNeu: VI #9/1 mở đầu bằng "Chè…". Nghe sai thì đổi thành "Cây chè…" (Quyết định 41).

51. **#9/2 Cool up high: bỏ "sea of clouds".**
   - Lý do: đây là tên gọi một cảnh, không phải một sự thật. Chữ "sea" là từ `core` bài 1 (nước mặn), bé dễ hiểu thành "biển trên trời". Nguồn cũng yếu.
   - Ý mới: điều bé thấy trong ảnh, đỉnh núi nhô cao hơn mây, mây nằm thấp hơn chỗ mình đứng. Trùng ý ví dụ hai ("clouds float below you") **được phép**: ví dụ không còn đọc, và `fact` mang ý của ví dụ là cách làm của B4. Chỉ ghi vào bảng soát nếu chung từ ba chữ liền trở lên.
   - Điều kiện: tối đa 7 từ, không từ ngoài; không "sea", không "lie" (hai nghĩa); không "cool", "cold", "warm", "hot", "summer", "Sun" (q5; q6 `mountain_top_warmer`, Quyết định 26); không nói vì sao trên cao mát. Ví dụ hướng: "Some mountain tops are above the clouds." (7 từ) · "Có những đỉnh núi cao hơn cả mây."
   - Nếu SK-058 bật câu dự phòng ô Fansipan ("Some mountains reach above the clouds.") thì hai câu trùng. Khi đó content-editor viết lại câu ô Cool up high.
   - Điều kiện nguồn: Met Office "cloud inversion" hoặc một trang NWS/NOAA tả mây nằm dưới đỉnh núi. Câu mô tả dễ có nguồn hơn câu tên gọi.

52. **Dọn "Dùng lại hình": nhận 24 dòng thay cho 28** (#10 có 7 chỗ hai chặng thật; #9 có 0 chỗ hai chặng, 17 dòng chỉ thêm nhóm tuổi). Ba chỗ bài 3 #10 đã thành `[hình vẽ]` riêng, con số 28 cũ đếm cả chúng. Tiêu chí lô 4 đã sửa theo. ~~18~~ 16 chỗ hai chặng ở chủ đề Explorer khác (sửa 27/11, tester lô 4 Ghi chú 4; SK-058 n5 lượt 2) ngoài phạm vi lô 4: làm khi bài chứa chỗ đó được mở lại trong SK-074 (đợt 10 cho Explorer, đợt `fact` SK-076 cho Discoverer). PM đã ghi ở SK-074.

**Câu dễ yếu khác của `SK-070-lo4-nguon.md`** (hang mới, "giờ xanh", Trung thu, nhũ đá và móng tay, dãy núi Fansipan): không cần PM. Nguồn không đủ thì dùng câu thay ở cột cuối, hoặc "đỡ một phần" theo Quyết định 28. Riêng câu thay của #9/6 Huge caves lệch ảnh: cần đổi thì content-editor viết câu mới bám ảnh rồi báo PM.

**Việc content-editor làm trước lượt TTS lô 4:**
1. `nui-song-va-bien/04-song-va-ho.md` ô `explore_river`: thay `fact.en` / `fact.vi` theo Quyết định 46; `[CẦN KIỂM]`; dòng `>` dưới ô; dòng `>` "SK-070 lô 4" đầu mục Học.
2. `nui-song-va-bien/05-bai-bien-dao-va-vinh.md`:
   - ô `explore_island`: thay `fact` theo Quyết định 48; dòng `>` dưới ô; dòng `>` câu q6.
   - ô `explore_rocky`, `explore_sandy`: không đổi chữ; dòng `>` ghi "PM xác nhận gộp, Quyết định 46".
3. `nui-song-va-bien/06-hang-dong.md`: không đổi chữ; dòng `>` ô `explore_rock_icicles` ghi "bỏ, Quyết định 46".
4. `nui-song-va-bien/02-nui-va-doi.md`: ô `explore_hill` theo Quyết định 50; ô `explore_cool` theo Quyết định 51 (`fact`, `[CẦN KIỂM]`, dòng `>`).
5. `nui-song-va-bien/01-dat-lien-va-bien.md` ô `explore_high`: chỉ đổi khi điều kiện nguồn của Quyết định 50 không đạt.
6. `bau-troi-ngay-va-dem/06-tren-bau-troi-co-gi.md`: ô `explore_night_sky` theo Quyết định 47; ô `explore_far_away` theo Quyết định 49; dòng `>` ô `explore_day_sky` ghi "bỏ lời dặn mắt ở bài 6, Quyết định 47".
7. `bau-troi-ngay-va-dem/01-…md`: dòng `>` ví dụ kính râm ghi "bỏ, Quyết định 47". Không đổi chữ bé nghe.
8. Hai `_topic.md` mục An toàn: đổi "Chờ PM xác nhận" thành "PM chốt 27/11, Quyết định 46" (#9) và "…Quyết định 47" (#10); chép câu mới của #9/4 và #10/6.
9. **Bàn giao:** cập nhật mục 3–8 của "Content-editor lô 4" (bảng `fact`, soát gần trùng, ví dụ bắt buộc, hệ quả B4 cho q6 #9/5 và q5, q6 #10/6, thời lượng, chữ nên nghe) và `SK-070-lo4-nguon.md` cho mọi câu đổi. Ghi ở mục 9 rằng câu hỏi 3–8 "PM chốt, Quyết định 46–52".

   Số clip không đổi: vẫn 48 `fact` × 2 = 96.
10. **Không đổi:** mọi `fact` khác, câu chính, câu hỏi, gợi ý.

Tester lô 4 kiểm thêm:
- `fact` #9/4 không nói nước chảy; `fact` #9/5 Island không nói mệnh đề sửa và q6 vẫn phải suy; `fact` #10/6 Far away không đụng q4, q5, q6; `fact` #9/2 Cool khớp ảnh (đỉnh núi nhô trên mây).
- `fact` có "grown-up" ở #9, #10: đúng bốn câu (#9/4, #9/5 Rocky beach, #9/6 Cave, #10/6 Night sky), mỗi câu một lý do.
- `rg -n -i "sea of clouds|starlight|travels|banks|return|bushes" content/explorer/{nui-song-va-bien,bau-troi-ngay-va-dem}` không còn ở dòng `fact`.

### Chốt nguồn lô 4 (27/11)

Content-editor (nháp AI, chưa duyệt). Áp Quyết định 46–52 và chốt 48 dòng `[CẦN KIỂM]` của `fact` #9, #10 theo kết quả agent web (scratchpad phiên chính: `sk070-lo4-nguon-1.md` cho #9 và bốn câu mới PM, `sk070-lo4-nguon-2.md` cho #10). Mỗi dòng nay ghi "Nguồn (đã mở 27/11)", tên trang, link cuối, câu trích nguyên văn; không còn dòng "Nguồn đề xuất (chưa mở)" trong 12 bài. `docs/backlog/SK-070-lo4-nguon.md` viết lại thành bảng chốt (chỉ link đã mở). Bảng `fact` (mục 3), soát gần trùng (mục 4), ví dụ bắt buộc (mục 5), hệ quả (mục 6), thời lượng (mục 7), chữ nên nghe (mục 8) đã sửa theo; câu hỏi 3–8 mục 9 ghi "PM chốt, Quyết định 46–52". Hai `_topic.md` mục An toàn: "PM chốt 27/11, Quyết định 46" (#9) và "… Quyết định 47" (#10), chép câu mới. Không chạy lệnh, không commit.

**Dòng `[CẦN KIỂM]`:** giữ thẻ ở đầu dòng, như lô 0–3 (`validate` báo `md_needs_check` cho tới khi người duyệt chuyên môn xoá; brief phiên chính nói "gỡ" — content-editor hiểu là chốt nội dung dòng, không tự xoá thẻ, vì xoá thẻ là việc của người duyệt). Phiên chính hay PM muốn xoá thẻ ở các dòng đỡ đủ thì báo, content-editor làm một lượt.

**Kết quả:** 48 `fact`. **Khớp, không đổi câu: 40** (trong đó 6 câu khớp có ghi chữ nới trong dòng: #9/3 Villages "towns" ↔ nguồn nói thành phố lớn; #9/4 By the river "old cities" ↔ "civilizations"; #9/6 Cave "grown-up" ↔ nguồn nói đi theo nhóm, không đi một mình; #10/3 Noon "at noon" ↔ nguồn nói lúc nắng gắt; #10/4 Thin Moon chữ "thin" không có ở NASA; #10/5 Very far "see more stars" suy từ mắt quen tối). **Đổi câu: 8** (năm theo Quyết định PM, hai theo kết quả nguồn, một vừa theo PM vừa theo nguồn). **Còn đỡ một phần: 0.** #10/6 Night sky là lời dặn an toàn, không cần nguồn khoa học (Quyết định 47); dòng ghi một trang NPS đỡ ý "đi ngắm sao cùng người khác".

**Câu đổi** (mỗi câu đã soát: EN tối đa trần của ô; chữ in tối đa mười lăm; một từ ngoài Starters/Movers trở xuống; Quyết định 22, 26, 29, 30, 33, 40, 44; không trùng lô 0–3 và trong lô; VI dưới mười giây)

| id | Cũ (EN · VI) | Mới (EN · VI) | Chữ in | VI (giây) | Từ ngoài | Lý do |
| --- | --- | --- | --- | --- | --- | --- |
| 9/2 `explore_hill` | Tea bushes can grow into tall trees. · Cây chè có thể mọc thành cây cao to. | Tea plants can grow into tall trees. (7) · VI không đổi | 14 | 7,15 | tea (?) | Quyết định 50: bớt "bushes". Nguồn đạt nhánh chính (WSU: không tỉa thì cao sáu tới mười hai mét; FAO EcoCrop 5–15 m), nên không dùng câu thay "Tea plants are cut short for picking." (cũng đỡ đủ) |
| 9/2 `explore_cool` | People call this a sea of clouds. · Người ta gọi cảnh này là biển mây. | Some mountain tops are above the clouds. (7) · Có những đỉnh núi cao hơn cả mây. | 15 | 7,85 | không | Quyết định 51: tên gọi, không phải sự thật; "sea" dễ lẫn. NASA Earth Observatory, MWIS |
| 9/3 `explore_rice` | Lots of our food grows on plains. · Nhiều thức ăn của mình được trồng trên đồng bằng. | Many farms grow food on plains. (6) · Nhiều nông trại trồng lương thực trên đồng bằng. | 13 | 7,85 | không | Đỡ một phần (không nguồn nói "phần lớn thức ăn"); câu thay đỡ đủ (National Geographic Education, USDA ERS). Quyết định 44: không lúa, ruộng, Việt Nam |
| 9/4 `explore_river` | Stay with a grown-up on slippery banks. · Bờ sông trơn, em nhớ đi cùng người lớn nhé. | Rivers can be deep; stay with grown-ups. (7) · Sông có chỗ rất sâu, em nhớ đi cùng người lớn nhé. | 15 | 8,2 | deep (?) | Quyết định 46 nhánh chính: gỡ lệch Quyết định 30 và trùng lý do "trơn" với #9/5. Canal & River Trust, Safe Kids Worldwide (thêm RLSSA). Không nói nước chảy (q6) |
| 9/5 `explore_island` | Seabirds return to the same island each year. · Chim biển năm nào cũng bay về đúng hòn đảo cũ. | Seabirds come back to the same island. (7) · Chim biển bay về đúng hòn đảo cũ. | 14 | 6,1 | seabirds | Quyết định 48 nhánh chính: "return" → "come back"; bỏ "each year" ở EN thì bỏ "năm nào cũng" ở VI. Audubon, RSPB (thêm USFWS). Bằng chứng q6, không câu sửa |
| 10/3 `explore_lights` | Soon after sunset, the sky turns deep blue. · Mặt Trời vừa lặn, bầu trời chuyển xanh thẫm. | The sky stays light a while after sunset. (8) · Trời vẫn còn sáng một lúc sau khi Mặt Trời lặn. | 14 | 9,25 | while (?) | Đỡ một phần (không cơ quan nào nói "deep blue"); câu thay đỡ đủ (NWS, Hong Kong Observatory). Đảo vế so với câu thay của agent để không lặp "After sunset, the" của câu chính |
| 10/6 `explore_night_sky` | Watch the night sky with a grown-up. · Em ngắm trời đêm cùng người lớn nhé. | It is dark, so stay with grown-ups. (7) · Trời tối, em nhớ ở cạnh người lớn nhé. | 15 | 7,85 | không | Quyết định 47: thêm lý do (Quyết định 22), cùng cách #9/6 Cave |
| 10/6 `explore_far_away` | Starlight travels a long time to us. · Ánh sao phải đi rất lâu mới tới chỗ mình. | The Sun is bigger than the Moon. (7) · Mặt Trời to hơn Mặt Trăng đấy. | 15 | 7,5 | không | Quyết định 49 hướng (b), NASA Space Place, Royal Museums Greenwich. Bản agent "The Sun is **much** bigger than the Moon." tám từ, quá trần bảy, nên bỏ "much" (VI thêm "đấy" cho tự nhiên, không thêm ý). Hướng (a) không nguồn, bỏ |

**Câu không đổi dù agent web gợi ý:** 9/5 `explore_sandy` giữ "Some white sand is made of tiny shells." (đỡ đủ: FSU, NPS đều có vỏ sò). Không dùng "…shells and coral.": "coral" thêm một từ ngoài (cùng "shells" có thể thành hai, lệch Quyết định 30) và phải sinh lại clip mà bé không được thêm gì chắc chắn.

**Soát Quyết định 49 cho câu Far away** (phiên chính yêu cầu báo nếu trùng):
- Bảy từ, không từ ngoài, không số, không "ánh sáng đi", không "Mặt Trời là ngôi sao": đạt.
- Không nói câu sửa q6 (`moon_follows_me`), không nói sao xa nhất (q5), không nói Mặt Trăng gần nhất (gợi ý q4): đạt.
- Không trùng `fact` ô Very far bài 5 (chờ một lúc thấy thêm sao): đạt.
- **Gần ý thẻ `sun_card` bài 1** ("The Sun is huge, but very far away."): cùng nói Mặt Trời to; `fact` so với Mặt Trăng, không nói xa; chung khuôn "The Sun is". Content-editor thấy chấp nhận được (thẻ ở bài 1, khác ý so sánh), nhưng PM xem. Nếu PM thấy trùng: câu dự phòng chưa có nguồn, cần agent web, ví dụ "From here, the Moon looks as big as the Sun." (quá bảy từ) — chưa có câu bảy từ nào khác đạt mọi điều kiện, nên content-editor đề xuất giữ.
- Câu nhẹ hơn câu cũ (bé năm tuổi thấy Mặt Trời, Mặt Trăng trông to bằng nhau nên vẫn bất ngờ). Nếu PM cho trần tám từ ở ô này (chữ in mười sáu) thì dùng đúng câu nguồn "The Sun is much bigger than the Moon."

**Quyết định PM đã áp, không đổi chữ bé nghe:** #9/5 Rocky beach giữ câu, dòng `>` ghi "PM xác nhận gộp, Quyết định 46" (cả ô Sandy beach); #9/6 Cave giữ câu (Quyết định 46); #9/6 Stalactites dòng `>` ghi "bỏ, Quyết định 46"; #10/1 dòng `>` ví dụ kính râm ghi "bỏ, Quyết định 47"; #10/5 Very far dòng `>` ghi PM xác nhận không có lời dặn; #10/6 Day sky dòng `>` ghi "bỏ lời dặn mắt ở bài 6, Quyết định 47"; #9/1 High land giữ câu (điều kiện nguồn Quyết định 50 đạt: FAO EcoCrop, Penn State PlantVillage). Dòng `>` câu q6 bài `nui-song-va-bien/05` ghi "ngoại lệ Quyết định 33, Quyết định 48".

**Lời dặn "grown-up(s)" trong `fact` #9, #10:** đúng bốn câu, mỗi câu một lý do: #9/4 River (sông sâu), #9/5 Rocky beach (đá ướt trơn), #9/6 Cave (hang tối), #10/6 Night sky (trời tối).

**Ghi chú khác (không đổi câu):**
- 9/6 `explore_big_cave`: **VI sửa (phiên chính chốt 27/11)** từ "Đến nay, người ta vẫn tìm ra những hang mới." thành "Mỗi năm, người ta vẫn tìm ra những hang mới." cho khớp EN "every year". Cùng mười âm tiết, thời lượng giữ 8,9 giây; EN không đổi.
- Phiên chính chốt 27/11: giữ thẻ `[CẦN KIỂM]` như lô 0–3; giữ "The Sun is bigger than the Moon." (10/6 Far away).
- 10/4 `explore_mid_autumn`: nguồn ở mức trường đại học, hội đồng thành phố (Smithsonian chặn máy); người duyệt muốn chặt hơn thì mở tay trang Smithsonian.
- 9/6 `explore_big_cave`: hai nguồn chính nói một bang của Mỹ (Missouri); câu nói chung vẫn đúng.

**Clip:** tám câu đổi × EN, VI, trừ #9/2 Hill chỉ đổi EN, cộng VI #9/6 Huge caves: 16 clip mới (8 EN, 8 VI). Câu cũ chưa sinh clip, nên tổng clip `fact` lô 4 vẫn 48 × 2 = 96.

**Còn mở cho phiên chính, PM:**
1. Thẻ `[CẦN KIỂM]` ở dòng đỡ đủ: giữ (như lô 0–3) hay xoá (xem trên).
2. #10/6 Far away gần ý `sun_card`: PM xem.
3. `validate` chưa chạy: phiên chính chạy cho 12 bài và hai `_topic.md`.
4. Tester lô 4 nghe kỹ "Rivers can be deep; stay with grown-ups." (ngắt ở dấu chấm phẩy) và xem ảnh #9/2 Cool có thấy đỉnh núi nhô trên mây.

## Phiên chính: đóng gói và chạy thử lô 4 (27/11)

- Pipeline (`final-l4.sh`): `validate content` 0 lỗi (152 cảnh báo, đều `md_needs_check` và 1 `age_words_en` bài lưu kho như trước); TTS EN + VI cho `nui-song-va-bien`, `bau-troi-ngay-va-dem` (tự kiểm VI: #9 541 clip, còn đánh dấu 18; #10 572 clip, còn đánh dấu 52 — cả chủ đề, tester lọc clip `fact` cần nghe); `build` exit 0 (cảnh báo khung ảnh thẻ từ vựng là chỗ cũ, ngoài lô 4); `check-pack` OK (2518 ảnh, 0 lỗi); Release build OK.
- `images fetch` `lon-len/con-vat-doi-hinh-dang.json`: 1 ảnh tải mới (khung `explore_like` designer cắt lại), 0 lỗi.
- Chạy thử một lần trên iPhone 16 (bản Debug simulator, gói mới):
  - #10 bài 1, Cả hai: qua Khởi động, Học trang 1 *Ánh sáng* hiện "Bé có biết?" "Morning sunlight helps your body wake up." / "Nắng buổi sáng giúp cơ thể em tỉnh táo.", mũi tên khoá theo thanh nghe.
  - #8 bài 4, Tiếng Việt (`-SKTestProfile vi_first`): Học trang 1 *Giống mẹ* hiện ảnh cắt mới, thấy rõ đầu và hai sừng trâu mẹ cùng nghé; "Bé có biết?" chỉ in "Trâu mẹ cũng có sừng đấy."
  - Ảnh: `scratchpad/sk070-l4-shots/01-sky1-learn-fact.png`, `02-lon4-like-vi.png`. Simulator đã tắt.

## Tester lô 4 (27/11)

Phạm vi: F1, F2 cho **48 `fact`** của #9 *Núi, sông và biển* (24) và #10 *Bầu trời ngày và đêm* (24), cộng bốn việc PM giao thêm ("Quyết định PM trước TTS lô 4" cuối mục, "Bổ sung brief lô 4" mục 2) và **rà lại lượt sửa lô 3** (bốn câu đổi, ảnh `explore_like` mới). **Không bật simulator, không `xcodebuild`** (phiên chính đã chạy thử một lượt). Không sửa `content/`, không commit. Mọi số dưới đây là tôi chạy lại, không chép.

Lệnh đã chạy (script ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/t-l4/`):
- `npx tsx src/cli.ts validate ../../content` → 163 file (21 topic, 142 bài), **0 lỗi**, 216 cảnh báo: 151 `md_needs_check`, 64 `explorer_play_legacy` (SK-071, ngoài lô 4), 1 `age_words_en` (`discoverer/an-uong-lanh-manh/02:353`, bài cũ). **Không có `fact_words_en`, `fact_same_as_sentence`, `fact_same_as_reward`, `fact_not_explorer`.** (Phiên chính ghi 152 cảnh báo; chênh là 64 cảnh báo `explorer_play_legacy`.)
- `parse.py` + `checks.py`: đọc 12 file markdown, đếm từ như `countWords`, kiểm vị trí `fact`, dòng `[CẦN KIỂM]`, số, chữ cấm, "grown-up", Quyết định 44.
- `pack.py`: đọc 21 `pack.json`, đối chiếu chữ gói với markdown, `afinfo` đo **288 clip** của 48 trang (tên ô, câu chính, `fact` × EN, VI) và 259 trang Học có `fact` của cả gói.
- `links.py` + `fetch.sh` + `verify.py`: `curl -sL --compressed` **112 link** của 48 ô, lọc HTML, tìm **156 chuỗi trích nguyên văn**, gán mỗi chuỗi cho trang trong đúng cặp ngoặc đứng sau link.
- `dup.py`: Jaccard trên từ (bỏ hư từ, giữ dấu tiếng Việt) giữa **60 `fact` lô 4** (48 ô Học + 12 thẻ thưởng) và **323 `fact` của cả gói**, và giữa mỗi `fact` với **6.524** chuỗi khác của chính bài; thêm phép đếm chữ chung với `examples` của chính ô (chuỗi ba chữ liền, "chung hơn nửa số từ").
- `tray.py`: in `fact`, khối `### tray`, Quiz (dok, đáp án, lựa chọn, gợi ý, misconception), Khởi động của 12 bài rồi đọc tay (`trays-l4.txt` 2.676 dòng, `qz-l4.txt` 1.316 dòng).
- `reuse.py` (viết lại máy của tester SK-058, thêm phép kiểm hai chặng) trên **cả `content/explorer/`** và trên `content/discoverer/`.
- Đọc log Whisper `scratchpad/pipeline/tts-l4.log` (70 dòng ⚑ = 18 của #9 + 52 của #10), khớp từng dòng với 48 câu VI; cắt clip.
- Mở **20 ảnh ô trong gói** (`content/.build/pack/assets/<asset>.jpg`) cộng ảnh `explore_like` mới (941×941, xem thêm ở cỡ 170 px của ô Học).
- Rà lô 3: tải lại 8 link của bốn câu đổi, so chữ trong gói, mở ảnh.

### Đạt

**Chữ (48 `fact`)**
- 48/48 `#### group explore_*` có `fact.en` / `fact.vi` **ngay sau `sentence.vi`**, và **đúng một dòng `> [CẦN KIỂM]` ngay dưới `fact.vi`**. Không ô nào lệch. (27 ô còn một dòng `[CẦN KIỂM]` thứ hai, đều là dòng cũ của SK-058/SK-061 về câu chính hay ảnh, không phải của `fact`.)
- Số từ EN: 48/48 ≤ 8 (6 từ: 5 câu · 7 từ: 19 · 8 từ: 24). **Chữ in 12–15, không trang nào vượt 15** (25 trang bằng đúng 15). Sáu ô PM đặt trần riêng đều đạt: River, Night sky, Far away, Cool up high 7 từ (câu chính 8); Island, Hill 7 từ (câu chính 7).
- Con số: **đúng một câu** có số ("six", `#10/1 Plants`), ≤ 10. VI không có số nào khác ("một", "năm" trong "Mỗi năm" không phải con số đếm). Không số khoảng cách, nhiệt độ, tuổi sao.
- Không câu nào có máu, cái chết, cảnh săn, thiên tai, đuối nước, giao phối, nhật thực, kính thiên văn, phi hành gia, chòm sao, dải Ngân Hà, kính râm (quét 25 chuỗi cấm: 0).
- G5: `fact` không thêm tên nơi Việt Nam nào. Chỉ "Phan Xi Păng" (tên ô có sẵn) ở VI; danh từ riêng EN chỉ có Moon, Sun, Asia.
- **Quyết định 44 đạt:** bốn `fact` của `#9/3` không có "rice", "lúa", "ruộng", "Vietnam", "Việt Nam".
- **`rg` chữ cũ:** "sea of clouds", "starlight", "travels", "banks", "return", "bushes", "deep blue", "each year", "Watch the night sky", "Lots of our food" **không còn ở dòng `fact` nào**; chỉ còn ở dòng `>` ghi lịch sử và ở `image.brief` / từ khoá tìm ảnh (app không đọc). "slippery" còn đúng một chỗ: `fact` `#9/5 Rocky beach` (PM giữ, Quyết định 46).

**Bốn việc PM giao thêm**
- **`#9/4 River` không nói nước chảy.** "Rivers can be deep; stay with grown-ups." không có "flow", "current", "carry", "chảy", "cuốn"; q6 `river_water_still` (`04:…`) vẫn dựa vào câu chính ("its water flows") và gợi ý chiếc lá. **Đạt.**
- **`#9/5 Island` mang bằng chứng, không mang câu sửa.** "Seabirds come back to the same island." không có "float", "stay still", "one place"; q6 `islands_float` vẫn phải suy (chim về đúng đảo cũ → đảo còn ở đó). Dòng `>` dưới ô và dòng `>` câu q6 đều ghi "ngoại lệ Quyết định 33, Quyết định 48". **Đạt.**
- **`#10/6 Far away` không đụng q4, q5, q6.** "The Sun is bigger than the Moon." không nói xa gần, không nói sao xa nhất (q5), không ngược gợi ý q4 ("The Moon is the farthest."), không nói vế sửa q6 `moon_follows_me`. **Đạt** (gần ý `sun_card`: xem Ghi chú 6).
- **`#9/2 Cool` khớp ảnh.** Tôi mở `assets/879099fa….jpg`: một sống núi đen nhô lên giữa lớp mây trắng nhìn từ trên cao. "Some mountain tops are above the clouds." đúng điều nhìn thấy. **Đạt.**

**Lời dặn an toàn**
- Bốn câu lời dặn, mỗi câu một lý do, đúng danh sách PM: `#9/4` (sông sâu), `#9/5 Rocky beach` (đá ướt trơn), `#9/6 Cave` (hang tối), `#10/6 Night sky` (trời tối). Không bài nào có hai lời dặn.
- Hai `_topic.md` mục An toàn đã ghi "PM chốt 27/11, Quyết định 46" (#9, dòng 230) và "Quyết định 47" (#10, dòng 191), có chép câu mới.

**Nguồn**
- Link ở `docs/backlog/SK-070-lo4-nguon.md` và link trong 12 bài **trùng khít: 112/112**, không thừa thiếu.
- 112 link: **99 trả 200** bằng `curl`. 11 trả 403, 1 không nối được (`bionumbers.hms.harvard.edu`). Link LibreTexts (`#9/3 Near rivers`) chỉ mở được khi giữ cả cặp ngoặc `(Sumner)` trong địa chỉ — mở đúng thì 200.
- **156 chuỗi trích: 138 khớp nguyên văn bằng máy**, 15 nằm trên trang chặn máy, 3 phải kiểm tay. Hai trong ba là lỗi máy tôi: FAO EcoCrop (trích có dấu "…": trang có "Tea is a woody shrub with pale - dark green leaves under natural conditions reaching a height of 5-15 m.") và RMG (trang có "In fact the Moon is 400 times smaller than the Sun , but also 400 times closer to Earth."). Chuỗi thứ ba **không có trên trang** — xem Nên sửa 3.
- **48/48 ô có ít nhất một chuỗi trích tôi tự xác nhận nguyên văn trên một trang mở được bằng máy** (bài học lô 3 mục 2 đạt), kể cả `#10/6 Night sky` (một link, lời dặn an toàn, Quyết định 47).
- Các câu khoa học đáng ngờ nhất đều có câu đỡ đúng chữ: WSU ("if not pruned, the plants can grow 20 to 40 feet tall") cho cây chè thành cây; NPS Tallgrass ("Though many grass species grow taller than people") cho cỏ cao; NPS ("winds snakelike") cho sông uốn khúc; Audubon ("Once mature they return to the island where they grew up") và RSPB ("often going back to the same nest burrow") cho chim biển; Cleveland Clinic ("Fingernails typically grow about 3 millimeters per month") và Science Focus ("less than 10cm every thousand years") cho nhũ đá so với móng tay; NWS ("twilight") và HKO cho trời còn sáng sau hoàng hôn; NASA Space Place và RMG cho Mặt Trời to hơn Mặt Trăng; Illinois Physics ("A glass of water appears clear…") cho nước biển trong cốc.

**Gói đã build (`content/.build/pack`)**
- Chữ `fact` lô 4 trong gói **khớp 48/48 với markdown** (đúng bản chốt nguồn 27/11, kể cả tám câu đổi và VI `#9/6 Huge caves`).
- **288/288 clip** của 48 trang (tên ô, câu chính, `fact`; EN và VI) có file thật trong `assets/`, **0 thiếu**.
- Thời lượng giọng đầu (`afinfo`): **48/48 trang ≤ 8,65 s**, rất xa trần 12 s và không trang nào tới 10 s. Dài nhất VI **8,65 s** (`#9/2 Fansipan`: 1,40 + 3,79 + 3,46), rồi 8,58 (`#9/3 Villages`), 8,42 (`#10/3 Lights on`). Dài nhất EN **8,03 s** (`#9/2 Fansipan`). Ngắn nhất VI 5,73 s.
- Cả gói (**259 trang Học có `fact`**, lô 0–4): không trang nào quá 12 s; dài nhất 10,50 s (`sinh-vat-song-o-dau/2 explore_not_alive`), như lô 3.
- Không clip `fact` VI nào cụt: giây/âm tiết trung vị **0,356**, nhỏ nhất 0,314 (`#9/4 Mekong`), lớn nhất 0,410 (`#10/2 Night`) — 0/48 ngoài khoảng 0,20–0,45.
- So mọi chuỗi `en`/`vi` của markdown với gói ở bốn chủ đề (#9, #10, `lon-len`, `cay-quanh-em`): chỉ **hai** chuỗi không có trong gói, cả hai là `alt` ô `lon-len/04 explore_like` — xem Nên sửa 2. Mọi chữ khác (câu hỏi, gợi ý, giải thích, nhãn khay, từ vựng, thẻ thưởng) khớp.

**Soát gần trùng**
- 60 `fact` lô 4 so với **323 `fact` của cả gói**: 11 cặp ≥ 0,40, tôi đọc hết. Chín cặp là nhóm lời dặn "stay with grown-up(s)" (bốn câu PM chấp nhận, cộng `#10/2 Bedtime` chỉ trùng chữ "grown-ups") và hai cặp là khuôn so sánh "longer than a bed / your arm" (`#9/4 Mekong` với thẻ `coconut_card` #7/6 và với `#8/5 explore_pods`) — xem Ghi chú 7. Không cặp nào trùng ý thật.
- 6.524 cặp trong cùng bài: 14 cặp ≥ 0,40, tôi đọc hết; tất cả là trùng danh từ của ô (sea/salty, mountain tops, rice fields, Fansipan, stars) hoặc là cặp cố ý đã ghi trong bảng mục 4.
- Chung chữ với `examples` của chính ô: **bốn cặp chung ba chữ liền** — `#10/3 Sunset` ("birds fly home", đã ghi), `#10/1 Warm` ("in the sun", đã ghi), `#10/5 Twinkle` ("some stars look", **chưa ghi**), `#9/6 Cave` ("with a grown-up", **chưa ghi**; đây là ví dụ an toàn mà `fact` cố ý mang). Xem Nên sửa 4. Không cặp nào chung hơn nửa số từ.

**Khay Chơi, Quiz, Khởi động**
- Đọc khối `### tray` của cả 12 bài: **không `fact` nào đẩy bé xếp sai.** Không câu nào gọi tên một món thuộc nhóm khác với nhóm nó phải vào. `#10/3 Noon` ("nghỉ chỗ râm mát lúc trưa") còn đỡ bé nhận ra món bẫy "Resting at noon" thuộc nhóm Midday.
- **18 câu Khởi động** trỏ sang #9, #10 (`rg recall_from.lesson`), đều nằm trong #9, #10, khớp bảng hệ quả. Tôi đọc cả 18: mọi câu còn căn cứ ở câu chính hay ảnh của bài trước sau khi `examples` thôi được đọc. Yếu nhất đúng như content-editor ghi: `#9/5 w3` (bãi biển là chỗ đất gặp biển — nay nhìn ảnh) và `#10/6 w3` (gà gáy — dựa kệ Chơi và thẻ thưởng). `#9/5 w2` (rùa con ra biển) vẫn đúng với câu lô 3 đã đổi.
- 12 câu q6 misconception: **không `fact` nào nói mệnh đề sửa.** Quét chữ chung giữa `fact` và mọi câu DOK 2 cùng bài: ba cặp chung ≥ 2 chữ — `#10/3 q5` ("birds fly home", cố ý), `#10/5 q5` ("see stars"), `#10/5 q6` ("little stars", xem Ghi chú 8). Không cặp nào lộ đáp án.

**Ảnh trong gói (20 ô đã mở)**
- Khớp: `#9/2 Cool` (đỉnh núi trên mây), `Fansipan` (dãy núi nhiều đỉnh), `Hill` (đồi chè, luật 7 đã ghi "câu nói điều ảnh không thấy"), `Mountain`; `#9/1 From up high` (hình vẽ đủ núi, đồng bằng, sông, hồ, bãi cát, biển, đảo), `Flat land`, `Water on land`; `#9/3 Near rivers` (sông uốn khúc), `Villages`; `#9/4 Lake` (mặt nước in bóng mây và hàng cây), `River`; `#9/5 Sandy`, `Rocky` (đá tròn ướt), `Island`; `#9/6 Stalactites`, `Huge caves` (người bé xíu); `#10/1 Keep eyes safe` (bé đội nón lá rộng vành), `Warm`; `#10/2 Day`, `Night` (cùng ngôi nhà, cảnh đêm xám); `#10/3 Noon`, `Lights on` (đèn đường, trời còn ánh xanh tím); `#10/4 Full Moon` (thấy vệt sẫm), `Thin Moon` (trăng lưỡi liềm lúc chạng vạng); `#10/5 City lights`; `#10/6 Day sky`, `Night sky`, `Near us` (diều có dây).
- **Ngoài ảnh**: mỗi bài tối đa một ô, trừ `#10/3` có hai (Noon: con vật; Sunset: chim) — rơi đúng vào ngoại lệ "câu hỏi cần" của Quyết định 40 vì q5 dựa vào `fact` ô Sunset. **Trả lời câu hỏi để mở của content-editor: ảnh ô Sunset (`assets/0b276128….jpg`) không có đàn chim nào** (trời cam, sông, một chiếc thuyền).
- Một ô **không khớp ảnh**: `#9/5 Bay` — Nên sửa 1.

**Dọn "Dùng lại hình" (Quyết định 43, 52)**
- `reuse.py` trên cả `content/explorer/`: **1.957 tham chiếu "Dùng lại hình", 0 tham chiếu hỏng** (mọi chỗ trỏ tới bài có thật và key có thật), **0 chỗ trỏ hai chặng ở #9 và #10**. Tiêu chí lô 4 đạt.
- Máy báo **16 chỗ hai chặng ở chủ đề khác** (không phải 18 như Quyết định 52 ghi), ở **hai** chủ đề Explorer: `cay-quanh-em/03:253` (`tray_sparrow`), `cay-quanh-em/05:87` (`w2`), `cay-quanh-em/07:319, :582, :610` (`tray_fern`, `fern`, `fern_card`); `thoi-tiet-va-cac-mua/01:394, :432, :451, :479, :487, :556, :567, :578` (`q2`, `q3_sunny`, `q3_rainy`, `q4_rainy`, `q4_sunny`, `sunny`, `rainy`, `cloudy`), `thoi-tiet-va-cac-mua/02:49, :369, :431` (`w1`, `q1_lotus`, `q3_dry`). Hai chủ đề còn lại trong danh sách SK-058 (`thoi-tiet-va-thien-tai`, `an-uong-lanh-manh`) nằm ở **Discoverer**, nên con số 18 chắc là của lượt chạy trên cả `content/`. Không tính là lỗi lô 4 (SK-074).
- Bảng dọn hình của content-editor đúng: **24 dòng** trong #9, #10 trỏ sang `discoverer/…` (17 ở `nui-song-va-bien`, 7 ở `bau-troi-ngay-va-dem`), đếm bằng `rg`.

**Giọng VI (máy tự kiểm)**
- Log lô 4 có 70 dòng ⚑ trên cả hai chủ đề; **chỉ 4/48 clip `fact` bị đánh dấu (8,3%; lô 3 là 3,8%)**: `#9/2 Fansipan` ("Phan Xi Păng" → "phan xipang"), `#10/2 Day` ("Ong" → "ông", xem Nên sửa 5), `#10/5 Starry night` ("các vì sao" → "các vị sao"), `#10/6 Near us` ("Diều" → "dìu"). 66 dòng ⚑ còn lại là câu chính, nhãn, ví dụ, gợi ý, giải thích.
- Hai lỗi đọc lặp cả bài, không chỉ ở `fact`: "các vì sao" → "các vị sao" (9 dòng ở #10/5, #10/6) và "diều" → "dìu/dịu" (11 dòng ở #9/2, #10/6). Chữ content-editor lo trước mà máy **không** đánh dấu: "Chè…" (`#9/1`), "Cú…" (`#10/2`), "cá tra dầu", "nhũ đá".
- Không clip `fact` nào bị "cụt cuối" hay ngắt quá 0,8 s.

**Rà lại lượt sửa lô 3**
- **4/4 câu đổi đã vào gói đúng chữ:** `#8/4 explore_butterfly` "Cabbage white butterflies lay eggs one by one." · `#8/4 explore_like` "Buffalo mums have horns, too." · `#8/3 explore_ducklings` "Little turtles find the ocean on their own." · `#8/6 explore_food` "Cats can hardly taste sweet food." Thời lượng trang VI: 6,91 · 6,09 · 7,67 · 7,22 s.
- **Nguồn bốn câu: 8/8 link mở được** (EurekAlert trả 202 kèm trang chặn, đã ghi là link hai), và mọi chuỗi trích trên trang mở được đều đúng nguyên văn: ADW ("Both sexes bear horns, although those of the female are smaller than those of the male."), National Geographic ("they also have horns"), UC IPM ("lay whitish, elongated eggs singly on the undersides of leaves."), UMaine ("laid singly on the underside of leaves"), NOAA ("the turtles find their way to the ocean via the downward slope of the beach"), NPS ("The hatchlings use a combination of cues to find the ocean"), PLoS Genetics ("may be unable to detect the sweetness of sugars").
- **Dòng `>` lượt sửa đầu đã đúng:** `lon-len/04:127–128` không còn cụm "nhìn thấy được trong ảnh (trâu mẹ có sừng đứng cạnh nghé)"; dòng mới tả khung ảnh mới. `cay-quanh-em/03:108` có dòng luật 7 (tán rộng, không thấy tầng).
- **Ảnh `explore_like` mới đạt.** Asset trong gói là khung riêng (`bc9f9c5e…`, 941×941, không còn `same_as`): thấy trâu mẹ cúi gặm cỏ với **hai sừng cong màu ngà rõ ở góc trái dưới** và nghé đứng bú phía sau. Tôi thu ảnh xuống 170 px (cỡ ô Học trên iPhone 16) rồi phóng lại: hai sừng sáng vẫn tách khỏi đầu đen và nền cỏ, **nhận ra được**. Câu "Buffalo mums have horns, too." nay nói điều nhìn thấy được. (Trên máy thật chưa kiểm.)

### Lỗi chặn

Không có.

### Nên sửa

1. **`#9/5 explore_bay`: `fact` nói điều trái với ảnh, và nguồn tả một vịnh khác.** `content/explorer/nui-song-va-bien/05-bai-bien-dao-va-vinh.md:213–214`, ảnh `content/.build/pack/assets/36c81b87….jpg`.
   - Bước tái hiện: mở #9 bài 5 → Học → ô Bay. Bé nhìn hình và nghe "This bay is round, like a bowl." · "**Vịnh này** tròn như một cái bát."
   - Mong đợi: câu không nói ngược điều bé nhìn thấy (luật 7), nhất là khi câu dùng chữ chỉ trỏ "This bay" · "Vịnh này".
   - Thực tế: ảnh trong gói là **một bờ cát cong thoải với mỏm đá dài nhô ra biển, mở toang ra phía ngoài** — **không tròn, không giống cái bát** (tôi nhận là bãi Man O'War cạnh Durdle Door, Dorset; dù tên nơi là gì thì hình dạng trong ảnh vẫn không phải vịnh tròn). Mục ảnh (`content/images/explorer/nui-song-va-bien/bai-bien-dao-va-vinh.json`, `learn.explore.explore_bay`) là Commons "Huge attractive beach rock (Unsplash)" của Rob Bye, ghi chú designer nhận là "vịnh West Lulworth". Hai nguồn ở dòng `[CẦN KIỂM]` (Geological Society "small, almost circular bay", Dorset NL "near-perfect circular bay") tả **Lulworth Cove**, một vịnh tròn khác cách đó khoảng một ki-lô-mét — không phải vịnh trong ảnh. Dòng `>` `:227` cũng nhận sai ảnh.
   - Đề nghị: (a) đổi câu sang điều ảnh này thấy được và có nguồn (ví dụ hướng "Land curves around this quiet water." — cần nguồn mới, và soát với ví dụ một "land wraps around the water"), hoặc (b) nhờ designer đổi ảnh sang đúng Lulworth Cove (hoặc một vịnh tròn CC0 khác) rồi giữ câu. Câu dự phòng ghi sẵn ở dòng `:215` ("Boats often rest in quiet bays.") cũng trái ảnh (ảnh chỉ có một xuồng phao nhỏ). Đổi câu thì sinh lại 2 clip và sửa bảng mục 3, 4, 7.
2. **Gói lệch markdown: `alt` ô `lon-len/04 explore_like` còn là chữ cũ.** `content/explorer/lon-len/04-con-vat-doi-hinh-dang.md:130–131` ghi "A buffalo mum and her calf" · "Trâu mẹ và nghé"; gói (`pack.json` của `lon-len`) vẫn là "A buffalo calf drinking milk" · "Nghé đang bú sữa".
   - Nguyên nhân: `build` đọc `content/.build/tts/explorer/lon-len/04-con-vat-doi-hinh-dang.json` (sửa lần cuối **26/11 15:55**), mà file này chỉ sinh lại khi chạy `import`/`tts`. Markdown sửa 27/11 14:14, gói build 27/11 15:26 — ảnh mới vào gói (lấy từ `content/images/…json`) nhưng `alt` thì không. File trung gian còn giữ cả `image.brief` cũ ("Dùng lại hình `explore_calf`…").
   - Hậu quả: VoiceOver và chế độ chữ đọc "Nghé đang bú sữa" cho khung ảnh nay là trâu mẹ và nghé. Không ảnh hưởng chữ bé nghe (`fact`, câu chính đều đúng).
   - Đề nghị: phiên chính chạy lại `import` + `tts` cho `lon-len` (không có chữ đọc nào đổi nên TTS sẽ dùng lại clip cũ) rồi `build`, `check-pack`. Tôi đã so **mọi** chuỗi `en`/`vi` của #9, #10, `lon-len`, `cay-quanh-em` với gói: đây là chỗ lệch duy nhất.
3. **`#9/2 explore_cool`: một chuỗi trích không có trên trang NASA.** `content/explorer/nui-song-va-bien/02-nui-va-doi.md:188`.
   - Dòng ghi: NASA Earth Observatory, "Cloudy cloak over the Northwest" ("**Parts of the Olympic Mountains and Oregon Coast Range are visible above the clouds.**").
   - Thực tế: tôi tải trang (200) và cụm "above the clouds" **không xuất hiện ở đâu**. Trang viết "taller portions of the Olympic Mountains in Washington and the Oregon Coast Range appeared island-like, **protruding above the cloud layer**" — chuỗi thứ hai của dòng ("protruding above the cloud layer") thì đúng nguyên văn.
   - Khoa học vẫn đỡ đủ (NASA + MWIS "placing the mountain tops above banks of low level cloud or fog", tôi kiểm thấy nguyên văn), nên không đổi câu; chỉ cần sửa chuỗi trích thứ nhất cho đúng chữ trang. Cùng loại với NS8 lô 2 (tên trang sai).
4. **Bảng soát gần trùng (mục 4) sót hai cặp chung ba chữ liền với `examples` của chính ô.** Dòng 3544 của ticket đang khẳng định "không cặp nào chung ba chữ liền trở lên, trừ #10/3 Sunset".
   - `#10/5 explore_twinkle` "**Some stars look** a little red or blue." với ví dụ một "**some stars look** brighter" (Jaccard EN 0,43).
   - `#9/6 explore_cave` "In dark caves, stay **with a grown-up**." với ví dụ ba "go into caves **with a grown-up**" (chung 4/7 từ; đây là ví dụ an toàn mà `fact` cố ý mang — chỉ cần ghi).
   - Bài học lô 3 mục 4 đòi ghi **mọi** cặp chung từ ba chữ liền trở lên. Đề nghị thêm hai dòng; `#10/5 Twinkle` nên cân nhắc viết lại mở đầu (xem Ghi chú 8).
5. **`#10/2 explore_day`: máy nghe "Ong" thành "ông" cả hai lượt.** `content/explorer/bau-troi-ngay-va-dem/02-ngay-va-dem.md`, clip `02-bau-02-day-vi.m4a` trong thư mục nghe.
   - Content-editor đã lường trước (mục 8: "Ong…" đầu câu, câu dẫn thay "Những chú ong…"); Whisper xác nhận rủi ro. Nếu người nghe thấy VieNeu đọc ra "ông" thì nghĩa câu đổi hẳn ("ông bay đi tìm hoa").
   - Đề nghị: nghe clip 02 trước; sai thì đổi VI thành "Những chú ong bay đi tìm hoa vào ban ngày." (EN giữ) và sinh lại 1 clip. Hai lỗi đọc lặp khác ("các vì sao" → "các vị sao", "diều" → "dìu") nằm ở nhiều câu ngoài `fact`, nên là việc chung của chủ đề #10, không phải của lô `fact`.

### Ghi chú

1. **Bảng mục 3 ghi "Hai câu có số" nhưng chỉ có một** ("six", `#10/1 Plants`). Máy đếm cả EN lẫn VI đều ra một. Sửa một chữ.
2. **"Đúng bốn câu grown-up" chỉ đúng với lời dặn.** `rg` trên dòng `fact` ra **năm** câu có chữ "grown-up(s)" / "người lớn": thêm `#10/2 Bedtime` "Children need more sleep than grown-ups." (không phải lời dặn). Nên ghi rõ "bốn câu **lời dặn**" ở ticket và `_topic.md` để lượt rà sau không nhầm.
3. **Mười hai trang nguồn chặn máy hoặc không nối được** (người duyệt chuyên môn mở bằng trình duyệt): `darksky.org` (403, `#10/5 City`), `fws.gov` PDF cá tra dầu (403, `#9/4 Mekong`), `www.fws.gov` Midway (403, `#9/5 Island`), `legacy.caves.org` ×2 (403, `#9/6 Cave`, `Stalactites`), `allaboutbirds.org` (403, `#10/3 Sunset`), `cdc.gov` (403, `#10/2 Bedtime`), `hopkinsmedicine.org` (403, `#10/1 Light`), `open.edu` (403, `#10/5 Twinkle`), `royallifesaving.com.au` (403, `#9/4 River`), `ryde.nsw.gov.au` (403, `#10/4 Mid-Autumn`), `bionumbers.hms.harvard.edu` (không nối được, `#9/6 Stalactites`). Sáu ô vì thế chỉ còn **một** link mở được bằng máy: `#9/4 Mekong`, `#9/6 Cave`, `#10/2 Bedtime`, `#10/5 Twinkle`, `#10/5 City`, cộng `#10/6 Night sky` (vốn một link). Mỗi ô vẫn có ít nhất một câu trích tự xác nhận, nên không nâng lên "Nên sửa"; nếu muốn chắc như lô 3 thì thêm một nguồn mở được cho sáu ô này.
4. **Số 18 của Quyết định 52 nên ghi là 16** cho phạm vi `content/explorer/` (danh sách đủ ở phần Đạt). Hai chủ đề còn lại trong ghi chú SK-058 là Discoverer.
5. **`#9/3 explore_village` nói cảnh ban đêm trên ảnh ban ngày.** Ảnh là ruộng lúa và xóm nhà lúc trưa; `fact` "Seen from up high, towns glow at night." Vật (phố, nhà) có trong ảnh nên không tính là "ngoài ảnh", và dòng `>` đã ghi; chỉ lưu ý bài 3 vì thế có hai ô nói điều ảnh không thấy (ô Plain nói ngựa vằn). Tương tự `#9/1 From up high` nói "a cup" — cái cốc không có trong hình vẽ.
6. **`#10/6 Far away` gần ý thẻ `sun_card` bài 1** ("The Sun is huge, but very far away." / "The Sun is bigger than the Moon."): cùng nói Mặt Trời to, cùng mở đầu "The Sun is". Thêm nữa, ảnh ô (hai người ngắm **sao**) không có Mặt Trời lẫn Mặt Trăng, nên đây là chỗ câu và ảnh rời nhau nhất của lô 4 sau ô Bay. PM đã để mở (Chốt nguồn lô 4, "Còn mở" mục 2); tôi nghiêng về đổi câu nếu PM có nguồn cho một ý khác.
7. **Khuôn so sánh "longer than a bed" dùng hai lần trong gói Explorer:** `#9/4 Mekong` "Some catfish here grow longer than a bed." và thẻ `coconut_card` của `#7/6` "Its leaves can be longer than a bed." (thêm `#8/5` "longer than your arm"). Máy không bắt vì khác danh từ; bảng mục 4 không có dòng nào. Chỉ là khuôn lặp, không sai.
8. **`#10/5 Twinkle` đặt chữ "little" cạnh "stars" ngay trước q6 `stars_are_tiny`.** `fact` "Some stars look **a little** red or blue." · q6 "Stars are tiny, like **little** sparkles." (Sai, DOK 2). Không phải mệnh đề sửa, không lộ đáp án, nhưng chữ lặp kéo nhẹ về phía quan niệm sai. Viết lại mở đầu ("Stars can look red or blue.", 6 từ) vừa gỡ chuyện này vừa gỡ cặp chung ba chữ ở Nên sửa 4 — cần đếm lại từ và giữ nguồn.
9. **Hai chỗ VI nói hẹp/rộng hơn EN một chút** (cùng loại lô 1 góp ý 10, lô 3 góp ý 9): `#9/4 Mekong` EN "Some catfish here…" · VI nêu hẳn loài "**cá tra dầu**"; `#10/4 Thin Moon` EN "near sunset" · VI "lúc **chạng vạng**". Cả hai dễ hiểu hơn trong tiếng Việt, chỉ ghi cho nhất quán.
10. **Bảng thời lượng ước (mục 7) cao hơn thật ở mọi trang.** Ước trang dài nhất 9,25 s (#9/1 From up high, #9/3 Villages, #9/4 Mekong, #10/3 Lights on); thật lần lượt 8,34 · 8,58 · 8,38 · 8,42 s. Trang dài nhất thật là `#9/2 Fansipan` 8,65 s (ước 8,9). Hệ số 0,35 s/âm tiết vẫn sát (trung vị thật 0,356); phần cộng 0,4 s mỗi đoạn mới là chỗ dư. Không ảnh hưởng kết luận.
11. **Chữ EN ngoài Starters/Movers vẫn chưa kiểm được bằng máy** (còn mở từ lô 2): repo không có danh sách từ. Cột "Từ ngoài" của bảng mục 3 là ước lượng. Từ lô 4 đáng rà khi có danh sách: `clear`, `tea`, `goats`, `steep`, `zebras`, `bend`, `glow`, `mirror`, `catfish`, `shells`, `slippery`, `seabirds`, `bowl`, `stalactites`, `nails`, `dust`, `festival`, `parks`, `dew`, `shade`, `lizards`, `vegetables`.
12. **`validate` của tôi ra 216 cảnh báo, phiên chính ghi 152.** Chênh đúng 64 cảnh báo `explorer_play_legacy` (SK-071 bước 2, mọi bài Explorer còn `build_tray`). Không phải lỗi của lô 4; chỉ nên thống nhất con số khi PM nghiệm thu.

### Chưa kiểm

- **Nghe clip VI**: phiên này không có loa. Tôi cắt **50 clip** vào `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l4-nghe-vi/` kèm `README.txt` (chữ EN và VI, thời lượng clip, thời lượng cả trang, lý do): 01–04 bốn clip `fact` máy còn đánh dấu ("Phan Xi Păng", "Ong", "các vì sao", "Diều"); 05–14 chín câu đổi hay sửa khi chốt nguồn cộng hai clip **EN** (08 `#9/4 River` để nghe dấu chấm phẩy "deep; stay", 13 `#9/2 Hill` "Tea plants"); 15–50 chữ khó còn lại ("nhũ đá", "cá tra dầu", "Chè…", "Cú…", "trong veo", "dê núi", "ngựa vằn", "uốn lượn", "phố sáng đèn", "tấm gương", "vỏ sò tí xíu", "cái bát", "thằn lằn", "nón rộng vành", "sáu tiếng", "ướt đẫm sương", "chạng vạng", "châu Á", "tết ngắm trăng", "công viên"…).
- **Clip EN**: máy không tự kiểm EN. Ngoài hai clip tôi cắt, danh sách ở mục 8 ("stalactites", "seabirds", "catfish", "zebras", "lizards", "Fansipan"…) chưa ai nghe.
- **Cân âm lượng (LUFS)** clip `fact` so với câu chính: chưa đo (như lô 0–3).
- **Mười hai trang nguồn chặn máy** (Ghi chú 3): chưa ai mở bằng trình duyệt.
- **Hai mươi tám ảnh ô còn lại của lô 4**: tôi mở 20 ô có câu nói điều nhìn thấy được; các ô còn lại chỉ đọc `alt` (câu của chúng không tả ảnh).
- **Mọi ca cần máy**: bố cục mẩu "Bé có biết?" với 12 bài mới, Dynamic Type, iPad, VoiceOver (gồm `alt` ở Nên sửa 2), Giảm chuyển động, luồng Học → Chơi → Quiz thật, và "sừng trâu mẹ có thấy ở cỡ ô Học trên iPhone 16" (tôi chỉ thu nhỏ ảnh để ước). Phiên này không bật simulator theo luật một máy (Duy chốt 29/10; phiên chính đã chạy một lượt).

### Sửa theo tester lô 4 (27/11)

Content-editor, nháp AI. Chỉ sửa `content/` và ticket này (+ `SK-070-lo4-nguon.md`). Không chạy `validate`, TTS, build (việc phiên chính). Không commit.

**1. `#9/5 explore_bay` (Nên sửa 1): đổi câu, chọn hướng (a).** `content/explorer/nui-song-va-bien/05-bai-bien-dao-va-vinh.md:213–217, :228`.
- Cũ: "This bay is round, like a bowl." · "Vịnh này tròn như một cái bát." (trái ảnh; nguồn tả Lulworth Cove).
- **Mới: "Over many years, waves can make bays." · "Qua rất nhiều năm, sóng biển có thể tạo nên vịnh."** Bảy từ; câu chính tám từ, chữ in mười lăm; VI mười một âm tiết, trang VI ước 8,55 s (< 10 s). Từ ngoài Starters/Movers: không ("waves" có ở thẻ từ `wave` của bài).
- Vì sao câu này: ảnh là bờ cát cong và mỏm đá nhô ra, đúng kiểu vịnh do sóng bào mòn đá mềm (headlands and bays), nhưng câu **không chỉ trỏ** ("this bay"), nên đúng dù ảnh là vịnh nào và không phải đổi lại nếu designer thay ảnh. Bám tên ô (vịnh), vật trong ảnh (biển, bờ, đá); không phải ô "ngoài ảnh" (ô ngoài ảnh của bài vẫn chỉ là Island, Quyết định 40). "can" giữ cho đúng: không phải vịnh nào cũng do sóng (có vịnh do thung lũng sông ngập, do kiến tạo). "Over many years" cho bé biết việc này rất chậm.
- Soát luật: không chữ DOK 2 của bài (q4 "sand", "sandcastle", "build", "shape"; q5 "lake", "land … around"; q6 "float", "island", "stay"); không chung chữ nào với ba `examples` của ô; G1–G5 đạt (không tên nơi, không thiên tai). Gần trùng: xem dòng mới ở bảng mục 4.
- Hướng tester gợi ý ("Land curves around this quiet water.") không dùng: chung "around the water" với ví dụ một, "quiet" gần ý ví dụ hai ("calm"), và lại chỉ trỏ ảnh. Câu dự phòng cũ "Boats often rest in quiet bays." bỏ (trái ảnh, mang ý "calm").
- **Nguồn: chưa mở** (content-editor không có web). Đề xuất cho agent web, cần hai tổ chức, ít nhất một trang mở được bằng máy:
  1. British Geological Survey, Discovering Geology, "Coastal erosion": https://www.bgs.ac.uk/discovering-geology/earth-hazards/coastal-erosion/ (chưa mở; địa chỉ đoán; tìm câu đá mềm bị sóng bào mòn thành vịnh, đá cứng thành mũi đất).
  2. National Geographic Society, Education, "Bay": https://education.nationalgeographic.org/resource/bay/ (chưa mở; tìm câu vịnh hình thành do xói mòn).
  3. Trang đã mở 27/11 cho câu cũ, cần tìm câu mới: The Geological Society, https://www.geolsoc.org.uk/GeositesLulworth (biển phá lớp đá cứng rồi bào mòn đá mềm phía sau?) và Royal Geographical Society, https://www.rgs.org/schools/teaching-resources/jurassic-coast-of-dorset-and-east-devon/lulworth-cove-and-durdle-door (đã thấy "A circular eroded cove…"; cần chữ "waves" hay "sea").
  Không trang nào đỡ thì dùng câu dự phòng ghi ở dòng `[CẦN KIỂM]`: "Some bays are bigger than a whole country." · "Có những vịnh còn rộng hơn cả một đất nước." (bảy từ; cần nguồn riêng).
- **Nguồn đã mở 27/11 (agent web đợt 3, `sk070-lo4-nguon-3.md`; thay cho đề xuất "chưa mở" ở trên và câu đầu mục "Còn chưa chắc"): câu mới giữ nguyên, khớp có nới.** Royal Geographical Society, Lulworth Cove and Durdle Door ("the sea has carved out the other rocks…", "over the last 8000 years") và The Geological Society, Geosites Lulworth ("breached by the sea which has then eaten into the softer…"); chữ "waves" theo National Geographic Education "Bay" ("Many bays are formed as the coastline erodes…") và "Erosion" ("waves pound rocks…"), vì hai nguồn chính nói "the sea". BGS `coastal-erosion` 404, không dùng. Dòng `[CẦN KIỂM]` đã bỏ chữ "chưa mở" và câu dự phòng; `SK-070-lo4-nguon.md` dòng 9/5 và dòng tổng đã cập nhật. `#10/5 explore_twinkle`: WSU và OpenLearn mở lại 27/11, vẫn có chữ.
- Dòng `>` ảnh (`:228`) sửa: ảnh là Commons "Huge attractive beach rock (Unsplash)" (Rob Bye), bờ cát cong, mỏm đá dài, vịnh mở ra ngoài; không phải Lulworth Cove. Ghi để designer xem lại chữ "hills" trong `alt` "Sea held by curving hills" (tester không báo, content-editor chưa tự mở ảnh; `alt` không đổi). Dòng `>` đầu mục Học (`:127`) sửa: q3 nay dựa vào câu chính, ảnh, gợi ý.
- Bảng đã sửa: mục 3 (dòng Bay), mục 4 (dòng mới), mục 6 (dòng #9/5 Bay), mục 7 (Bay 8,55), mục 8 (chữ nên nghe), `SK-070-lo4-nguon.md` (dòng 9/5, dòng tổng).

**2. `#9/2 explore_cool` (Nên sửa 3):** chuỗi trích NASA đổi thành đúng chữ trang tester ghi: "taller portions of the Olympic Mountains in Washington and the Oregon Coast Range appeared island-like, protruding above the cloud layer" (`02-nui-va-doi.md:188`; ghi kèm chuỗi cũ không có trên trang). Câu bé nghe không đổi, không sinh clip.

**3. Bảng soát gần trùng (Nên sửa 4):** thêm hai dòng ở mục 4 và sửa câu tổng dưới bảng (nay ghi đủ bốn cặp chung ba chữ liền với `examples`, kể cả #10/1 Warm "in the sun" tester đếm).
- `#10/5 explore_twinkle`: **đổi chữ EN** "Some stars look a little red or blue." → **"Stars can look red or blue."** (sáu từ, chữ in mười hai). Gỡ cụm "some stars look" chung với ví dụ một và chữ "little" đứng trước q6 `stars_are_tiny` (Ghi chú 8). VI giữ "Có ngôi sao trông hơi đỏ hay hơi xanh." (không có "bé", "nhỏ" của q6 VI; "hơi" sát OpenLearn "slightly"); VI nói hẹp hơn EN một chút, ghi ở dòng `>`. Nguồn không đổi (WSU "some appeared more blue and red"; OpenLearn).
- `#9/6 explore_cave`: **giữ chữ**, có lý do: ví dụ ba là lời dặn bắt buộc của `_topic.md`; Quyết định 29 cho `fact` mang đúng lời dặn đó khi `examples` thôi được đọc, Quyết định 46 giữ khuôn "stay with a grown-up" có chủ ý kèm lý do. Chung chữ là hệ quả của việc mang lời dặn. PM xác nhận nếu muốn coi đây là ngoại lệ có ghi của luật "không chép `examples`".

**4. Ghi chú nhỏ về bảng:**
- Ghi chú 1: mục 3 "Hai câu có số" → "Một câu có số".
- Ghi chú 2: mục 3 (đoạn lời dặn dưới bảng) ghi rõ "bốn câu **lời dặn**"; chữ "grown-up(s)" có ở năm `fact`, câu thứ năm (#10/2 Bedtime) không phải lời dặn. Ghi cùng ý ở hai `_topic.md` (`nui-song-va-bien/_topic.md` mục An toàn, `bau-troi-ngay-va-dem/_topic.md` mục An toàn).

**Clip cần sinh lại (phiên chính, `tts` cho hai chủ đề rồi `build`, `check-pack`):** ba clip.
- `nui-song-va-bien/05` `explore_bay` `fact` **EN và VI**.
- `bau-troi-ngay-va-dem/05` `explore_twinkle` `fact` **EN** (VI không đổi chữ, TTS dùng lại clip cũ).

**Không làm ở lượt này:**
- Nên sửa 2 (`alt` `lon-len/04` trong gói): việc phiên chính (`import` + `tts` + `build`); markdown đã đúng.
- Nên sửa 5 (`#10/2 explore_day` "Ong" → "ông"): chờ người nghe clip `02-bau-02-day-vi.m4a`. Nếu sai, VI đổi thành "Những chú ong bay đi tìm hoa vào ban ngày." (EN giữ; trang VI tăng hai âm tiết, ước 7,85 s); content-editor sửa khi được báo.
- Ghi chú 4 (số 18 → 16 ở Quyết định 52) là chữ của PM. Ghi chú 6 (#10/6 Far away gần `sun_card`) PM đang để mở.

**Còn chưa chắc:** câu mới ô Bay chưa có nguồn mở; nếu agent web không tìm được hai tổ chức thì đổi sang câu dự phòng (lại sinh hai clip, sửa các bảng như trên). Tester nên mở lại ảnh ô Bay để xác nhận câu mới không trái ảnh, và xem `alt`.

## Phiên chính sau sửa theo tester lô 4 (27/11, PM ghi hộ)

- Nguồn câu Bay mới đã mở (agent web đợt 3, `sk070-lo4-nguon-3.md`): RGS, Geological Society, National Geographic Education "Bay" và "Erosion". Câu giữ nguyên.
- TTS lại `nui-song-va-bien`, `bau-troi-ngay-va-dem`, `lon-len` (gồm `import` cho `alt` mới của `explore_like`). `build` exit 0, `check-pack` OK. Gói có câu Bay mới và Twinkle EN mới, `alt` "Trâu mẹ và nghé"; không còn "This bay is round". Bản Release build OK.
- Chạy thử một lần trên iPhone 16: #10 bài 1 trang có `fact` hiện mẩu, nút → khoá theo thanh nghe; #8 bài 4 chế độ Tiếng Việt, ảnh trâu mẹ thấy sừng.

## Nghiệm thu PM lô 4 (27/11)

Chế độ auto (Duy 17/11, 22/11; phiên chính giao 27/11: không hỏi Duy). PM chốt theo khuyến nghị, ghi ở Quyết định 53–55. Việc của Duy ghi ở "Câu hỏi còn mở" 11, không chặn việc nào của SK-074.

**Kết luận: lô 4 đạt, done 27/11 (chờ Duy commit, nghe clip VI).** Đây là lô cuối. PM grep `^fact.en:` ở `content/explorer/`: **64/64 file, 323 dòng = 259 nhóm + 64 thẻ thưởng**. Ticket chuyển **`review`**: phần còn lại là 4 tiêu chí cần máy thật của Duy (VoiceOver, Giảm chuyển động, iPad, bản Release), nghe clip, commit, và `[CẦN KIỂM]` chờ chuyên môn.

Lô 4 đạt đủ điều kiện ở dòng "Các lô 1–4":
- 48/48 nhóm có `fact` ngay sau `sentence.vi` và một dòng `[CẦN KIỂM]` có nguồn đã mở. Tester tự xác nhận câu trích nguyên văn ở 48/48 ô. Link trong bài và `SK-070-lo4-nguon.md` trùng khít 112/112. Câu Bay mới có nguồn mở sau lượt sửa (Quyết định 53);
- `validate` 0 lỗi (tester, trước lượt sửa). Sau lượt sửa, `build` exit 0 và chạy cùng luật;
- bảng hệ quả có đủ; tester đọc cả 18 câu Khởi động trỏ vào #9, #10, mọi câu còn căn cứ;
- tester 0 lỗi chặn; năm "Nên sửa" xử lý như bảng 1;
- `check-pack` OK sau TTS lại. Giọng đầu 48/48 trang ≤ 8,65 s (số thật từ clip, trước lượt sửa). Trang Bay VI ước 8,55 s, chưa đo clip mới, vẫn xa trần 12 s;
- đã mở #10 bài 1 trên iPhone 16, có ảnh lúc nút còn khoá (`sk070-l4-shots/`).

### 1. "Nên sửa" của tester lô 4

PM mở bài đối chiếu ngày 27/11.

| Mục | Kết | Bằng chứng |
| --- | --- | --- |
| NS1 · `#9/5 explore_bay` trái ảnh, nguồn tả vịnh khác | đã sửa | `nui-song-va-bien/05:213–214` "Over many years, waves can make bays." · "Qua rất nhiều năm, sóng biển có thể tạo nên vịnh." (7 từ, chữ in 15, không chỉ trỏ). Dòng `[CẦN KIỂM]` `:215` có bốn link đã mở. Dòng `>` ảnh `:228` sửa tên ảnh. Gói không còn câu cũ |
| NS2 · `alt` `lon-len/04 explore_like` trong gói còn chữ cũ | đã sửa | Phiên chính chạy `import` + TTS `lon-len` rồi build. Gói có "Trâu mẹ và nghé" |
| NS3 · chuỗi trích NASA không có trên trang | đã sửa | `nui-song-va-bien/02:188` dùng đúng chữ trang ("protruding above the cloud layer"). Không đổi câu bé nghe |
| NS4 · bảng soát gần trùng sót hai cặp | đã sửa | `bau-troi-ngay-va-dem/05:166` "Stars can look red or blue." (6 từ, nguồn mở lại). Cave giữ, có lý do (Quyết định 54). Bảng mục 4 có thêm hai dòng |
| NS5 · "Ong" có thể đọc thành "ông" | chờ Duy nghe | `bau-troi-ngay-va-dem/02:120` vẫn "Ong bay đi tìm hoa vào ban ngày." Nếu clip `02` đọc sai, PM chốt câu thay "Những chú ong bay đi tìm hoa vào ban ngày." (content-editor sửa, sinh 1 clip). Không chặn |

### 2. Ghi chú của tester lô 4

| Ghi chú | Kết |
| --- | --- |
| 1 · "hai câu có số" | Content-editor sửa thành "một câu" |
| 2 · "bốn câu grown-up" | Đã ghi rõ "bốn câu **lời dặn**" ở ticket và hai `_topic.md` |
| 3 · 12 trang chặn máy | Chuyển người duyệt chuyên môn (mục 3) |
| 4 · 18 → 16 | PM sửa Quyết định 52 (dòng tóm tắt và bản đầy đủ) và SK-074. Hai chủ đề Discoverer trong ghi chú SK-058: `thoi-tiet-va-thien-tai` dọn ở lô D2 (đợt 8); `an-uong-lanh-manh` đã lưu kho (SK-062) nên ngoài SK-074 |
| 5 · #9/3 Villages nói cảnh đêm; #9/1 "a cup" | Giữ. Vật nói tới có trong ảnh, dòng `>` đã ghi (Quyết định 40) |
| 6 · Far away gần `sun_card` | Để mở, giữ câu (Quyết định 55) |
| 7 · khuôn "longer than a bed" lặp | Giữ: không sai, khác bài, khác danh từ |
| 8 · "little" trước q6 Twinkle | Đã gỡ cùng NS4 |
| 9 · VI hẹp hoặc rộng hơn EN | Giữ (Quyết định 41) |
| 10 · ước thời lượng cao hơn thật | Giữ hệ số (Quyết định 41) |
| 11 · từ ngoài Starters/Movers | Đợt 12 của SK-074 (Quyết định 30, 41, 45) |
| 12 · 216 hay 152 cảnh báo | Chênh 64 `explorer_play_legacy` (mã mới của SK-071). Con số chuẩn từ 27/11 lượt 2: `validate content` 0 lỗi, **290 cảnh báo** (151 `md_needs_check`, 64 `explorer_play_legacy`, 54 `key_point_picture`, 20 `alt_words_en`, 1 `age_words_en`). Không dòng nào là mã `fact_*` |

### 3. Chưa kiểm (mang sang)

**Agent làm, không chặn:**
- Tester rà lại hai câu đổi sau tester: Bay (EN, VI) và Twinkle (EN). Việc gồm mở ảnh Bay, đo clip mới bằng `afinfo`, đọc log Whisper. Làm ở đầu vòng tester đợt 3 (SK-075), như các lô trước.
- Phiên chính cắt thêm ba clip mới (Bay EN, VI; Twinkle EN) vào thư mục nghe lô 4, vì thư mục được cắt trước lượt sửa.
- Designer xem chữ "hills" trong `alt` ô Bay ("Sea held by curving hills") khi rà ảnh #9 ở SK-077 phần C (đợt 10).
- Clip EN lô 4 chưa ai nghe ("stalactites", "seabirds", "catfish", "zebras", "lizards", "Fansipan"); LUFS chưa đo, như lô 0–3.

**Cần máy thật của Duy:** VoiceOver, Giảm chuyển động, iPad với một bài lô 4; bản Release lô 0–4 (đã build OK, chưa cài).

**Chờ chuyên môn:** 48 dòng `[CẦN KIỂM]` lô 4. Mười hai trang chặn máy phải mở bằng trình duyệt (danh sách ở "Tester lô 4", Ghi chú 3). Sáu ô chỉ có một link mở được bằng máy: `#9/4 Mekong`, `#9/6 Cave`, `#10/2 Bedtime`, `#10/5 Twinkle`, `#10/5 City`, `#10/6 Night sky`.

### 4. Tài liệu PM đã sửa (27/11)

- Ticket này: trạng thái `review`, tiêu chí "Các lô 1–4", Quyết định 52 (16 chỗ), Quyết định 53–55, câu hỏi còn mở 11.
- [SK-074](SK-074-update-old-lessons-to-template.md): đợt 1 xong, đoạn "Gộp vào đợt có sẵn" (16 chỗ).
- `docs/backlog/README.md`, `docs/tasks.md` (mục 2, mục 5).

### 5. Câu cho Duy (không chặn)

1. **Nghe 50 clip VI lô 4** ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l4-nghe-vi/` (có `README.txt`).
   - `02` "**Ong** bay đi tìm hoa…": máy nghe "ông". Nếu anh nghe sai, PM đề xuất "Những chú ong bay đi tìm hoa vào ban ngày."
   - `01` "Phan Xi Păng", `03` "các vì sao" (máy nghe "các vị sao"), `04` "Diều" (máy nghe "dìu"). Hai lỗi sau lặp ở nhiều câu ngoài `fact` của #10; nếu sai thì sửa chung cả chủ đề.
   - Rồi `05`–`50`. Ba clip mới (Bay, Twinkle) phiên chính sẽ cắt thêm.
2. **Commit lô 3 và lô 4.** Lô 4 gồm: `content/explorer/nui-song-va-bien/`, `bau-troi-ngay-va-dem/` (12 bài, hai `_topic.md`); `lon-len/04` và ảnh `explore_like` mới ở `content/images/explorer/lon-len/`; dòng `>` `cay-quanh-em/03`; `docs/backlog/SK-070-lo4-nguon.md`; ticket này, `docs/backlog/README.md`, `docs/tasks.md`. Anh xem `git status` vì cùng nhánh còn thay đổi của SK-073, SK-074 đợt 2.
3. **#10 bài 3, bài 6** vẫn chờ anh trả lời SK-061. Nếu anh đổi bài thì content-editor soạn lại `fact` của bài đó.

## Tester rà lại lô 4 (27/11, đợt 3)

Việc theo SK-074 đợt 3 › tester, mục 2: rà hai câu `fact` đổi **sau** vòng tester lô 4 (#9/5 Bay EN + VI, #10/5 Twinkle EN). Chạy 27/11 khoảng 19:55–20:10, trên gói `content/.build/pack` build lúc 16:28 cùng ngày. **0 lỗi chặn, 0 lỗi; 1 góp ý** (`alt` ô Bay).

### 1. Câu trong gói

| Chỗ | Trong gói | Số từ EN | Trang (câu chính + `fact`, trần 15) |
| --- | --- | --- | --- |
| #9/5 `explore_bay` `fact` | "Over many years, waves can make bays." · "Qua rất nhiều năm, sóng biển có thể tạo nên vịnh." | 7 (≤ 8 ✓) | 8 + 7 = 15 ✓ |
| #10/5 `explore_twinkle` `fact` | "Stars can look red or blue." · "Có ngôi sao trông hơi đỏ hay hơi xanh." (VI giữ) | 6 (≤ 8 ✓) | 6 + 6 = 12 ✓ |

Khớp bảng mục 3. Hai chuỗi cũ **không còn** trong gói (`grep` "round, like a bowl" và "a little red or blue" trên cả `content/.build/pack`: 0 file).

### 2. Ảnh ô Bay (mở ảnh thật trong gói)

Asset `content/.build/pack/assets/36c81b87aa8c…f2f7a.jpg`, 1024×769, 127 KB (ngưỡng Explorer: không nhỏ).

Thấy trong ảnh: nhìn từ trên cao; biển xanh thẫm chiếm nửa trái; **một mỏm đá dài, dốc, đỉnh phủ cỏ nhô ra biển**; bên phải là **vách đá vôi trắng**; giữa hai bên là **bờ cát cong ôm lấy một vùng nước nông màu ngọc**; vài chục người rất nhỏ trên bãi (không nhận ra mặt ai), một xuồng đỏ nhỏ. **Không có vịnh tròn như cái bát.** Xác nhận nhận dạng của tester lô 4 (bãi cạnh Durdle Door, không phải Lulworth Cove).

- **Câu mới không trái ảnh (đạt).** Ảnh đúng kiểu bờ đá cứng còn lại thành mũi đất, đá mềm bị khoét thành vịnh — chính điều câu nói. Câu không chỉ trỏ ("this bay"), không gọi tên nơi, nên ảnh đổi sau cũng không phải viết lại. Lý do bỏ câu cũ (Nên sửa 1) được ảnh xác nhận lần nữa.
- Câu vẫn **không lộ đáp án q3** ("Which one is a bay?"): `fact` nói vịnh hình thành thế nào, không nói nhìn thế nào.
- **Góp ý 1 (nhẹ, giao designer ở SK-077 phần C đợt 10, nối tiếp việc đã ghi về chữ "hills"):** `alt` "Sea held by curving hills" · "**Biển nằm trong vòng đồi**" tả không đúng vật trong ảnh. Phần nhô ra là **mỏm đá dốc** (cỏ chỉ ở đỉnh) và **vách đá trắng**, không phải đồi; biển cũng không bị bao quanh, nó mở rộng ra phía trái. Bé dùng VoiceOver nghe `alt` này sẽ hình dung sai. Đề nghị đổi cả hai thứ tiếng, ví dụ "Sea curving in beside a rocky headland" · "Biển lượn vào cạnh mỏm đá".

### 3. Clip mới (`afinfo` trên clip trong gói)

| Clip | Thời lượng | Ghi chú |
| --- | --- | --- |
| #9/5 Bay `fact` EN | **3,02 s** | sinh mới trong lượt 16:25 |
| #9/5 Bay `fact` VI | **4,06 s** | 11 âm tiết → **0,369 s mỗi âm tiết**, trong khoảng 0,20–0,45: clip không cụt |
| #10/5 Twinkle `fact` EN | **2,23 s** | sinh mới; VI giữ clip cũ (3,05 s), đúng quyết định |

Giọng đầu cả trang (tên ô + câu chính + `fact`), đo bằng clip:

| Trang | EN | VI | Ước ở mục 7 |
| --- | --- | --- | --- |
| #9/5 Bay | 1,30 + 2,45 + 3,02 = **6,78 s** | 0,83 + 2,75 + 4,06 = **7,64 s** | 8,55 s (ước cao hơn thật 0,91 s) |
| #10/5 Twinkle | 1,40 + 2,67 + 2,23 = **6,30 s** | 1,17 + 2,74 + 3,05 = **6,96 s** | 7,5 s (cao hơn thật 0,54 s) |

Cả bốn đều xa trần 12 s và dưới mốc "48/48 trang ≤ 8,65 s" của lô 4, nên kết luận thời lượng của lô 4 **không đổi**. Lệch ước/thật cùng chiều và cùng cỡ với Góp ý 10 của lô 3 (phần cộng 0,4 s mỗi đoạn hơi rộng).

### 4. Log Whisper

Log lượt TTS sau lượt sửa: `…/scratchpad/pipeline/tts-l4b.log` (`nui-song-va-bien` 16:25:14–16:26:59, `bau-troi-ngay-va-dem` 16:26:59–16:28:25).

- `nui-song-va-bien`: **sinh mới đúng 1 clip EN** ("Over many years, waves can make bays.", 3,0 s) và **1 clip VI** (4,1 s); dòng "Tự kiểm 1 clip VI (Whisper large-v3-turbo, 2 lượt nghe)… 1 clip × 2 lượt ASR, 2 cửa sổ". **Clip Bay VI mới không bị đánh dấu.** 18 dòng ⚑ của chủ đề đều là clip cũ dùng lại (Phan Xi Păng, Sa Pa, Mê Kông, Sơn Đoòng, diều, sóng…), không dòng nào là câu `fact` mới.
- `bau-troi-ngay-va-dem`: sinh mới **1 clip EN** Twinkle (2,2 s), **không clip VI mới** — đúng "VI giữ". 52 dòng ⚑ là clip cũ.
- **Góp ý 2 (cho lúc Duy nghe):** cũng trong log chủ đề #9, Whisper nghe **"sóng" thành "sống"** ở bốn clip khác (`"sóng"`, `"Sóng lớn vỗ vào đá."`, `"Sóng vỗ vào bãi biển."`, `"sóng luồn giữa các tảng đá"`). Câu Bay VI mới mở bằng cụm **"sóng biển"**; máy không đánh dấu (có ngữ cảnh), nhưng vì cả chủ đề có tiền lệ, clip này **nên nằm trong thư mục nghe** của Duy cùng hai clip kia — khớp với việc phiên chính đã nhận (mục 5 câu 1: "Ba clip mới (Bay, Twinkle) phiên chính sẽ cắt thêm").

### 5. Kết

Hai câu đổi sau tester lô 4 **đạt**: đúng gói, đúng số từ, không trái ảnh, clip mới đủ dài và qua tự kiểm. Còn lại: góp ý 1 (`alt` ô Bay, designer, đợt 10) và góp ý 2 (cắt clip Bay VI vào thư mục nghe, phiên chính).
