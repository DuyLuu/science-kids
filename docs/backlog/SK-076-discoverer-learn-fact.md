# SK-076 · "Bé có biết?" (`fact`) cho màn Học Discoverer: app, pipeline và 67 bài

Trạng thái: done phần agent (pm 13/12: 108/108 file bài Discoverer có `fact`; viết lại ở SK-125, sửa lệch ý ở SK-168, SK-170; tiêu chí máy thật → Duy) · Ghi cũ: in_progress (**27/11 lượt 3: PM nghiệm thu mục B (B1–B4) và C, xem "Nghiệm thu PM đợt 2" cuối ticket; còn tiêu chí app trên máy, chờ lô D0 ở đợt 5 của SK-074**) · Lịch sử: (27/11 lượt 2: dev xong B4 `fact_numbers` và câu hai mốc nhiệt độ của tester, xem "Dev (27/11 lượt 2)"; 27/11: mục B1–B3 dev xong, xem "Dev (27/11)"; mục C ios-dev xong, chưa chạy simulator; 27/11 lượt 2: PM nhận `fact_numbers` thành B4 kèm hai chỉnh, gộp phần chữ SK-077 phần A vào từng lô, Quyết định 9–10) · Ngày: 2026-11-27 · Phụ trách: designer (mẫu màn), dev (`content-cli`), ios-dev (app), content-editor (`fact`); phiên chính đóng gói, chạy thử · Tester: tester
Nguồn: Duy 27/11 trả lời "có" cho câu "Có thêm 'Bé có biết?' cho Discoverer không?" (`docs/audit-template-2026-11-27.md` câu 5, mục 8). Duy kết luận: "tóm lại lại cập nhật lại những bài cũ theo những ý đã chốt mới, những changes mới." [SK-070](SK-070-learn-listen-gate-and-fact.md) (Quyết định 10–14, 21–45, bài học lô 0–3, luật B2, chặn nghe hết); `syllabus-progression.md` dòng 282 (Discoverer: Starters → Movers); `content/rules.json` (`discoverer.authoring.max_words_en` = 10); kế hoạch [SK-074](SK-074-update-old-lessons-to-template.md) đợt 5, 7–9, 11.

## Mục tiêu

Bé 7–9 ở màn Học Discoverer nghe và đọc thêm một câu "Bé có biết?" ở mỗi trang nhóm. Câu gây tò mò, đúng khoa học, gắn với hình trên trang, như Explorer đã có từ SK-070.

## Hiện trạng (PM đọc code 27/11)

- **App.** `ExplorerLearnStep.discovererGroupPage` (`apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerLearnStep.swift:255`) vẽ tranh rồi câu chính kèm loa. Hàm này **không vẽ `fact`**. Chỉ `groupPage` của Explorer gọi `LearnFactNote` (`:373`). Ở chế độ "Cả hai", Discoverer chỉ in câu EN.
- **Giọng.** `LessonSession.groupSpoken(_:explorer:)` (`LessonSpeech.swift:311`) chỉ đọc `fact` khi `explorer` đúng. Discoverer luôn đọc tên nhóm, câu chính, `examples`. `spokenShown(.learn)` đã tải trước clip `fact` của mọi nhóm (`:135`).
- **Pipeline.** Schema đã có `groups[].fact`, không phân theo tuổi. `content-cli` có `FACT_AGE_GROUPS = {"explorer"}` (`tools/content-cli/src/validate/age-rules.ts:392`). Vì vậy `fact` ở Discoverer chỉ ra cảnh báo `fact_not_explorer`; `fact_words_en` đã đếm theo `max_words_en` của nhóm tuổi, tức Discoverer 10 từ.
- **Chặn nghe hết** (SK-070 mục A) đã chạy cho Discoverer.
- **Nội dung.** 67 bài Discoverer chơi được, **298 nhóm** `explore_groups`. PM đếm `#### group explore_` ngày 27/11, không tính 11 bài lưu kho. Chưa bài nào có `fact`.

## Quyết định đã ghi (PM 27/11, chế độ auto; Duy 17/11, 22/11)

1. **Mọi nhóm `explore_groups` của Discoverer có `fact`.** Scientist chưa có.
2. **Đọc như Explorer** (SK-070 Quyết định 11): nhóm có `fact` đọc tên nhóm, câu chính rồi `fact`, **không đọc `examples`** (vẫn giữ trong dữ liệu). Lý do: trang đã bị chặn tới khi nghe xong, nên đọc cả ba ví dụ lẫn `fact` thì quá dài; `examples` không in ra, chỉ là cụm rời. Hệ quả: mỗi lô có bảng hệ quả B4, như SK-070 mục B4.
3. **Chữ in theo luật câu chính Discoverer:** "Cả hai" in EN, "Tiếng Việt" in VI, "English" in EN. Nhãn "Did you know?" · "Bé có biết?" dùng lại chuỗi `lesson.learn.fact_tag`, không đọc thành tiếng.
4. **Luật câu Discoverer.** Mọi luật B2 của SK-070, Quyết định 21, 22, 26, 29, 30, 33, 38–41 và các bài học lô 0–3 áp nguyên. Khác Explorer ở mấy điểm sau:
   - EN tối đa **10 từ** (`max_words_en` Discoverer; máy kiểm `fact_words_en`). Một câu, thì hiện tại. Từ: Starters/Movers cộng từ của chính bài, tối đa một từ ngoài, bảng bàn giao ghi từ đó.
   - **Số:** tối đa một con số. Số tới một trăm thì dùng được. Số lớn hơn chỉ dùng khi chính bài đã dạy số đó (ví dụ "hàng triệu năm" ở *Khủng long*), còn không thì nói bằng so sánh với vật quen ("dài hơn một chiếc xe buýt"). Đơn vị quen với bé 7–9: mét, ki-lô-gam, phút, giờ, ngày, năm. Không dùng tấn, km/h. Nhiệt độ chỉ hai mốc không độ và một trăm độ C, viết bằng chữ (SK-067).
   - **Nguồn:** hai tổ chức (NOAA, NASA, USGS, NPS, Smithsonian, Natural History Museum, Britannica, National Geographic, đại học…), ít nhất một link mở được bằng máy (`curl`). Dòng `> [CẦN KIỂM]` ghi cả hai link và câu trích. Mỗi lô ghi file nguồn `docs/backlog/SK-076-<lô>-nguon.md`. Chỉ chốt `[CẦN KIỂM]` sau khi agent web đã mở link.
   - **Bám ảnh và tên ô** (Quyết định 40): nói chi tiết về vật trong ảnh ô và đúng ý tên ô. Vật không có trong ảnh: tối đa một ô mỗi bài, kèm dòng `>`.
   - **Không nói mệnh đề sửa câu misconception** (q6, lời Na) của cùng bài (Quyết định 26, 33). `fact` được mang bằng chứng khi câu chính, tên ô và ảnh ô không mang được.
   - **An toàn, không gây sợ.** *Thời tiết và thiên tai*: không số người chết, không cảnh thiệt hại, không giọng doạ; lời dặn đã ở ô "Cùng người lớn" thì `fact` không nhắc lại (Quyết định 29). *Khủng long*: không cảnh săn mồi chi tiết. *Hô hấp*, *Não bộ*: không bệnh làm bé sợ. *Hệ Mặt Trời*: không thảm hoạ thiên thạch.
   - **G1–G5:** ví dụ chung của thế giới; không thêm địa danh Việt Nam mới đứng một mình.
   - Không trùng `sentence`, `examples`, ý chính, `fact` thẻ thưởng hay câu Khởi động. Không thêm khái niệm phải giải thích.
5. **Thời lượng:** giọng đầu mỗi trang (EN ở "Cả hai" và "English", VI ở "Tiếng Việt") ≤ **14 s**. Discoverer được cao hơn mốc 12 s của Explorer vì câu dài hơn (10 từ). Trang ước từ 12 s trở lên thì rút câu trước TTS. Mốc an toàn của chặn vẫn trần 25 s.
6. **Lô** (theo thứ tự danh mục; pilot trước, xong trước mốc nội dung 16/1/2027):

   | Lô | Chủ đề (thư mục) | Bài | Nhóm |
   | --- | --- | --- | --- |
   | D0 · mẫu | #1 `be-mat-trai-dat` (có bài mẫu chuẩn *Đất và nước trên Trái Đất*) | 5 | 19 |
   | D1 | #2 `khung-long`, #3 `ho-hap`, #4 `nao-bo-va-giac-quan` | 13 | 51 |
   | D2 | #5 `thoi-tiet-va-thien-tai`, #6 `da-va-dat` file `01`–`07` (gồm `04-da-sinh-ra-the-nao`, `06-da-bi-bao-mon-theo-thoi-gian`) | 12 | 52 |
   | D3 | #6 `da-va-dat` file `08`–`14` (gồm `09-cac-loai-dat-o-viet-nam`, `10-the-nao-la-dat-tot`) | 7 | 28 |
   | D4 | #7 `he-mat-troi`, #8 `dai-duong` | 16 | 80 |
   | D5 | #9 `nuoc-doi-dang`, #10 `song-ho-va-vong-tuan-hoan-nuoc` | 14 | 68 |

   Tổng 67 bài, 298 nhóm. D0–D3 là 37 bài pilot (150 nhóm). Mỗi lô đi trọn đường: soạn, mở link, `validate`, TTS, build, tester, PM nghiệm thu.
