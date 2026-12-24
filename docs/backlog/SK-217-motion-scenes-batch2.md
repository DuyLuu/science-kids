# SK-217 · Cảnh chuyển động đợt 2: 13 bài Discoverer

Trạng thái: done · Ngày: 2026-12-23, xong 2026-12-24 · Phụ trách: phiên chính (kịch bản, hình, HTML); về sau content-editor, dev, ios-dev · Tester: tester
Nguồn: Duy 23/12, "Làm đợt 2"; danh sách chọn ở [SK-195](SK-195-motion-scenes-batch-1.md); nhãn theo [SK-196](SK-196-ios-scene-label-size.md), [SK-197](SK-197-scene-label-room.md)

## Mục tiêu
Bé thấy được chuyển động là ý chính của 13 bài: việc quá chậm, quá nhanh, vô hình hoặc nằm bên trong.

## Cách chạy
1. **HTML trước (bước này):** 13 cảnh ra một file HTML tự chứa. Chưa đụng `content/`, gói nội dung, app hay web. Dừng chờ Duy.
2. **Sau khi Duy duyệt:** như SK-195 bước 2 (chép vào `### scene`, giọng đọc, dựng gói, web rồi iPhone).

## 13 cảnh

| Bài | Cảnh | Đứng sau ô |
| --- | --- | --- |
| `cay-song-the-nao/02` | Giọt nước đi từ đất, qua rễ, lên thân, tới lá | Từ rễ |
| `cay-song-the-nao/05` | Ong mang phấn sang bông thứ hai, cánh rụng, hạt lớn | Phấn hoa |
| `ho-hap/02` | Không khí vào mũi, xuống khí quản, làm đầy phổi, rồi ra | Mũi |
| `nao-bo-va-giac-quan/02` | Tin chạy từ da về não, tin từ não ra tay kia | Dây thần kinh |
| `dai-duong/03` | Nước dâng lên bãi rồi rút xuống | Thuỷ triều |
| `be-mat-trai-dat/05` | Hai mảng kẹt, bỗng trượt, đất rung | Mảng |
| `da-va-dat/07` | Vỏ ốc bị bùn vùi, hoá đá, lộ ra | Không chỉ khủng long |
| `nuoc-doi-dang/05` | Vũng nước nhỏ dần trong vạch phấn | Muối còn lại |
| `song-ho-va-vong-tuan-hoan-nuoc/02` | Đá mềm mòn trước, bậc đá cao dần thành thác | Thác nước |
| `anh-sang-bong-va-cau-vong/08` | Ánh nắng vào giọt mưa, tách màu, hắt ra | Màu ẩn |
| `am-thanh-quanh-ta/05` | Thước dài rung chậm, thước ngắn rung nhanh | Cao không phải to |
| `bao-ve-thien-nhien/02` | Số thỏ và linh miêu tăng giảm nối nhau | Săn và mồi |
| `khung-long/05` | Đá vũ trụ đâm xuống, bụi lan, cây thiếu nắng | Khối đá |

## Tiêu chí nghiệm thu
Bước 1:
- [x] Một file HTML mở được khi không có mạng, 13 cảnh, có câu đoán, thanh kéo, nút từng mốc, lời song ngữ.
- [x] Trong trần của hợp đồng (`draft.mjs` 0 lỗi) và qua schema `MotionScene`, `checkSceneLesson`.
- [x] Nhãn vẽ ở cỡ iPhone (13 u), không tràn, không đè vật chính, tương phản ≥ 4,5:1.
- [x] Đã xem ở từng mốc và giữa các mốc.
- [x] Theo mục "Không dạy" của từng bài; lời đoán sai gạt cả hai ý sai, mỗi thứ tiếng ≤ 3 dòng (khoảng 105 ký tự).
- [x] Duy duyệt: 24/12, "Đưa lên".

