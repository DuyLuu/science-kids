# SK-070 · Màn Học: nghe hết mới sang trang; thêm câu "Bé có biết?" cho Explorer

Trạng thái: in_progress · **lô 0 done 25/11 (chờ Duy commit / Duy xem)**; lô 1–4 chưa làm, xem "Nghiệm thu PM lô 0" cuối ticket · Ngày: 2026-11-25 · Phụ trách: ios-dev (chặn nút →, hiện và đọc `fact`), dev (schema, `content-cli`), designer (mẫu màn), content-editor (viết `fact`); phiên chính đóng gói, chạy thử · Tester: tester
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
- `fact` cho Discoverer và Scientist (câu hỏi mở 1). Đổi cách đọc `examples` của Discoverer.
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
- [ ] Đang đọc thì đưa app xuống nền rồi mở lại: nút → bấm được. *(code và unit `stoppedFromOutsideOpens` đúng; chưa thử trên máy, chuyển lượt chạy thử lô 1)*
- [x] Discoverer (ví dụ #10 bài 6): trang nhóm bị chặn theo cùng luật. Trang "Từ mới" không chặn. Nút sang Chơi ở trang "Từ mới" theo luật cũ. *(UI test Discoverer `testLearnWaitsForTheVoice`; unit `wordsPageIsNotHeld`)*
- [x] Bài không có `word_list` (fixture): nút sang Chơi ở trang nhóm cuối bị chặn tới khi nghe xong. *(unit `lastGroupPageWithoutWordsIsHeld`)*
- [ ] Giảm chuyển động bật: chạm nút đang khoá không lắc, không có chuyển động. *(code `HeldShake(reduced:)` đúng; chưa thử trên máy, chuyển lượt chạy thử lô 1)*
- [x] Unit test máy trạng thái chặn phủ mọi trường hợp ở A2, A3, A4, A7, xanh.
- [x] UI test có `-SKLearnGateOff YES` ở mọi test chạy qua Học không kiểm chặn. Một UI test mới chạy không có cờ, kiểm khoá rồi mở. Cả hai xanh trên iPhone 16, chạy một lần có hẹn giờ.

**Pipeline (dev)**
- [x] `fact` trong schema (JSON Schema + zod), có fixture valid và invalid. Test content-schema và content-cli xanh, ghi số test.
- [x] `validate` trên bài có `fact` EN 9 từ báo lỗi đúng dòng. Thiếu `fact.vi` báo lỗi. `fact` trùng `sentence` báo lỗi. Trùng `fact` thẻ thưởng chỉ cảnh báo.
- [x] `tts` sinh clip EN và VI cho mọi `fact` của lô 0. `build` có `groups[].fact` kèm `audio`. `check-pack` OK. *(gói `508bbcebd470`; lượt `final070c` cho câu vượn mới phải báo `check-pack` OK)*
- [x] Gói cũ (không `fact`) và bài không `fact` vẫn `validate`, `build`, chạy trên app mới như trước (unit test decode fixture không có `fact`).

**App đọc `fact` (ios-dev)**
- [ ] Trang *Hải mã* (*Bắc Cực* trang 4) hiện câu "Bé có biết?" đúng mẫu designer, vừa màn iPhone 16 ở chế độ "Cả hai" và "Tiếng Việt" mà ảnh không dưới `pagePictureMin`. iPad đúng bố cục. *(iPhone 16 Cả hai với gói thật đạt; Tiếng Việt và xxxLarge mới thấy với fixture; iPad chưa chạy)*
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
- [ ] Chạy thử một lần trên iPhone 16: *Bắc Cực* từ Học tới Chơi ở chế độ "Cả hai", rồi đổi sang "Tiếng Việt" trong Cài đặt và mở lại trang 4. Kiểm từng tiêu chí chặn ở trên. Nghe `fact` trang *Hải mã*. Mở một bài Discoverer kiểm chặn. Ảnh chụp ghi vào ticket. *(phần Cả hai, chặn, mẩu `fact` đạt; thiếu Tiếng Việt, Discoverer, ảnh chụp: chuyển lượt chạy thử lô 1. Nghe tiếng: Duy)*
- [ ] Bản Release lô 0 đã cài lên iPhone của Duy. *(chờ `final070c` và máy của Duy)*

**Các lô 1–4**
- [ ] Mỗi lô: mọi nhóm có `fact` và `[CẦN KIỂM]`; `validate` 0 lỗi; bảng hệ quả; tester 0 lỗi chặn; gói `check-pack` OK; mở một bài của lô trên iPhone 16. Ghi từng lô vào ticket.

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
14. Discoverer chưa thêm `fact`. Để ticket sau nếu Duy muốn.

*Thêm khi nghiệm thu lô 0 (PM 25/11, chế độ auto; chi tiết ở "Nghiệm thu PM lô 0"):*

15. **Mẩu "Bé có biết?" theo P2** (mẩu giấy dưới tranh), theo khuyến nghị designer. ios-dev đã làm theo P2. Publish canvas chờ Duy chốt.
16. **Bạn đồng hành chưa lên header** trong SK-070. ios-dev đã vừa màn mà không cần đổi (hàng lời Cả hai 112). Đổi bố cục mọi trang Học Explorer là quyết định của Duy; nếu Duy muốn thì mở ticket riêng.
17. **Thẻ hươu cao cổ đổi `fact`** sang "Its long tongue grabs leaves like a hand." (nguồn Giraffe Conservation Foundation, tester vòng 2 xác nhận khớp). Giữ `fact` ô Giraffe "taller than an elephant" vì q4 cần.
18. **Ngoại lệ luật 4** (`fact` được mang ý chính khi ý đó trước chỉ ở `examples`) cho bài 7 ô Sahara, Fennec fox: chấp nhận như content-editor ghi trong TEMPLATE.
19. **"Nên sửa" còn lại của tester vòng 2 (mục 2–6): làm ở lượt sửa đầu lô 1, không đóng gói lại lô 0 vì chúng.** Lý do: không mục nào sai khoa học, chặn bé hay đổi chữ ở màn Học lô 0. Hai mục đổi chữ đọc (mục 2, 3) sinh clip khi phiên chính đóng gói lô 1 (gói #4 đóng lại cùng lượt). Cách làm từng mục ở "Nghiệm thu PM lô 0".
20. **Lô 1 làm #2 trước, #1 sau**, vì SK-071 bước 1 sửa khay Chơi của 8 bài #1. Hai phiên không sửa cùng file một lúc. Bảng hệ quả lô 1 không dựa vào món bẫy của khay Chơi (SK-071 bỏ bẫy ở mọi bài Explorer).

**Câu hỏi còn mở cho Duy** (không chặn; PM đã chốt tạm như trên)
1. Discoverer có thêm "Bé có biết?" không? PM đề xuất: chưa, xem phản hồi lô 0 Explorer trước.
2. Có cần công tắc trong Góc phụ huynh để tắt chặn (ví dụ khi bé học lại bài cũ) không? PM đề xuất: chưa. Chặn chỉ áp trong một lượt chơi bài, đã có mốc an toàn.
3. Bỏ đọc `examples` ở trang có `fact` (Quyết định 11): Duy muốn nghe lại cả ví dụ thì nói. Khi đó trang dài khoảng 15 s.
4. Chốt thiết kế khung "Bé có biết?" và nút khoá trên canvas. PM chọn tạm theo designer (P2, Quyết định 15); publish canvas khi Duy chốt.
5. Clip VI của `fact` vào danh sách "Nghe clip VI" (`docs/tasks.md` mục 5). `[CẦN KIỂM]` của `fact` chờ người chuyên môn như các dòng khác.
6. *(25/11, nghiệm thu lô 0)* Xem lô 0 trên iPhone của Duy (bản Release). Bạn đồng hành lên header (designer đề xuất). Nghe 15 clip VI. Commit. Chi tiết và đề xuất của PM ở "Nghiệm thu PM lô 0" mục 5.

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