7. **Ảnh ô Học đổi sau khi đã có `fact`** (SK-077): designer báo ô nào đổi, content-editor kiểm lại câu `fact` của ô đó trong lượt SK-077. Không chờ SK-077 xong mới viết `fact`.
8. **Ghép ý chính:** mỗi lô sửa luôn các bài mà cảnh báo `key_point_picture` (SK-069 mục 7) báo, nếu cảnh báo đã có lúc mở lô. Content-editor đang mở bài nên mỗi bài chỉ mở một lần.
9. *(27/11 lượt 2)* **Nhận cảnh báo `fact_numbers` dev thêm**, thành mục B4 của ticket. Máy bắt đúng luật số đã chốt (Quyết định 4 ở đây, SK-070 luật 12 ở Explorer), nên tester bớt việc đếm. Chỉnh hai điểm cho khớp luật đã ghi:
   - **Explorer không có ngoại lệ "bài đã dạy số đó".** TEMPLATE đoạn `fact` luật 2 và SK-070 luật 12 ghi "số không quá mười", không ngoại lệ. Số > 10 ở Explorer luôn báo. Ngoại lệ chỉ áp cho Discoverer (Quyết định 4).
   - **Discoverer báo thêm `km`, `kilometre(s)`, `mile(s)`, `dặm`, `ki-lô-mét`.** Quyết định 4 chỉ cho mét, ki-lô-gam, phút, giờ, ngày, năm; đường dài thì so với vật quen.
   - Giữ: Discoverer tối đa 1 số, số ≤ 100 trừ khi chữ EN khác của bài đã có số đó; không tấn, km/h, mph, `°`; "độ" chỉ đi với "zero" / "one hundred" viết bằng chữ. Mức cảnh báo, không chặn; tester vẫn đọc bằng mắt (máy chỉ đếm gần đúng, không xét `fact.vi`).
10. *(27/11 lượt 2)* **Mỗi lô gộp phần chữ của SK-077 phần A**, để mỗi bài pilot chỉ mở một lần. Theo từng chủ đề:
    - **Trước lô:** designer làm SK-077 phần A cho chủ đề (`images fetch --larger`, `images check`, rà mắt, ảnh mượn lỗi, bảng "câu tả ảnh thật"). Chỉ sửa `content/images/`, không mở file bài.
    - **Trong lô:** content-editor viết `fact`, đồng thời sửa ý chính (`key_point_picture`), `alt` (`alt_words_en`, câu tả ảnh thật), brief cho ảnh cần đổi (`image_reused`, `image_small` không tải bản lớn được). Designer lấy ảnh cho brief mới trong lô, trước TTS và build. `fact` viết theo ảnh **sau khi** đổi.
    - Số máy báo của từng lô ở [SK-074](SK-074-update-old-lessons-to-template.md) "Phân cảnh báo máy vào đợt". Tóm tắt: pilot 34/37 bài có cảnh báo (151 dòng), #7–#10 có 20/30 bài (125 dòng).
11. *(27/11 lượt 3, nghiệm thu đợt 2)* **Mẫu màn hướng A (`d76-a`)**, chốt tạm theo khuyến nghị designer: mẩu `LearnFactNote` riêng dưới tờ câu, bo 10, khe 16. Duy chưa trả lời; publish canvas khi Duy chốt.
12. *(27/11 lượt 3)* **Nhãn "Bé có biết?" · "Did you know?" dùng chung cho Explorer và Discoverer** (giữ Quyết định 3). Tester đợt 2 nhắc nên chốt trước khi D0 đóng; PM đề xuất giữ chung và ghi câu hỏi cho Duy. Đổi chữ chỉ là một khoá `Localizable`, nhưng phải chụp lại ảnh nghiệm thu.
13. *(27/11 lượt 3)* **Hai mốc nhiệt độ viết bằng chữ tính là một số** (dev lượt 2, theo tester đợt 2 mục 1): "Water freezes at zero and boils at one hundred." không bị báo. Nhận.
14. *(27/11 lượt 3)* **Chỗ đọc `fact.vi` duy nhất của máy:** đơn vị đường dài (`km`, `ki-lô-mét`, `dặm`). Nhận; phần đếm số vẫn chỉ trên EN, tester đọc VI bằng mắt.
15. *(27/11 lượt 3)* **Đơn vị viết liền chữ số phải bị bắt như viết rời** (tester dev lượt 2, Nên sửa 1). Thêm mục **B5** cho dev: "300km" báo như "300 km" (cả số lẫn đơn vị), VI "100km/giờ" báo như EN "100km/h"; test cho các ca trong bảng của tester. Làm cùng lượt dev ở đợt 4 của SK-074, xong trước lô D0. Lý do sửa thay vì để tester đọc bằng mắt: tiếng Việt hay viết liền, và lô D0–D5 có 298 câu.

## Phạm vi

### A. Designer (mẫu màn, làm trước)
1. Canvas `design/play-ui/options/lesson-less-text/Discoverer-A2.html`: khung "Học · trang có Bé có biết?" cho iPhone 16 (390×844, lề thật như SK-059) và iPad. Dùng chữ thật dài nhất (designer lấy câu EN 10 từ, VI tương ứng) ở chế độ "Cả hai" và "Tiếng Việt", kèm bản Dynamic Type lớn và trạng thái nút → đang khoá.
2. Đề xuất vị trí: dùng lại mẩu P2 của Explorer (SK-070 Quyết định 15) đặt dưới tờ câu chính, hoặc gộp vào tờ câu chính. Tranh không dưới `PictureBookMetrics.pagePictureMin`. Màu, chữ lấy từ token, không nét viền.
3. Spec số đo và token dưới khung; chụp từng khung bằng `?shot=<id>`. PM chọn theo khuyến nghị designer. Publish canvas chờ Duy chốt.

### B. Dev (`tools/content-cli`)
1. Thêm `discoverer` vào `FACT_AGE_GROUPS`. Cảnh báo kiểu `fact_not_explorer` còn lại cho Scientist; dev chọn giữ tên mã hay đổi (ví dụ `fact_age_group`) và ghi vào ticket.
2. Test: `fact` Discoverer 11 từ EN thì báo `fact_words_en`; `fact` Discoverer 10 từ thì không có cảnh báo; Scientist vẫn bị cảnh báo. `npm test` xanh, ghi số test.
3. `tts`, `build`, `check-pack` không đổi; kiểm bằng fixture Discoverer có `fact`.
4. *(thêm 27/11 lượt 2, Quyết định 9)* Cảnh báo `fact_numbers` (dev đã làm), chỉnh hai điểm: bỏ ngoại lệ "bài đã dạy số đó" ở Explorer; thêm `km`, `kilometre(s)`, `mile(s)`, `dặm`, `ki-lô-mét` vào danh sách đơn vị lạ của Discoverer. Test cho cả hai điểm; `npm test` xanh, ghi số; chạy lại `validate` trên 64 bài Explorer có `fact`, ghi số cảnh báo `fact_numbers`. Làm cùng lượt với SK-069 mục 9.
5. *(thêm 27/11 lượt 3, Quyết định 15)* `fact_numbers` và `factUnits`/`factUnitsVi` bắt đơn vị viết liền chữ số ("300km", "100km/giờ"), như khi viết rời. Test theo bảng "Tester dev lượt 2". Không chặn; xong trước lô D0.