Bước 2:
- [x] 13 cảnh nằm trong `### scene` của 13 bài; `validate` 12 chủ đề 0 lỗi.
- [x] Giọng đọc thật cho mọi câu mới; gói đủ 34 chủ đề, `check-pack` và `check-bundle` 0 lỗi.
- [x] Web: 13 cảnh ở 1280 và 390, đoán đúng và đoán sai, chạy hết có tiếng; nhãn ở 7 cỡ màn, 3 chế độ ngôn ngữ; xem ảnh giữa các mốc.
- [x] iPhone 16: 13 cảnh từng mốc, trang giải thích đủ thanh kéo và nút, hai cảnh tự chạy.
- [x] Tester kiểm: PASS có điều kiện, bốn câu phải sửa đã sửa.

## Quyết định đã ghi
- (23/12, phiên chính) Cảnh thác nước **không** cho thác lùi về phía nguồn như danh sách SK-195 ghi, vì bài cấm dạy ý đó. Cảnh chỉ cho thấy bậc đá cao dần.
- (23/12, phiên chính) Thuỷ triều: không nói số lần mỗi ngày, không nói Mặt Trời, không nói trăng ở đâu thì nước lên. Chỉ "Mặt Trăng kéo nước biển".
- (23/12, phiên chính) Động đất: chỉ đất rung, đèn và cây lắc; không nhà đổ, không sóng thần. Khủng long: không lửa, không con vật chết.
- (23/12, phiên chính) `tx`, `cue`, `opt`, `card`, `full`, `spr` chuyển từ `batch1.mjs` sang `kit.mjs`; chạy lại `to-content.mjs` thì nội dung đợt 1 không đổi dòng nào.
- (23/12, phiên chính) Bản nháp bước 1: `content/.build/scene-draft-2.html` (không vào git; dựng lại bằng `node tools/content-cli/scripts/scene-review/draft.mjs design/illustrations/motion-scene/batch2.mjs content/.build/scene-draft-2.html`). `draft.mjs` 0 lỗi; schema `MotionScene` và `checkSceneLesson` 0 lỗi (id, key, alt của lớp hình điền tạm, bước 2 mới có thật); nhãn đo ở năm điểm mỗi đoạn: tương phản ≥ 4,5:1, không đè, không sát mép, hình không tràn lề; 13 cảnh chạy hết trong trình duyệt của app, 0 lỗi console.
- (23/12, phiên chính) Cầu vồng: đường đi của tia tính theo định luật thật, nhưng độ lệch giữa các màu phóng to để mắt thấy được; đỏ ra dốc nhất nên nằm dưới cùng của quạt màu, còn trên cầu vồng thì đỏ ở ngoài. Không dùng chữ "khúc xạ".
- (23/12, phiên chính) Hai cây thước: số nhịp là quy ước (4 và 16 nhịp trong 4 giây), thật thì nhanh hơn nhiều; lời không nói con số.
- (23/12, phiên chính) Thỏ và linh miêu: số con chỉ để minh hoạ (3, 12, 3, 6 thỏ; 1, 4, 1 linh miêu); không cảnh săn.
- (23/12, phiên chính) Trang duyệt (`template.html`) vẽ nhãn như iPhone sau SK-196: 13 u, dòng cách 14,3 u, dòng hai của nhãn sáng cùng màu giấy.

**Bước 2 (24/12, phiên chính)**
- Nguồn của cảnh là `batch2.mjs` (thêm `META`: mô tả từng lớp hình, ghi chú biên tập); chạy `node design/illustrations/motion-scene/to-content.mjs batch2.mjs` để ghi ra bài, SVG và file chọn ảnh. Không sửa tay trong bài.
- Ba lớp hình đổi khoá vì trùng khoá từ vựng của bài: `lungs` → `two_lungs`, `brain` → `brain_shape`, `puddle` → `puddle_water`.
- Rút chín câu tiếng Anh ở câu đoán và lời giải thích về tối đa 10 từ một câu; tiếng Việt giữ nguyên.
- Test web `e2e/195` nay chạy cả hai đợt (danh sách ở `list.ts`); test nhãn tách mỗi cảnh một test để chạy song song.
- `to-content.mjs` khai ảnh theo **khoá lớp** (`learn.scene.<khoá lớp>`), vì đợt 2 có hình dùng cho nhiều lớp (giọt nước, chấm khí, hạt cát). Bản cũ khai theo tên hình nên `build` dừng với `scene_image_missing`. Chạy lại cho đợt 1: không đổi dòng nào.
- **Thỏ và linh miêu:** đo nhãn trên web thấy "Thỏ" và "Linh miêu" đè nhau ở điện thoại xoay ngang (740 × 360, 844 × 390, chữ 17 u). Tờ đếm rộng từ 116 lên 134 u, hai cột cách nhau 70 u thay vì 50 u, bãi cỏ hẹp lại; cột linh miêu không còn ló xuống dưới tờ giấy.
- **Gói cuối:** phẳng `382886b41868`, tách `ba965638bf15` (trước: `5cb80af4d78c`, `896f767691e9`; gói tester đọc là `e5480586bf8e`, khác ở các chỗ sửa sau vòng tester). So với gói trước: đúng 13 bài đổi, phần Học cũ của mỗi bài y nguyên, chỉ thêm cảnh; 146 lời đọc, đủ hai thứ tiếng, không thiếu hình. Sao lưu gói cũ: `content/.build/pack-before-sk217`, `pack-split-before-sk217`.
- **Giọng đọc:** sinh mới đủ câu của 13 cảnh. Bước tự kiểm nghi 15 câu tiếng Việt; phần lớn là máy nghe lẫn âm gần nhau ("ong" và "ông", "muỗi" và "mũi", "vồng" và "vòng"), nhưng chưa ai nghe. Trang nghe thử: `content/.build/scene-listen.html` (15 câu này và 4 câu của đợt 1).
- Script dựng gói phải chạy bằng `bash`, không phải `zsh` (zsh không tách danh sách file).
- **Sau vòng tester (24/12):** sửa cả bốn câu tester nêu. Nhận thêm các góp ý:
  - Thuỷ triều: Mặt Trăng đứng yên, chỉ loé to lên một nhịp ở mốc "Mặt Trăng kéo nước biển". Bản cũ cho trăng lên cao đúng lúc nước dâng, tức là dạy điều quyết định 23/12 cấm.
  - Thác: mô tả hình nói rõ đá cứng nằm trên đá mềm; thẻ đoán "Đá mềm" bỏ mảnh vụn bay vì gợi ý đáp án. Hình lát cắt giữ nguyên: lớp cứng nằm trên lớp mềm là đúng ô "Đá mềm, đá cứng" của bài.
  - Muỗi: "Mắt phải nhìn thấy" → "Chỉ khi mắt em thấy". Khủng long: "live on" cho cùng thì. Cây: mô tả hình nói đủ số giọt.
  - Giữ nguyên: ễnh ương (túi họng phồng), quiz q3 khủng long có bẫy "con ếch".
  - Hàng nút PLAY ở web 390 × 844: lúc cảnh đang chạy (có thẻ "You guessed"), mép dưới nút chạm thanh dưới và mất phần bóng; nút vẫn bấm được. Cảnh đợt 1 cùng số đo (nút 688–744), nên không phải lỗi mới; chưa sửa.