### C. ios-dev (app)
1. `discovererGroupPage` vẽ `fact` theo mẫu designer, chữ in theo Quyết định 3.
2. `groupSpoken`: đổi điều kiện `explorer` thành cờ theo nhóm tuổi đặt ở một chỗ (Explorer bật, Discoverer bật, Scientist tắt), cách làm như cờ chặn của SK-070 mục A1. Nhóm Discoverer có `fact` đọc tên, câu chính, `fact`.
3. Mốc an toàn của chặn tính theo lời mới. Không đổi luật chặn.
4. Unit test: `groupSpoken` của Discoverer có và không có `fact`, cả ba chế độ ngôn ngữ. Chạy thêm vector `key-point-pictures` của SK-069 mục 7 bằng Swift, nếu tester đã viết xong vector.
5. UI test Discoverer cũ (`testLearnWaitsForTheVoice`, `testSK062RunThrough`) vẫn xanh.
6. Gói cũ không có `fact` vẫn chạy như trước. App cũ gặp gói mới thì bỏ qua `fact` ở Discoverer và đọc `examples` như cũ: chấp nhận được.

### D. Content-editor (mỗi lô)
1. Lô D0 làm trước: thêm vào `content/TEMPLATE.md` (đoạn `fact`) phần luật Discoverer theo Quyết định 4–5. Sửa sau SK-075 mục B, không sửa TEMPLATE cùng lúc với SK-075.
2. Viết `fact` cho mọi nhóm của lô. Mỗi câu kèm 2 link, ghi vào file nguồn của lô.
3. Đọc khối `### tray` và **mở ảnh trong gói** (`content/.build/pack/assets/<asset>.jpg`) trước khi viết.
4. Bàn giao ở mục "Content-editor lô Dn" của ticket. Có sáu bảng như SK-070 lô 3: bảng `fact` kèm cột "Từ ngoài"; soát gần trùng; ví dụ bắt buộc và lời dặn an toàn của `_topic.md`; hệ quả B4 (kể cả câu Khởi động có `recall_from.lesson` trỏ vào lô); thời lượng ước; chữ nên nghe. Câu đổi ở lượt nào thì sửa mọi bảng ở lượt đó.
5. Sửa các bài máy báo `key_point_picture` (Quyết định 8), ghi vào bảng hệ quả.

### E. Tester (mỗi lô)
- F1–F2 của SK-070 áp cho Discoverer: mở mọi link, tìm câu trích nguyên văn; soát gần trùng bằng máy rồi bằng mắt; đối chiếu `fact` với quiz, Khởi động, Chơi, lời Na; mở ảnh trong gói; đo giọng đầu bằng `afinfo`; đọc log Whisper; cắt clip VI cần nghe sau lượt TTS cuối.
- Lô D0: rà diff của dev và ios-dev; kiểm trên simulator các tiêu chí app.

### F. Phiên chính
- Mỗi lô: `validate` → `tts` EN, VI → `build --require-lang en,vi` → `check-pack` → nhúng gói vào app; đo thời lượng giọng đầu.
- Chạy test và chạy thử theo luật SK-070 mục G: chỉ iPhone 16, một lần, có hẹn giờ.
- Lô D0: mở *Đất và nước trên Trái Đất* ở "Cả hai" và "Tiếng Việt", chụp trang có `fact` lúc nút còn khoá.

### G. PM
- Sửa `technical-plan.md` B4.1, B4.2 khi app xong (PM đã ghi trước dòng "27/11" ở cả hai chỗ).
- Nghiệm thu từng lô.

## Ngoài phạm vi

- Scientist.
- Ảnh mới cho `fact`; hình cho `examples`.
- Đổi luật chặn nghe hết.
- Đổi chữ khung app theo chế độ học (câu hỏi riêng của Duy, SK-070 "Nghiệm thu PM lô 1" mục 4).
- Bài lưu kho.

## Tiêu chí nghiệm thu

**App và pipeline (lô D0)**
- [x] Canvas có khung mục A kèm spec. PM ghi phương án đã chọn vào ticket. *(hướng A `d76-a`, chốt tạm theo designer, Quyết định 11. PM 27/11)*
- [x] `validate`: `fact` Discoverer 11 từ EN báo `fact_words_en` đúng dòng; 10 từ thì không cảnh báo; Scientist có `fact` vẫn bị cảnh báo. `npm test` xanh, ghi số. *(tester đợt 2 kiểm bằng fixture; `content-cli` 493/493. PM 27/11)*
- [x] *(B4)* `fact_numbers`: Explorer có số 12 thì báo, kể cả khi bài đã có "twelve"; Discoverer có "km" thì báo; Discoverer có số 300 mà bài đã có "300" thì không báo. *(unit test dev lượt 2, 493/493; 64 bài Explorer 0 cảnh báo; tester dev lượt 2 chạy đủ sáu ca và ba ca đối chứng trên bản chép, đạt)*
- [ ] Mở `be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat` trên iPhone 16. Trang nhóm có `fact` hiện mẩu "Bé có biết?" đúng mẫu, vừa màn ở "Cả hai" và "Tiếng Việt", tranh không dưới `pagePictureMin`. Giọng đọc tên, câu chính, `fact`, không đọc `examples`. Nút → mở sau khi nghe xong.
- [x] Bài Discoverer chưa có `fact` (ví dụ `khung-long/01`) vẫn đọc tên, câu chính, `examples` như cũ. *(unit `LearnFactDiscovererTests` ca không có `fact`; UI Discoverer `testLearnWaitsForTheVoice`, `testSK062RunThrough` xanh với gói hiện tại, chưa bài nào có `fact`. PM 27/11)*
- [x] Unit test `groupSpoken` (Discoverer có và không có `fact`, ba chế độ) xanh. UI test Discoverer liên quan xanh. Chạy một lần, có hẹn giờ, chỉ iPhone 16. *(LessonPlayer 196 pass, `SK047FlowUITests` pass, phiên chính 27/11)*
- [ ] iPad: trang có `fact` đúng bố cục mẫu. *(chạy simulator iPad nếu phiên chính được phép; không thì chuyển Duy kiểm máy thật)*

**Mỗi lô D0–D5**
- [ ] Mọi nhóm của lô có `fact.en`/`fact.vi` và một dòng `[CẦN KIỂM]` có hai link, ít nhất một link mở được bằng máy.
- [ ] `fact` EN ≤ 10 từ; tối đa một con số, đúng Quyết định 4; tối đa một từ ngoài Starters/Movers và từ của bài.
- [ ] `validate` 0 lỗi; bảng hệ quả B4 đủ; tester 0 lỗi chặn; `check-pack` OK.
- [ ] Không trang nào có giọng đầu quá 14 s (số thật từ clip).
- [ ] Mở một bài của lô trên iPhone 16, có ảnh chụp lúc nút còn khoá.
- [ ] Clip VI cần nghe được cắt và ghi vào `docs/tasks.md` mục 5.

**Cuối ticket**
- [ ] 67/67 bài, 298/298 nhóm có `fact`. `validate` cả `content/discoverer` không còn cảnh báo về `fact` ở nhóm tuổi.
- [ ] `content/TEMPLATE.md` có luật `fact` Discoverer. `technical-plan.md` B4.1, B4.2 ghi Discoverer đọc `fact`.

## Designer (27/11)

Canvas (chưa publish): `design/play-ui/options/lesson-less-text/Discoverer-A2.html`, mục "Học · “Bé có biết?” cho Discoverer (SK-076)", ngay sau mục SK-070.
- Trang mẫu là D0 *Đất và nước trên Trái Đất*, trang 2/4 *Water* (ảnh chép từ gói, `img/d76-water.jpg`).
- Câu `fact` dùng trong khung là chữ tạm: "Nearly all of the water on Earth is in oceans." (10 từ), "Gần như toàn bộ nước trên Trái Đất nằm ở biển và đại dương."
- Khung dựng 393 × 852, như SK-070. Nút → đang khoá, dải có 3 ô (tên, câu, `fact`).
- Mỗi khung tự đo ảnh và mẩu, in số đo dưới chú thích. Chụp khung bằng `?shot=<id>`.

### Hai hướng

| Id | Hướng | Ảnh (pt) | Nhận xét |
| --- | --- | --- | --- |
| `d76-a` | **A · Mẩu riêng dưới tờ câu (khuyến nghị)** | 362 | Thứ tự trên màn khớp thứ tự giọng: tên → câu → fact. Ý chính và chuyện thêm nằm trên hai tờ giấy. Dùng lại `LearnFactNote` của Explorer. |
| `d76-b` | B · Gộp vào tờ câu chính | 382 | Ảnh lớn hơn 20 pt. Nhưng fact đọc như câu thứ hai của ý chính. Muốn tách thì phải dùng nét kẻ (trái luật E) hoặc nền giấy lõm (màu của "sai" và "đang khoá"). Phải dựng view mới. |

P3 (ô chữ dán đè lên chân tranh) đã bị loại ở Explorer vì che ảnh, nên không dựng lại.