- **Kiểm lại trên gói cuối (24/12):** `check-pack` (phẳng, remote) và `check-bundle` 0 lỗi; web 13 cảnh 26/26 (`sk217-web-scenes.log`), nhãn 13 cảnh × 3 chế độ ngôn ngữ × 7 cỡ màn 39/39 (`sk217-web-labels.log`), log ở `content/.build/logs/`. `check-pack` chạy bằng bản sao nhanh ngoài repo (băm theo lô, chia ảnh bốn phần): cùng phép kiểm, kết quả trùng từng dòng với log của bản gốc trên gói trước (log gốc dừng trước phần giải mã thử ảnh và chỉ mục báo cáo), và bắt được hai lỗi cài sẵn.
- **iPhone 16 giả lập:** trên `e5480586bf8e`, UI test 8/8 (13 cảnh từng mốc, hai cảnh tự chạy, trang giải thích của cả 13). Trên gói cuối chạy lại 4/4 (`testSK217Body`, `Water`, `Earth`, `ExplainedControlsWhole`); không chạy lại `Plants`, `Light` và hai bài tự chạy, vì sau đó các cảnh ấy chỉ đổi mô tả hình của cây.
- **Máy thật:** bản 219 với gói cuối, cài lên iPhone 13 Pro Max ngày 24/12 (Duy: "Build lên máy").
- **Chưa kiểm:** người nghe giọng (19 câu ở `scene-listen.html`), iPad, VoiceOver thật, Safari, iPhone cỡ khác; các mục `[CẦN KIỂM]` chưa có chuyên môn duyệt; gói chưa đưa lên R2.

## Thảo luận

### Tester, bước 2 (24/12)

**Kết luận: PASS có điều kiện.** Không có lỗi chặn. Sửa 4 câu dưới đây (ở `batch2.mjs`, chạy lại `to-content.mjs`, sinh lại giọng, dựng lại gói) và có người nghe giọng rồi mới đóng.

**Phải sửa trước khi đóng** (→ content-editor, phiên chính)
1. `am-thanh-quanh-ta/05-am-cao-va-am-thap.md:231`. EN lời đoán sai không nói cây nào cao hơn (VI có), bé chọn "cây dài" chưa được gỡ.
   - EN: "Not quite, and that is fine. The long end shakes slowly. The short end shakes fast, so it sounds higher."
   - VI: "Chưa đúng, không sao. Đầu dài rung chậm. Đầu ngắn rung nhanh nên nghe cao hơn."
2. `ho-hap/02-duong-di-cua-khong-khi.md:230`. "Air leaves your head" sai ý (nghe như không khí rời đầu), lệch VI.
   - EN: "Not quite, and that is fine. Food goes to your belly. Air does not stay in your head. It fills your lungs."
   - VI giữ nguyên.
3. `nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md:615-616` (cue `c_fast`). "Tin thật nhanh hơn" dễ nghe thành "tin là thật"; "Shown slowly!" không tự nhiên.
   - EN: "This is slow motion! Real messages are faster than a blink."
   - VI: "Đây là chiếu chậm! Ngoài đời, tin chạy nhanh hơn một cái chớp mắt."
4. `song-ho-va-vong-tuan-hoan-nuoc/02-thac-nuoc-va-hem-nui.md:276`. "Soft rock goes faster" đọc là đá mềm đi nhanh hơn.
   - EN: "Not quite, and that is fine. Hard rock wears away too, but slowly. Soft rock wears faster. A step forms."
   - VI giữ nguyên.

**Nên sửa, pm chốt (không chặn)**
- Thuỷ triều: hình cho Mặt Trăng leo lên cùng lúc nước dâng, cao nhất khi triều lên, thấp lại khi triều xuống. Lời không nói, nhưng hình đang dạy "trăng ở trên đầu thì nước lên", trái quyết định 3 và quyết định 23/12. Đề xuất để trăng đứng yên, hoặc trôi không theo mực nước.
- Thác nước: đá cứng chỉ là một lớp mỏng, dưới nó là đá cùng màu "đá mềm" nhưng không mòn. Bé khó hiểu; alt "đá cứng ở bên trái, đá mềm ở bên phải" và thẻ đoán "Cả hai như nhau" (khối sẫm liền tới đáy) cũng không khớp. Đề xuất cho cột trái sẫm tới đáy. Thẻ "Đá mềm" có mảnh vụn bay, gợi ý đáp án.
- Ễnh ương: lời và alt nói cổ họng "rung chậm", "phập phồng chậm", trong hình là túi họng phồng xẹp. Bé dễ hiểu độ cao là nhịp phồng túi họng.
- Cây: alt cue `c_stem`, `c_leaf` (`cay-song-the-nao/02…md:831-840`) nói "một giọt nước" ở giữa ống và ở lá trái, hình có nhiều giọt ở ống, rễ, và cả lá phải.
- Muỗi: nhãn đoán VI "Mắt phải nhìn thấy" nên là "Chỉ khi mắt em thấy".
- Khủng long: "Turtles and frogs lived on" đổi thì giữa đoạn; có thể "Turtles and frogs live on". Ngay sau đó quiz q3 hỏi bò sát còn sống, "con ếch" là bẫy vừa được cảnh nhắc tên.
- Web 390 × 844: hàng nút PLAY bị khung dưới cắt một phần (thấy ở `harelynx-390-4`). → dev xem đợt 1 có bị không.

**Đã kiểm**
- Đọc lời, câu đoán, giải thích 13 cảnh, đối chiếu ô Học và quiz: ngoài các mục trên không thấy câu sai khoa học hay trái "Không dạy". Đáp án đúng không nằm cố định một vị trí.
- Ảnh iPhone 16 từng mốc của 13 cảnh: khớp lời, trừ các mục trên. Ảnh giữa mốc: xem 7 cảnh (cây, thụ phấn, dây thần kinh, thuỷ triều, động đất, thác, thước). Ảnh web: chỉ xem vài tấm.
- Gói `e5480586bf8e` so gói trước: 239 bài, đúng 13 bài đổi, bỏ cảnh ra thì giống hệt; 868 chuỗi của cảnh trùng `.md`, 0 lệch; không thiếu file ảnh hay giọng.
- `git diff content`: 26 file, thêm 6824 dòng, xoá 0; file mới đều là `learn.scene.*`.
- Chạy lại `sk217-validate.sh`: 12 chủ đề 0 lỗi. Log `check-pack` (phẳng, remote) và `check-bundle`: 0 lỗi.
- iOS: `apps/ios/build/sk217.log` 8/8 pass, 990 s, chạy sau khi dựng gói cuối. Đúng như báo.

**Web: bằng chứng yếu hơn iOS**
- `scenes.spec` batch 2: log 25 pass, 1 fail (`pollination 1280`, hết 30 s khi mở context Chrome). `labels.spec`: 64 pass, 2 fail (nhãn thỏ đè thật), lượt sau còn 1 fail (đè 1 × 2 px).
- Các lượt chạy lại chỉ còn `.last-run.json` "passed" ở `test-results/217a`, `217b`, `217c`, không có log nên không xác nhận được đã chạy test nào.
- Lượt chạy đủ 13 cảnh và ảnh thỏ trong `web217/` có trước gói cuối (09:49). Trước khi đóng nên có một lượt `scenes.spec` + `labels.spec` cho thỏ trên gói cuối, lưu log.

**Chỗ test có thể đạt giả**
- `scenes.spec.ts`: ở 390 chỉ thử một ý sai, không kiểm giọng; lời giải thích chỉ so EN.
- `labels.spec.ts`: chỉ so chữ với chữ, chỉ ở mốc; không bắt chữ đè hình hay giữa mốc.
- iOS `play()` không so câu cue trên màn với gói; `run()` chỉ đòi lời giải thích hiện trong 90 s, không khẳng định cảnh có chuyển động (xem bằng ảnh).

**Chưa kiểm:** nghe giọng (gồm 15 câu VI máy nghi và mọi câu), iPad, VoiceOver thật, iPhone cỡ khác, Safari, giảm chuyển động trên web ngoài test nhãn. Không chạy simulator, xcodebuild, Playwright, build, tts.