Khung thêm cho A:
- `d76-a-vi`: Tiếng Việt, câu dài nhất (77 ký tự, 3 dòng).
- `d76-a-dt`: Tiếng Việt, cỡ chữ xxxLarge, câu dài nhất.
- `d76-ipad`: iPad, Cả hai.

**Số đo:**

| Khung | Ảnh | Mẩu |
| --- | --- | --- |
| iPhone 16 · Cả hai (in EN) · 10 từ | 362 | 68 |
| iPhone 16 · Tiếng Việt · dài nhất | 342 | 88 |
| iPhone 16 · Tiếng Việt · xxxLarge · dài nhất | 321 | 109 |
| iPad · Cả hai | 660 (trần) | 48 |

Mọi ca đều vừa màn, không phải cuộn, ảnh luôn trên `pagePictureMin`.

### Spec cho ios-dev (mục C1)

**Vị trí**
- Thứ tự từ trên: tranh → khe 14 → tờ câu (giữ như hiện nay) → **khe 16** → mẩu → thanh trang.
- Khe 16 (`space.s16`) chừa chỗ cho nhãn đè lên mép trên của mẩu mà không chạm vào tờ câu.

**Mẩu: dùng `LearnFactNote`, đổi hai điểm**
- Thêm tham số `cornerRadius`, mặc định `radius.bubble`. Discoverer truyền `radius.discoverer` (10) để hợp với tờ câu.
- Discoverer truyền `showsSecond: false`, tức chỉ in `mode.sentence(fact)`: Cả hai và English in EN, Tiếng Việt in VI (Quyết định 3).

Mọi thứ khác giữ như SK-070 P2:
- giấy `surface_paper`, bóng `paper_2`, lề 16/14/12/14;
- chữ `item_title`, không `lineLimit`, không co chữ;
- nhãn `PaperTag` than tre "Bé có biết?" / "Did you know?", lệch (14, −13), nghiêng −2°, không đọc thành tiếng;
- rộng bằng tranh và tờ câu (`contentWidth − gridTrailingInset`).

**Hiện ra:** `reveal` ngay sau tờ câu, cả trang xong trong 0,5 s. Khi giảm chuyển động thì không có chuyển động nào. Không thêm chuyển động lặp.

**VoiceOver:** giữ như Explorer. Mẩu đứng sau tờ câu, id `lesson.learn.fact`.

**Khi không vừa màn:** ảnh còn dưới 180 (iPhone SE, câu dài hơn) thì cuộn theo SK-070 spec mục 3: dùng `ViewThatFits`; header, thanh trang và BottomBar đứng yên.

**Nhóm không có `fact`:** không vẽ mẩu, bố cục giữ như hiện nay.

Không cần token mới, không cần chuỗi mới.

### Quyết định designer
1. **Khuyến nghị A.** Explorer và Discoverer dùng chung một mẫu "Bé có biết?". Ca dài nhất ở A đã vừa màn, nên 20 pt ảnh mà B lấy thêm được không đáng để đổi lấy việc fact lẫn vào câu chính.
2. **Bo 10 cho Discoverer**, không dùng 16 như Explorer. Hai tờ giấy nằm sát nhau dưới tranh mà bo khác nhau thì nhìn lệch.
3. **Khe trước mẩu là 16**, không phải 14.

**Còn chưa chắc**
- Số đo do trình duyệt tính bằng font web.
- Ảnh iPad bị cắt dọc (539 × 660), giống trang Học Discoverer hiện nay. Đây không phải việc của ticket này.
- Nhãn "Bé có biết?" (khoá `lesson.learn.fact_tag`) dùng lại cho bé 7–9 theo Quyết định 3. Nếu Duy muốn đổi chữ cho Discoverer thì cần một khoá riêng.

## Dev (27/11) · mục B xong

**Đã làm** (`tools/content-cli`, không đụng `content/`):
1. `FACT_AGE_GROUPS` = `explorer`, `discoverer` (`src/validate/age-rules.ts`). **Đổi tên mã** `fact_not_explorer` → `fact_age_group` (cảnh báo, giờ chỉ còn Scientist). Không có code app hay script nào khác đọc tên mã cũ; ticket cũ (SK-070) giữ tên cũ như lịch sử.
2. `fact_words_en` không đổi: đã đếm theo `max_words_en` của nhóm, nên Discoverer là 10.
3. **Mã mới `fact_numbers` (cảnh báo)** cho Quyết định 4 (số) của ticket này và luật 12 của SK-070 (Explorer). Bảng `FACT_NUMBER_RULES` trong `age-rules.ts`, không ở `content/rules.json` (file đó vào manifest; cùng cách `TRAY_RULE_BY_AGE` của SK-072):
   - Explorer: tối đa 1 số, số ≤ 10; không tấn, km, km/h, mph, dặm, `°`, không "độ".
   - Discoverer: tối đa 1 số, số ≤ 100; không tấn, km/h, mph, `°`; "độ" chỉ đi với "zero" / "one hundred" viết bằng chữ.
   - Số lớn hơn mốc mà chữ EN khác của bài (câu chính, ví dụ, từ vựng, quiz…, trừ `fact`) **đã có** số đó thì không báo ("chính bài đã dạy số đó").
   - Đếm gần đúng (chuỗi từ số liền nhau là một số; bỏ số thứ tự, "one" đại từ, "one by one"), nên chỉ là cảnh báo; tester vẫn rà bằng mắt. Mỗi vấn đề một dòng ở `/learn/<b>/groups/<g>/fact/en`.
   - Chạy trên 64 bài Explorer đang có `fact`: 0 cảnh báo (một ca "one by one" ở `lon-len/04` đã được loại khỏi luật đếm).
4. `tts`, `build`, `check-pack` không đổi code: `fact` là `Spoken` theo schema, không lọc theo tuổi. Test build dùng fixture Discoverer có `fact`: vào gói ở `lessons[].learn[].groups[].fact` kèm audio, `check-pack.sh` OK, **không còn dòng `fact_*`**.

**Test** (`npm test` trong `tools/content-cli`): 447/447 pass (trước 443; bỏ 1 test `fact_not_explorer`, thêm 5). `npm run typecheck` sạch. Test mới ở `test/markdown.test.ts` (SK-070 describe): Scientist có `fact` → `fact_age_group`; Discoverer 10 từ → không dòng `fact_*`, `validate` exit 0; Discoverer 11 từ → lỗi `fact_words_en` đúng dòng; Discoverer `fact_numbers` (hai số, số lớn chưa dạy, tấn, độ bằng chữ số) và ba ca không báo; Explorer số 12 báo, bài đã có "twelve" thì không.

**`validate content`** sau mục B: 0 lỗi, 152 cảnh báo (151 `md_needs_check`, 1 `age_words_en`), y như trước khi sửa.

**File đã sửa:** `tools/content-cli/src/validate/age-rules.ts`, `tools/content-cli/test/markdown.test.ts`, `tools/content-cli/test/age-rules.test.ts`, `tools/content-cli/test/build.test.ts`, `tools/content-cli/README.md` (bảng mã).

## Dev (27/11 lượt 2) · mục B4 (`fact_numbers`) và góp ý tester đợt 2

**Đã làm** (`tools/content-cli/src/validate/age-rules.ts`, bảng `FACT_NUMBER_RULES`; không đụng `content/`):
1. **Explorer bỏ ngoại lệ "bài đã dạy số đó"** (Quyết định 9): trường mới `taught` (Explorer `false`, Discoverer `true`). Số > 10 ở Explorer luôn báo, thông báo ghi "(nhóm explorer không dùng số lớn hơn 10, kể cả số bài đã dạy)". Discoverer giữ ngoại lệ cho số > 100.
2. **Discoverer báo thêm đơn vị đường dài:** `fact.en` thêm `km`, `kilometre(s)`, `kilometer(s)`, `mile(s)` (cùng danh sách Explorer). `dặm`, `ki-lô-mét` là chữ VI nên kiểm ở `fact.vi` (trường mới `unitsVi` = `km`, `ki-lô-mét`, `dặm`, cả hai nhóm; khớp nguyên từ, "km/giờ" tính là km), dòng riêng ở pointer `/learn/<b>/groups/<g>/fact/vi`. Đây là chỗ duy nhất máy đọc `fact.vi` (Quyết định 9 ghi "không xét `fact.vi`" cho phần đếm số; phần đếm số vẫn chỉ trên EN). "km/h" vẫn chỉ một dòng `km/h`, không thêm `km`.
3. **Góp ý tester đợt 2 mục 1:** Discoverer: `zero` và `one hundred` **viết bằng chữ** cùng có trong câu thì tính là **một** số (hai mốc nhiệt độ của Quyết định 4), dù câu có "degrees" hay không. "Water freezes at zero and boils at one hundred." không còn báo. Viết bằng chữ số ("0 and 100") vẫn báo 2 con số; thêm số thứ ba ("… in two pots") vẫn báo.

**Test** (`npm test` trong `tools/content-cli`): **493/493 pass**, typecheck sạch (số chung với SK-069 mục 9, cùng lượt). Ở `test/markdown.test.ts` (describe SK-070):
- sửa: Explorer "twelve", bài đã có "twelve" ở câu chính → **vẫn báo** (trước: không báo);
- mới: Discoverer số 300, câu chính đã có "300" → không báo; chưa có → báo (tiêu chí B4);
- mới: Discoverer `km`, `kilometres`, `kilometer`, `miles` ở `fact.en` và `ki-lô-mét`, `dặm`, `km`, `km/giờ` ở `fact.vi` → mỗi cái một dòng đúng dòng markdown, đúng pointer `/en` hay `/vi`; `km/h` một dòng;
- mới: "Water freezes at zero and boils at one hundred." và bản có "degrees" → 0 dòng; "0 and 100" → 1 dòng "2 con số"; zero + one hundred + two → 1 dòng "3 con số".

**Chạy trên 64 bài Explorer có `fact`** (323 câu `fact`; `validate content`, 27/11 lượt 2): **0 cảnh báo `fact_numbers`** (cả `/en` lẫn `/vi`). Không bài Explorer nào dùng số > 10 dựa vào ngoại lệ cũ. Discoverer hiện cũng 0. `validate content`: 0 lỗi, 290 cảnh báo, như trước.

**File đã sửa lượt này:** `tools/content-cli/src/validate/age-rules.ts`, `tools/content-cli/test/markdown.test.ts`, `tools/content-cli/README.md` (dòng `fact_numbers` trong bảng mã).

**Việc tester cần kiểm:** ca tiêu chí B4 bằng fixture (Explorer 12 có "twelve" → báo; Discoverer "km" → báo; Discoverer 300 có "300" → không báo); câu nhiệt độ của tester đợt 2 không còn báo; một câu `fact.vi` Discoverer có "ki-lô-mét" → dòng `/fact/vi`.

## ios-dev (27/11) · mục C, hướng A (`d76-a`)

**Đã làm**
- **C1:** `ExplorerLearnStep.discovererGroupPage`. Nhóm có `fact` thì sau tờ câu chính có mẩu `LearnFactNote`, đặt cách tờ câu 16 (khe 14 của cột cộng 2). Mẩu truyền `cornerRadius: Tokens.Radius.discoverer` (tham số mới, mặc định `radius.bubble`, nên Explorer không đổi) và `showsSecond: false`, tức chỉ in `mode.sentence(fact)`. Mẩu hiện ra bằng `reveal(order: 2)`. Khi ảnh không còn đủ chỗ thì trang cuộn bằng `ViewThatFits`, ảnh giữ `pagePictureMin`, như Explorer SK-070. Nhóm không có `fact` giữ bố cục cũ, không bọc `ViewThatFits`.
- **C2:** thêm cờ `LearnFact.onByAgeGroup` (`LearnListenGate.swift`, ngay cạnh cờ chặn): Explorer bật, Discoverer bật, Scientist tắt. Thêm `LessonSession.showsLearnFact`. Hàm `groupSpoken(_:readsFact:)` thay `groupSpoken(_:explorer:)`. Discoverer có `fact` thì đọc tên, câu chính, `fact`, không đọc `examples`.
- **C3:** mốc an toàn của chặn vẫn tính từ `explorerGroupUtterance`, nên tự tính theo lời mới. Không đổi luật chặn.
- **C4:** thêm `LessonPlayerTests/LearnFactDiscovererTests`:
  - cờ theo nhóm tuổi;
  - `groupSpoken` khi có và khi không có `fact`;
  - ba chế độ ngôn ngữ (Cả hai/both, English/en, Tiếng Việt/vi): clip `fact` theo giọng, không còn clip `examples`;
  - Scientist giữ `examples`.
  - Sửa `LearnListenGateTests.explorerReadsTheFactInsteadOfTheExamples`: câu cũ khẳng định "Discoverer không đổi", nay khẳng định Discoverer đọc `fact`.
  - Vector `key-point-pictures` để phiên SK-069 làm, chưa làm ở đây.
- **C5, C6:** gói chưa có `fact` Discoverer thì không đổi gì. `testLearnWaitsForTheVoice` và `testSK062RunThrough` không bị đụng.

**Chưa kiểm:** chưa chạy simulator, chưa so với `d76-a*.png`. Gói hiện chưa có bài Discoverer nào có `fact`, nên muốn thấy mẩu trên máy thì cần lô D0 (hoặc `-SKContentFolder` với một bài có `fact`). Chưa kiểm iPad.

## Tester đợt 2 (27/11) · rà diff dev mục B + ios-dev mục C

Chạy một lần. Pipeline tester tự chạy (không simulator); kết quả app lấy từ lượt chạy iPhone 16 của ios-dev (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-d2/test.log`).

**Lỗi chặn:** không có.

**Nên sửa**

1. **`fact_numbers` báo nhầm đúng cái câu nhiệt độ mà Quyết định 4 cho phép.** Luật cho dùng hai mốc "không độ" và "một trăm độ C" viết bằng chữ, nhưng một câu nói cả hai mốc thì bị đếm thành 2 con số và dính cảnh báo "tối đa 1".
   - Tái hiện: thêm vào một nhóm `explore_groups` Discoverer `fact.en: Water freezes at zero and boils at one hundred.` rồi `validate` bài đó.
   - Thực tế: `[fact_numbers] cảnh báo: fact EN có 2 con số ("zero", "one hundred"), nhóm discoverer tối đa 1`.
   - Mong đợi: hoặc không báo (cho cặp `zero` / `one hundred` đi với "degrees" khỏi phép đếm), hoặc PM ghi rõ "ca này cứ để cảnh báo, content-editor bỏ qua" để lô D0–D5 không mất thời gian.
   - Chỉ là cảnh báo nên không chặn lô nào.

2. Nhãn "Bé có biết?" (`lesson.learn.fact_tag`) dùng chung cho Explorer và Discoverer (Quyết định 3, designer "còn chưa chắc"). Chưa phải lỗi; nhắc để Duy chốt trước khi lô D0 đóng, vì đổi sau sẽ phải sinh lại ảnh chụp nghiệm thu.

**Ghi chú (đã kiểm, đạt)**

- **Pipeline.** `npm test` `tools/content-cli` **485/485 pass** một lượt, exit 0 (con số này đã gồm cả phần SK-069 làm sau). `validate content`: 0 lỗi, 290 cảnh báo, không còn mã `fact_not_explorer` ở đâu.
- **Mã `fact` kiểm bằng fixture** (bản chép `content/` trong scratchpad, thêm `fact.en`/`fact.vi` vào `nuoc-doi-dang/01`):
  - 10 từ EN → **không** có dòng `fact_*` nào;
  - 11 từ EN → `fact_words_en` đúng dòng, đúng pointer `/learn/0/groups/0/fact/en`, nêu đúng mức 10 của Discoverer;
  - Scientist có `fact` (chép chủ đề sang `age_group: scientist`) → `fact_age_group`, thông báo nêu "fact chỉ dành cho explorer, discoverer";
  - `fact_numbers`: số lớn chưa dạy ("five hundred") → báo; `tons` và `km/h` → báo một dòng kèm cả hai đơn vị; "0 degrees" viết bằng chữ số → báo; "one hundred degrees" viết bằng chữ → **không** báo.
- **App.** `LearnFact.onByAgeGroup` đặt một chỗ cạnh cờ chặn (`LearnListenGate.swift`), Explorer và Discoverer bật, Scientist tắt; `groupSpoken(_:readsFact:)` thay `explorer:`; mốc an toàn của chặn vẫn tính từ `explorerGroupUtterance` nên tự theo lời mới; `spokenShown(.learn)` đã nạp trước `fact` của mọi nhóm. Suite `LearnFactDiscovererTests` xanh, `LearnListenGateTests` xanh, tổng unit **248 pass** trên iPhone 16; UI `SK047FlowUITests` (gồm `testLearnWaitsForTheVoice`, `testSK062RunThrough`) 4/4 xanh.
- **Màn.** `discovererGroupPageContent` đặt mẩu dưới tờ câu với khe 16 (`s14` của cột + `s16 − s14`), `LearnFactNote(cornerRadius: Tokens.Radius.discoverer, showsSecond: false)` → chỉ in `mode.sentence(fact)` đúng Quyết định 3; `reveal(order: 2)`; nhóm không có `fact` giữ nguyên bố cục và không bọc `ViewThatFits`; mẩu có `accessibilityIdentifier("lesson.learn.fact")`, nhãn đọc cả nhãn thẻ lẫn câu, `PaperTag` `accessibilityHidden` (không đọc thành tiếng) — đúng spec designer.

**Chưa kiểm**
- Chưa có bài Discoverer nào có `fact` trong gói, nên trang "Bé có biết?" chưa chụp được trên máy: mọi tiêu chí nghiệm thu app của lô D0 (vừa màn ở "Cả hai" và "Tiếng Việt", tranh ≥ `pagePictureMin`, giọng đọc tên → câu → `fact`, nút → mở sau khi nghe xong) vẫn mở. iPad chưa kiểm.
- Thời lượng giọng đầu ≤ 14 s: chưa đo (chưa có clip).

## ios-dev (27/11, lượt 2) · tester đợt 2

Hai mục "Nên sửa" của đợt 2 không phải phần app: mục 1 (`fact_numbers` đếm "zero" và "one hundred") là `content-cli`/PM; mục 2 (nhãn "Bé có biết?" dùng chung) chờ Duy chốt, đổi chữ chỉ là một giá trị `lesson.learn.fact_tag` trong `Localizable.xcstrings`. Không sửa mã app ở lượt này. Các mục "Chưa kiểm" (trang Discoverer có `fact` trên máy, iPad, thời lượng giọng) chờ lô D0 có bài thật trong gói.

## Tester dev lượt 2 (27/11) · mục B4 `fact_numbers`

Chạy một lần, không simulator, không sửa mã sản phẩm, không đụng `content/` thật (fixture là bản chép `content/discoverer` + `content/explorer` + `rules.json` + `syllabus.json` trong scratchpad; bản chép sạch: 163 file, 0 lỗi, 290 cảnh báo). Log và fixture: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk069-d3/`.

**Lỗi chặn:** không có.

**Đạt — sáu ca của tiêu chí B4 và ba ca đối chứng** (mỗi ca: sửa đúng một `fact` rồi `validate` cả bản chép, lấy dòng `fact_numbers`)

| Ca | `fact` | Kết quả |
| --- | --- | --- |
| Explorer "twelve", bài đã có "Twelve puppies play." | `Puppies open their eyes after twelve days.` | **báo** — `fact EN có số "twelve" (> 10) (nhóm explorer không dùng số lớn hơn 10, kể cả số bài đã dạy)` → Quyết định 9 ý 1 đúng |
| Explorer "twelve", bài không có twelve (đối chứng) | như trên | báo, cùng một dòng |
| Explorer "nine" (đối chứng) | `Puppies open their eyes after nine days.` | không báo |
| Discoverer "km" | `Ice can sit many km above the sea.` | **báo** `/fact/en` — `dùng đơn vị km, nhóm discoverer không dùng` |
| Discoverer 300, bài đã có "300" | `Some clouds float three hundred metres up.` + câu chính có `Clouds sit 300 metres up.` | **không báo** → ngoại lệ "bài đã dạy số đó" đúng |
| Discoverer 300, bài chưa có 300 (đối chứng) | như trên, bỏ câu chính | báo `số "three hundred" (> 100) mà bài chưa dạy số này` |
| `fact.vi` có "ki-lô-mét" | `Băng có thể nằm cao nhiều ki-lô-mét.` | **báo** đúng pointer `/learn/0/groups/0/fact/vi`, đúng dòng markdown |
| Discoverer hai mốc nhiệt độ bằng chữ | `Water freezes at zero and boils at one hundred.` | **không báo** → "Nên sửa" 1 của tester đợt 2 đã sửa xong |
| Discoverer hai mốc bằng chữ số | `Water freezes at 0 and boils at 100.` | **báo** `có 2 con số ("0", "100") … tối đa 1` |

**Nên sửa**

1. **Đơn vị viết liền chữ số thì máy không thấy gì cả.** `factUnits` (EN) dùng `\b<đơn vị>\b` và `factUnitsVi` dùng `(?<![\p{L}\p{N}])<đơn vị>(?![\p{L}\p{N}])`, mà `factNumbers` tách token theo `[^\p{L}\p{N}.,]+` nên "300km" là **một** token không phải số. Kết quả: một câu Discoverer vừa sai số lớn vừa sai đơn vị mà không có dòng nào.
   - Tái hiện (gọi thẳng hàm, `tools/content-cli/src/validate/age-rules.ts`):

     | Chữ | `factUnits` / `factUnitsVi` | `factNumbers` |
     | --- | --- | --- |
     | EN `Ice can sit many km above the sea.` | `["km"]` | `[]` |
     | EN `The river runs 300km to the sea.` | **`[]`** | **`[]`** |
     | EN `It can reach 100km/h.` | `["km/h"]` | `[]` |
     | VI `Sông dài 300 km ra biển.` | `["km"]` | — |
     | VI `Sông dài 300km ra biển.` | **`[]`** | — |
     | VI `Gió thổi 100km/giờ.` | **`[]`** | — |

   - Mong đợi: "300km" báo như "300 km"; VI "100km/giờ" báo như EN "100km/h" (EN bắt được vì `km/h` so bằng `includes`, VI dùng lookbehind nên trượt — hai bên đang lệch nhau).
   - File, dòng: `tools/content-cli/src/validate/age-rules.ts:566` (`factNumbers`), `:607–612` (`factUnits`), `:616–620` (`factUnitsVi`).
   - Mức: cảnh báo, không chặn lô nào; nhưng tiếng Việt hay viết liền ("300km", "5kg") nên dễ lọt qua lúc soạn 298 câu `fact`. Nếu PM thấy không đáng sửa thì ghi vào mục E của ticket để tester đọc bằng mắt phần này.

**Ghi chú (đã kiểm, đạt)**

- `npm test` một lượt, exit 0: `tools/content-cli` **493/493 pass** (số chung với SK-069 mục 9), `packages/content-schema` **196/196 pass**.
- `validate content` (bản thật): **0 lỗi**, 290 cảnh báo, **0 dòng `fact_numbers`** trên 64 bài Explorer có `fact` — khớp số dev ghi. Không còn mã `fact_not_explorer`.
- Rà code: `FACT_NUMBER_RULES.explorer.taught = false` nên Explorer không bao giờ dùng ngoại lệ "bài đã dạy số đó"; Discoverer `taught = true`, `max = 100`. `unitsVi` (`km`, `ki-lô-mét`, `dặm`) áp cho cả hai nhóm, kiểm ở `fact.vi` và cho dòng riêng ở pointer `/fact/vi` — đây là chỗ duy nhất máy đọc `fact.vi`, đúng Quyết định 9. Cặp `zero` / `one hundred` **viết bằng chữ** được trừ 1 khỏi phép đếm dù câu có "degrees" hay không; thêm số thứ ba vẫn báo (đã chạy ở bảng trên).
- Chưa kiểm (không đổi so với đợt 2): trang "Bé có biết?" của Discoverer trên máy, iPad, thời lượng giọng đầu — chờ lô D0 có bài thật trong gói.

## Dev (27/11 lượt 3) · B4 `fact_numbers`, đơn vị viết liền chữ số

**Đã làm** (`tools/content-cli/src/validate/age-rules.ts`, không đụng `content/`; theo "Nên sửa" 1 của tester dev lượt 2):
- `factNumbers`: trước khi tách token, chèn khoảng trắng giữa chữ số và chữ liền sau (`splitDigitsFromUnits`): "300km" → "300 km", "100km/h" → "100 km/h", "5kg" → "5 kg". Số thứ tự bằng chữ số ("3rd", "21st", "5th") giữ một token như cũ (không phải số).
- `factUnits` (EN): đơn vị dạng chữ so bằng `(?<!\p{L})<đơn vị>s?(?!\p{L})` thay cho `\b…\b`: chữ số ngay trước đơn vị không còn chặn; chữ cái hai bên vẫn chặn ("smile", "skim", "milestone", "buttons" không báo). `km/h`, `°` vẫn so `includes`.
- `factUnitsVi` (VI): cùng luật với EN, chỉ chặn chữ cái hai bên (bỏ `\p{N}` khỏi lookbehind/lookahead): "300km", "100km/giờ" ra `km` như "300 km". EN và VI nay cùng một cách so.
- Không đổi Quyết định 9: máy vẫn chỉ đếm số trên `fact.en`; ở `fact.vi` chỉ kiểm đơn vị. Bảng ca của tester (chạy thẳng hàm, sau sửa):

| Chữ | Đơn vị | `factNumbers` |
| --- | --- | --- |
| EN `Ice can sit many km above the sea.` | `km` | — |
| EN `The river runs 300km to the sea.` | `km` | `300` |
| EN `The river runs 300 km to the sea.` | `km` | `300` |
| EN `It can reach 100km/h.` | `km/h` | `100` |
| VI `Sông dài 300 km ra biển.` | `km` | `300` |
| VI `Sông dài 300km ra biển.` | `km` | `300` |
| VI `Gió thổi 100km/giờ.` | `km` | `100` |

**Test** (`npm test`): `tools/content-cli` **497/497 pass** (trước 493; số chung với SK-069 lượt 3), `npm run typecheck` sạch; `packages/content-schema` **196/196 pass**. Mới/sửa:
- `test/age-rules.test.ts` (+2): bảng ca của tester và thêm `100 km/h`, `60mph`, `3,000km`, `2miles`, `100 km/giờ`, `5dặm` (số và đơn vị cho từng câu); ca không báo nhầm ("smile", "skim", "milestone", "buttons", "mỏi chân"; "3rd", "21st", "5th" không phải số; "5kms" → một số, một đơn vị).
- `test/markdown.test.ts` (test đơn vị Discoverer, thêm ca): `fact` "The river runs 300km to the sea." / "Sông dài 300km ra biển." → ba dòng `fact_numbers`: số "300" (> 100, bài chưa dạy) và `km` ở `/fact/en`, `km` ở `/fact/vi`; "100km/h" / "100km/giờ" → `km/h` ở `/fact/en`, `km` ở `/fact/vi`.

**Chạy thật:** `validate content`: 0 lỗi, 290 cảnh báo, **0 dòng `fact_numbers`** (không đổi; nội dung thật chưa có số viết liền đơn vị). Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk069-l3/`.

**File đã sửa lượt này (ticket này):** `tools/content-cli/src/validate/age-rules.ts`, `README.md` (bảng mã `fact_numbers`); test: `test/age-rules.test.ts`, `test/markdown.test.ts`. Không đổi gói, schema hay RPC; ios-dev không cần làm gì.

**Việc tester cần kiểm:** chạy lại bảng ca ở trên (gọi thẳng hàm hoặc fixture `validate`); thử thêm vài cách viết liền hay gặp khi soạn (`5kg`, `10km`, `1.5km`) và một câu có chữ chứa "km"/"mile" mà không phải đơn vị.

## Tester dev lượt 3 (27/11, đợt 4 của SK-074) · rà B5 `fact_numbers` đơn vị viết liền chữ số

Chạy một lượt lúc 19:55–19:57 ngày 27/11. **Kết luận: B5 đạt, 0 lỗi chặn.**

### Bảng ca của "Tester dev lượt 2", chạy lại trên hàm thật

Gọi `factUnits(text, FACT_NUMBER_RULES.discoverer.units)`, `factUnitsVi(text, …unitsVi)`, `factNumbers(text)`:

| Chữ | Đơn vị máy bắt | `factNumbers` | Mong đợi | Kết |
| --- | --- | --- | --- | --- |
| EN `Ice can sit many km above the sea.` | `["km"]` | `[]` | km | ✔ |
| EN `The river runs 300km to the sea.` | `["km"]` | `["300"]` | km + 300 (trước lỗi: cả hai rỗng) | ✔ |
| EN `The river runs 300 km to the sea.` | `["km"]` | `["300"]` | như trên | ✔ |
| EN `It can reach 100km/h.` | `["km/h"]` | `["100"]` | km/h (không kèm `km`) + 100 | ✔ |
| EN `It can reach 100 km/h.` | `["km/h"]` | `["100"]` | như trên | ✔ |
| VI `Sông dài 300 km ra biển.` | `["km"]` | — | km | ✔ |
| VI `Sông dài 300km ra biển.` | `["km"]` | — | km (trước lỗi: rỗng) | ✔ |
| VI `Gió thổi 100km/giờ.` | `["km"]` | — | km (trước lỗi: rỗng) | ✔ |
| VI `Gió thổi 100 km/giờ.` | `["km"]` | — | km | ✔ |

### Không báo nhầm (chữ chứa tên đơn vị)

`A smile can skim past a milestone.` → `[]` · `We saw tons of buttons.` → `["ton"]` (đúng, "tons" là đơn vị
thật; "buttons" không làm nó nhân đôi) · `A milestone and a kilometrage.` → `[]` ·
`The 3rd whale and the 21st fish.` → `[]` số, `[]` đơn vị · VI `Mẹ mỏi chân.` → `[]` ·
VI `Con cá nhỏ xíu.` → `[]`. **Không có báo nhầm nào.**

### Các cách viết liền khác (dev nhờ kiểm thêm)

| Chữ | Đơn vị | Số |
| --- | --- | --- |
| `A rock of 5kg sits here.` | `["kg"]`* | `["5"]` |
| `It runs 10km each day.` | `["km"]` | `["10"]` |
| `It runs 1.5km each day.` | `["km"]` | `["1.5"]` |
| `It runs 1,500km each day.` | `["km"]` | `["1,500"]` |
| `It flies 60mph.` | `["mph"]` | `["60"]` |
| `Two miles is 2miles.` | `["mile"]` | `["two","2"]` |
| `5kms of ice.` | `["km"]` | `["5"]` |
| `A kilometre-long river.` | `["kilometre"]` | `[]` |
| VI `Dài 1,5km.` | `["km"]` | — |
| VI `Đi 10km mỗi ngày.` | `["km"]` | — |

\* `kg` chỉ ra khi truyền tay vào danh sách; `FACT_NUMBER_RULES` thật không có `kg`, xem góp ý 1.

### Chạy thật

- `node tools/content-cli/src/cli.ts validate content`: **0 lỗi · 284 cảnh báo · 0 dòng `fact_numbers`**
  (không có `fact` nào trong `content/` viết số liền đơn vị). 284 thay vì 290 là do content-editor đợt 3
  đang sửa `thoi-tiet-va-cac-mua/02`–`05`, `key_point_picture` 54 → 48; không liên quan B5.
- `npm test` trong `tools/content-cli`: **498/498 pass, 0 fail** (`fact_numbers: đơn vị viết liền chữ số
  (SK-076 tester dev lượt 2)` 2/2 pass). `test/rules.test.ts` của dev SK-071 cũng xanh, không đỏ.

### Góp ý (không chặn, dev/PM quyết)

1. **Danh sách đơn vị VI hẹp hơn EN.** `unitsVi` chỉ có `km`, `ki-lô-mét`, `dặm`; `units` EN có thêm
   `ton`, `tonne`, `kph`, `mph`, `mile`, `°`. Nên `fact.vi` "nặng 5 tấn" hay "100 độ" không bị bắt, trong khi
   bản EN "5 tons" / "100 degrees" thì bị. SK-070 brief nói "không đơn vị lạ (**tấn**, km)". Vì `fact.en` và
   `fact.vi` là hai bản của một câu nên lần EN thường bắt được, song nếu biên tập đổi số chỉ ở bản VI thì lọt.
   Đề nghị thêm `tấn`, `độ`, `dặm` (đã có), `ki-lô-mét/giờ` vào `unitsVi`.
2. **VI chưa gộp `km/giờ` như EN gộp `km/h`.** `factUnits` bỏ `km` khi đã có `km/h` (một đơn vị, không phải
   hai); `factUnitsVi` không có bước đó. Hiện không ảnh hưởng vì `unitsVi` chưa có `km/giờ`, nhưng nếu thêm
   theo góp ý 1 thì một câu sẽ báo `km, km/giờ`. Thêm cùng lượt.

## Dev (27/11 lượt 4) · B5, hai góp ý của "Tester dev lượt 3"

Chỉ sửa `tools/content-cli`. **Không đổi định dạng gói, RPC hay app**: `fact_numbers` vẫn là cảnh báo của `validate`; ios-dev không phải làm gì.

1. **Đơn vị VI bằng EN.** Hằng mới `FACT_UNITS_VI` trong `src/validate/age-rules.ts`, dùng chung cho Explorer và Discoverer: `tấn`, `km`, `ki-lô-mét`, `cây số`, `km/h`, `km/giờ`, `ki-lô-mét/giờ`, `dặm`, `dặm/giờ`, `°`. Ánh xạ: ton/tonne → tấn; km/kilometre → km, ki-lô-mét, cây số; km/h, kph → km/h, km/giờ, ki-lô-mét/giờ; mile, mph → dặm, dặm/giờ; ° → °. "tấn công" không tính là tấn.
   - **Quyết định dev:** "độ" không vào danh sách đơn vị vì đứng một mình nó là từ thường ("nhiệt độ", "tốc độ", "độ ẩm"). Hàm mới `factDegreesVi` chỉ bắt "độ" ngay sau một con số (chữ số hoặc chữ: "100 độ", "100độ", "ba mươi hai độ", "vài độ"); bỏ qua "độ ẩm/cao/sâu/dài/rộng/mặn/sáng/cứng/dày/nghiêng/chua". Luật đi theo `degrees` như EN: Explorer báo mọi "<số> độ"; Discoverer chỉ cho "không độ" / "một trăm độ" viết bằng chữ. Câu mẫu "Nước đóng băng ở không độ và sôi ở một trăm độ." không báo.
2. **Đơn vị có "/" là một đơn vị.** `factUnitsVi` tìm đơn vị dài trước và xoá chỗ của đơn vị có "/" trước khi tìm đơn vị ngắn: "100 km/giờ" → `km/giờ` (không còn `km, km/giờ`); "Đi 5 km rồi chạy 60 km/giờ." → `km, km/giờ` (hai chỗ thật). Bản EN giữ như cũ (bỏ `km` khi có `km/h`).

Test: `test/age-rules.test.ts` thêm describe "đơn vị VI bằng EN" (3 test: bảng ánh xạ EN → VI, 12 ca `factUnitsVi`, 8 ca `factDegreesVi`); hai ca "100km/giờ" của bảng tester lượt 2 đổi mong đợi từ `km` sang `km/giờ`. `test/markdown.test.ts` thêm một test chạy qua `validate` (Explorer: "5 tấn", "một trăm độ", "ba cây số", "30 dặm/giờ"; Discoverer: "100 độ", "hàng trăm tấn"; bốn câu không báo: "tấn công", "nhiệt độ và tốc độ", "năm độ ẩm", hai mốc bằng chữ); ca `gluedKmh` mong `km/giờ`. README bảng mã `fact_numbers` cập nhật.

Kết quả chạy (27/11, khoảng 20:00–20:10):
- `npm test` trong `tools/content-cli`: **503/503 pass, 0 fail** (trước 498; thêm 5 test: 4 của B5, 1 của SK-069). Lượt đầu đỏ 1 test đo giờ "validate cả content/ dưới 2 giây" (2,38 s; chạy riêng 2,08 s rồi 1,96 s), không do sửa này; đỏ chập chờn hai lần nên đã nới trần lên 3 s theo SK-069 (PM chốt trước).
- `npm run typecheck`: sạch.
- `node tools/content-cli/src/cli.ts validate content`: **0 lỗi · 282 cảnh báo · 0 dòng `fact_numbers`** = 151 `md_needs_check` + 64 `explorer_play_legacy` + 46 `key_point_picture` + 20 `alt_words_en` + 1 `age_words_en`. 282 thay vì 284/290 là `key_point_picture` 48 → 46 do content-editor đang sửa bài, không liên quan. Rà tay mọi dòng `fact.vi:` có "tấn/độ/cây số/dặm/km/°": 10 dòng chỉ có "động" (động vật, chuyển động, động đất, hang động), máy không báo, đúng.

**Còn lại cho tester:** chạy lại bảng ca VI ở trên trên hàm thật; thử thêm câu VI có "độ" mà dev chưa nghĩ tới (ví dụ "độ" sau số chỉ năm: "Mỗi năm độ..." đã loại, nhưng các cụm khác có thể báo nhầm; nếu có thì ghi lại để thêm vào danh sách loại trừ).

## Nghiệm thu PM đợt 2 (27/11, lượt 3, chế độ auto)

Phạm vi: mục A (designer), B1–B4 (dev), C (ios-dev); SK-074 đợt 2 và 2b. Nội dung D0–D5 chưa bắt đầu.

**Kết luận: A, B, C đạt phần làm được khi chưa có bài nào có `fact`.** Ticket vẫn `in_progress`. Các tiêu chí app trên máy chuyển sang lô D0 (đợt 5 của SK-074), vì phải có bài thật trong gói.

| Việc | Bằng chứng |
| --- | --- |
| A · mẫu màn | Canvas `Discoverer-A2.html` có `d76-a`, `-vi`, `-dt`, `-ipad` kèm spec; mọi ca vừa màn, ảnh trên `pagePictureMin` (Quyết định 11) |
| B1–B3 | `FACT_AGE_GROUPS` có `discoverer`; mã `fact_not_explorer` đổi thành `fact_age_group` (chỉ còn Scientist). Tester đợt 2 kiểm bằng fixture: 10 từ không báo, 11 từ báo đúng dòng, Scientist báo |
| B4 | `fact_numbers`: Explorer không còn ngoại lệ số > 10; Discoverer báo `km`, dặm (cả `fact.vi`); hai mốc nhiệt độ bằng chữ là một số. `content-cli` 493/493. 64 bài Explorer 0 cảnh báo `fact_numbers` |
| C | `LearnFact.onByAgeGroup` (Explorer, Discoverer bật; Scientist tắt), `groupSpoken(_:readsFact:)`, mẩu dưới tờ câu theo `d76-a`. Unit LessonPlayer 196 pass, UI `SK047FlowUITests` pass trên iPhone 16 (phiên chính 27/11) |
| Tester đợt 2 | 0 lỗi chặn. Nên sửa 1 đã sửa (Quyết định 13); Nên sửa 2 thành câu hỏi cho Duy (Quyết định 12) |
| Tester dev lượt 2 (B4) | 0 lỗi chặn; sáu ca B4 và ba ca đối chứng đạt. Một "Nên sửa": đơn vị viết liền chữ số ("300km", "100km/giờ") máy không bắt (Quyết định 15) |

**Còn lại**
- *Agent, lô D0 (đợt 5):* mở `be-mat-trai-dat/01` trên iPhone 16 ở "Cả hai" và "Tiếng Việt", chụp trang có `fact` lúc nút khoá; nghe đọc tên → câu → `fact`; đo giọng đầu ≤ 14 s. Lượt 2b định chạy mẩu này bằng `-SKContentFolder` nhưng chưa chạy; không cần chạy riêng nữa, gộp vào D0.
- *Agent:* ~~dev làm B5 (Quyết định 15) ở đợt 4, tester chạy lại các ca của bảng "Tester dev lượt 2"~~ **xong 27/11: dev ở "Dev (27/11 lượt 3)", tester ở "Tester dev lượt 3" — đạt, 2 góp ý nhỏ; dev đã sửa cả hai ở "Dev (27/11 lượt 4)", chờ tester chạy lại.**
- *Duy, không chặn:* nhãn dùng chung (Quyết định 12); publish canvas (Quyết định 11); giữ luật không đọc `examples` (câu 1 dưới). iPad: máy thật hoặc simulator iPad nếu Duy cho chạy.

## Phụ thuộc · Câu hỏi còn mở

**Phụ thuộc**
- D0 cần A (mẫu màn), B (pipeline), C (app). Content-editor viết `fact` D0 được ngay, song song với A–C; trước khi có B thì `validate` chỉ ra cảnh báo, không chặn.
- Nên bắt đầu sau khi SK-070 lô 4 nghiệm thu, để mang đủ bài học của lô 4.
- Sửa `content/TEMPLATE.md` sau SK-075 mục B.
- Không sửa cùng một file bài cùng lúc với SK-077 (ảnh) của cùng chủ đề. Thứ tự gợi ý: SK-077 rà ảnh chủ đề nào xong thì lô `fact` của chủ đề đó vào.
- ios-dev: SK-073 còn sửa `LessonPlayer` mà chưa commit (`LessonSession.swift`, `PlayShelf.swift`, `PlayStep.swift`, `PlayZoom.swift`). Ticket này sửa `ExplorerLearnStep.swift`, `LessonSpeech.swift`, khác file; vẫn làm trên bản hiện tại.

**Câu hỏi còn mở cho Duy** (không chặn; PM đã chốt tạm)
1. Bỏ đọc `examples` ở trang Discoverer có `fact` (Quyết định 2), như Explorer. Anh muốn bé nghe cả ví dụ thì nói; khi đó trang dài hơn nhiều (PM ước khoảng 18–20 s, chưa đo).
2. Publish canvas khung Discoverer khi anh chốt. PM đã chốt tạm hướng A (Quyết định 11).
3. *(27/11)* Nhãn "Bé có biết?" · "Did you know?" dùng chung cho bé 7–9, hay đặt chữ khác cho Discoverer? PM đề xuất giữ chung. Nên trả lời trước khi lô D0 đóng (Quyết định 12).
