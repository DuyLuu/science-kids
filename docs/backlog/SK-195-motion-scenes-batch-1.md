# SK-195 · Thêm cảnh chuyển động: chọn bài và đợt đầu 6 cảnh

Trạng thái: done · Ngày: 2026-12-23 · Phụ trách: phiên chính (kịch bản, hình, HTML); về sau content-editor, ios-dev · Tester: tester
Nguồn: Duy 23/12: "thay vì học chỉ toàn là hình thì nên làm motion để cho trẻ dễ hình dung hơn về bài học. chọn lọc những bài nào có thể làm motion. ví dụ chuyển động của mặt trời, mặt trăng... render trên web, html trước rồi mới đưa lên app". Nối tiếp [SK-188](SK-188-motion-scene-pilot.md), [SK-189](SK-189-motion-scene-followups.md), [SK-211](SK-211-web-motion-scene.md).

## Mục tiêu
Bé thấy được những điều ảnh tĩnh không cho thấy: vật chuyển động, việc diễn ra quá chậm, quá to, hoặc nằm khuất bên trong.

## Cách chạy
1. **HTML trước (bước này):** 6 cảnh ra một file HTML tự chứa. Chưa đụng `content/`, gói nội dung, app hay web. Dừng chờ Duy.
2. **Sau khi Duy duyệt:** chép kịch bản vào `### scene` của 6 bài, đăng ký lớp hình, TTS, build, xem trên web, rồi lên app. Cảnh dùng đúng hợp đồng `motion_scene` v1 nên app và web không phải thêm code.

## Tiêu chí chọn bài (rà 228 bài)
- **Có** quá trình hoặc vật di chuyển là ý chính của bài.
- Mắt không thấy được ngoài đời: quá chậm, quá to, vô hình, hoặc nằm bên trong.
- Ảnh tĩnh dễ gây hiểu sai, hoặc phải nhiều ảnh mới nói được.
- Vẽ được bằng lớp giấy trượt, xoay, mờ dần, phóng to.
- **Không chọn** bài phân loại, gọi tên, ngắm con vật hay nơi sống thật: ảnh chụp hợp hơn.

## Danh sách chọn: 40 bài
**Đã có (3):** `he-mat-troi/04` tuần trăng · `am-thanh-quanh-ta/07` tiếng vọng · `thoi-tiet-va-thien-tai/02` sét.

**Đợt 1, Discoverer (6, ticket này):**

| Bài | Cảnh | Vì sao cần chuyển động |
| --- | --- | --- |
| `he-mat-troi/01` | Trái Đất quay một vòng, ngôi nhà vàng đi từ sáng sang tối | Bé tưởng Mặt Trời đi mất; phải thấy hai góc nhìn cùng lúc |
| `he-mat-troi/02` | Trái Đất đi một vòng quanh Mặt Trời, từ sinh nhật tới sinh nhật | Một năm quá dài để thấy |
| `he-mat-troi/08` | Mặt Trăng đi nửa vòng: nhật thực rồi nguyệt thực | Hai hiện tượng hay lẫn, khác nhau ở vật nào đứng giữa |
| `anh-sang-bong-va-cau-vong/06` | Mặt Trời đi qua bầu trời, bóng cây co lại rồi dài ra phía kia | Bóng đổi quá chậm |
| `song-ho-va-vong-tuan-hoan-nuoc/06` | Theo một giọt nước đi hết vòng | Vòng khép kín, có đoạn vô hình |
| `be-mat-trai-dat/04` | Mác-ma dâng lên trong núi lửa cắt đôi, trào ra, nguội thành đá | Nằm khuất dưới đất |

**Đợt 2, Discoverer (13):** `cay-song-the-nao/02` nước lên trong thân · `cay-song-the-nao/05` phấn hoa đi giữa hai bông · `ho-hap/02` đường đi của không khí · `nao-bo-va-giac-quan/02` tin chạy dọc dây thần kinh · `dai-duong/03` nước dâng, nước rút · `be-mat-trai-dat/05` hai mảng trượt, đất rung · `da-va-dat/07` xương thành hoá thạch · `nuoc-doi-dang/05` vũng nước bay hơi · `song-ho-va-vong-tuan-hoan-nuoc/02` thác nước lùi dần · `anh-sang-bong-va-cau-vong/08` giọt mưa tách màu · `am-thanh-quanh-ta/05` rung nhanh, rung chậm · `bao-ve-thien-nhien/02` thỏ và linh miêu tăng giảm · `khung-long/05` bụi che nắng.

**Đợt 3, Explorer (6):** `bau-troi-ngay-va-dem/03` Mặt Trời mọc, lặn · `bau-troi-ngay-va-dem/04` trăng đổi hình · `lon-len/04` sâu thành bướm · `lon-len/03` trứng nở · `cay-quanh-em/01` hạt nảy mầm · `co-the-cua-em/03` tim bơm máu. Cần bản dễ hơn: ít mốc, không sơ đồ nhìn từ trên xuống. Bài Mặt Trời mọc có luật không nói Mặt Trời "đi" (`move`).

**Đợt 4, Scientist (12):** `he-mat-troi-va-trong-luc/01` thuyền khuất dần · `/03` trọng lực giữ hành tinh · `/04` trục nghiêng và mùa · `/05` thuỷ triều · `khi-hau-tren-trai-dat/04` gió mùa · `/06` dòng hải lưu · `trai-dat-chuyen-dong/02` mảng trôi · `/03` núi uốn nếp · `/05` đứt gãy · `trai-dat-dang-nong-len/02` khí nhà kính · `cac-vi-sao-va-vu-tru/07` hành tinh đi ngang sao · `vong-doi-va-sinh-san/03` ếch và bướm. **Cần việc kỹ thuật trước:** bài Scientist học bằng bài đọc (`read_passage`), không có ô Học, nên cảnh chưa có chỗ đứng (`after_group`) ở cả app và web.

## Tiêu chí nghiệm thu
Bước 1:
- [x] Một file HTML mở được khi không có mạng, 6 cảnh, có câu đoán, thanh kéo, nút từng mốc, lời song ngữ.
- [x] Cảnh đạt trần của hợp đồng: ≤ 12 lớp hình, ≤ 4 nhãn, 3–6 mốc, lời EN ≤ 60 ký tự và ≤ 10 từ, VI ≤ 70 ký tự.
- [x] Lời và hình theo mục "Không dạy" của từng bài.
- [x] Duy duyệt: 23/12, "Đưa lên".

Bước 2:
- [x] 6 cảnh nằm trong `### scene` của 6 bài; `validate` 4 chủ đề 0 lỗi.
- [x] Giọng đọc thật cho mọi câu mới (63 clip Anh, 63 clip Việt, 0 lỗi).
- [x] Build đủ 34 chủ đề; `check-pack` và `check-bundle` 0 lỗi.
- [x] Chạy trên web ở 1280 và 390, đoán đúng và đoán sai (phiên web, commit `cca6ce39`, `c0ffd782`: gói cuối 15/15, chụp thêm giữa các mốc).
- [x] Chạy trên iPhone 16: `SK195RealPackScenesUITests` 8/8 (6 cảnh từng mốc có giảm chuyển động, 2 bài đoán đúng, 4 bài đoán sai; nhật thực và vòng nước tự chạy có chuyển động). Nhật thực và vòng nước chạy lại 4/4 sau khi sửa hình; trang nhật thực đoán sai xem lại lần nữa với gói cuối.
- [x] Tester: vòng 2 PASS có điều kiện, câu cuối đã sửa theo yêu cầu.

## Quyết định đã ghi
- (23/12, phiên chính) Cảnh đứng **trước** ô giải thích nó, để câu đoán có nghĩa: bé đoán, xem, rồi mới đọc ô.
- (23/12, phiên chính) Đợt 1 không thêm hình nguyên thuỷ hay thuộc tính mới. Bóng cây dài ngắn làm bằng dải bóng trượt dưới một lớp đất, không cần co giãn một chiều.
- (23/12, phiên chính) Bản HTML dùng giọng của trình duyệt làm giọng tạm; giọng thật có ở bước 2.

- Cảnh nháp nằm ở `design/illustrations/motion-scene/batch1.mjs` (dùng `kit.mjs`), HTML dựng bằng `tools/content-cli/scripts/scene-review/draft.mjs` ra `content/.build/scene-draft.html`. Kiểm 23/12: 6/6 cảnh qua schema `MotionScene` và `checkSceneLesson` (0 lỗi), chạy hết từ đầu tới cuối trong Chrome, 0 lỗi console.
- Chỗ cố ý vẽ không đúng tỉ lệ: Trái Đất tự quay 12 vòng trong một năm (thật khoảng 365), khoảng cách và kích thước Mặt Trời, Trái Đất, Mặt Trăng. Vị trí hai hành tinh kia và chiều dài bóng cây thì tính theo số.

- (23/12, bước 2) Nguồn của cảnh là `batch1.mjs`; `to-content.mjs` ghi ra bài, SVG và file chọn ảnh. Sửa cảnh thì sửa ở `batch1.mjs` rồi chạy lại script, không sửa tay trong bài.
- (23/12, bước 2) Khoá mốc trong cảnh có tiền tố `c_` vì khoá phải khác nhau trong cả bài.
- (23/12, bước 2) Sau khi xem ảnh web: dời ba nhãn vào trong ("Dung nham", "Nhìn từ trên xuống", "Đêm"), "Mười hai tháng" rút thành "Các tháng", vẽ rõ nửa tối của Mặt Trăng ở bài nhật thực. 
- (23/12, bước 2) App chỉ đóng sẵn 4 chủ đề, trong đó có `be-mat-trai-dat` (núi lửa). Năm cảnh kia tới máy người dùng khi đưa gói mới lên R2, việc này chờ Duy.
- (23/12, bước 2) Bốn clip tiếng Việt bị bước tự kiểm nghi đọc chưa chuẩn, chưa ai nghe: "Giữa trưa, cái gì làm Mặt Trời tối sầm?", "Lên cao, nó lạnh đi. Nhiều giọt li ti tụ thành mây.", "Nó đẩy lên, như kem đánh răng trong tuýp.", "Dung nham nóng từ đâu mà ra?".

- (23/12, bước 2) Gói cuối: `b65d842460d5` (phẳng), `5b1ac18b339a` (tách). Khác gói web đã chạy đủ 15/15 (`7f51ac923e7c`) đúng một câu: lời đoán sai của bài nhật thực, đã xem lại trên iPhone 16.
- (23/12, bước 2) Cảnh tự chạy trên iPhone lộ lỗi mà ảnh ở từng mốc không thấy: mảng bóng che trăng lấn ra khe giữa hai tờ giấy. Từ nay cảnh mới phải xem cả giữa các mốc (`apps/web/e2e/195/between.spec.ts`).

## Thảo luận

### Tester, bước 2 (23/12): PASS có điều kiện

**Đã kiểm.** Đọc 43 ảnh iPhone 16 ở cỡ gốc (không xem lại đủ bộ ảnh web, không chạy simulator hay Chrome). So từng trường `### scene` của 6 bài với gói `content/.build/pack`: 1.666 trường, 0 lệch; đủ hình lớp; 134 clip (67 en, 67 vi) đều có file, `afinfo` đọc được độ dài (không nghe). `validate` 4 chủ đề: 0 lỗi (cảnh báo gồm `scene_image_missing` như cảnh cũ `he-mat-troi/04`, và `md_needs_check`). Diff bài và file chọn ảnh chỉ thêm, 0 dòng xoá; không thấy file bí mật. Log `apps/ios/build/sk195-ui.log`: 6/6 (chỉ bật giảm chuyển động; đoán sai chỉ thử lựa chọn có nhãn dài nhất).

**Lỗi chặn:** không có.

**Lỗi (điều kiện để đóng):**
1. → content-editor, phiên chính. Vòng nước mốc 2: lời "We cannot see vapour / Mắt mình không thấy hơi nước" (`content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/06-vong-tuan-hoan-cua-nuoc.md:604-605`) nhưng hình vẽ hơi nước thành chùm chấm trắng rõ (`design/illustrations/motion-scene/batch1.mjs:272`). Ô Học ngay trước cũng dạy "không nhìn thấy được" (cùng file, dòng 177). Tái hiện: mở bài, đoán, bấm mốc 2. Mong đợi: hơi nước không thấy (giọt mờ dần) hoặc lời nói rõ các chấm chỉ là hình vẽ để dễ theo.
2. → ios-dev, designer. Nhãn trong cảnh quá nhỏ trên iPhone 16: khung 360 u vẽ còn khoảng 209 pt ở trang chạy, nên chữ 11 u còn khoảng 6,4 pt cả EN lẫn VI (trang giải thích 7 đến 8 pt). `MotionSceneCanvas.swift:231`, `ScenePage.swift:591` (cảnh được co tới 180 pt cao). Do bố cục có từ SK-188, không do 6 cảnh, nhưng "Mác-ma", "Phía đông", "Nhìn từ trên xuống" gần như không đọc được với bé. Đề xuất ticket riêng nếu không sửa ở đây (sàn cỡ chữ nhãn khoảng 11 pt).
3. → content-editor. Bóng cây: EN hai lời giải thích không nói "noon" (dòng 228, 230 của `06-bong-doi-theo-gio.md`), VI thì có "Buổi trưa" (229, 231). Câu đúng EN "the shadow stays close" không rõ gần cái gì. Gợi ý: "At noon the Sun is high, so the shadow is short."
4. → content-editor. Lời giải thích sai dùng chung không gỡ một trong hai lựa chọn sai: vòng nước không nhắc "khói" (dòng 278-279), một năm không nhắc "một tháng" (`02-...md:227-228`), ngày đêm không nhắc "mây" (`01-...md:276-277`), nhật thực không nhắc "lặn sớm" (`08-...md:293-294`). Không câu nào sai khoa học.
5. → content-editor. Nhật thực: "không phải tháng nào cũng có" chỉ nằm ở lời khi đoán đúng (`08-...md:291-292`); bé đoán sai thấy nhật thực rồi nguyệt thực trong nửa vòng trăng mà không được nhắc.

**Góp ý:**
- Trang giải thích dài (nhật thực, núi lửa đoán sai) cuộn làm mất dòng EN của nhãn trục và "5/5", còn trơ dòng VI. Rút `explanation_wrong` (EN 4 dòng).
- Bóng cây: thấy đường nối dọc giữa hai tờ đất ngay dưới gốc (`batch1.mjs:205`).
- Nhật thực, kéo thanh quanh t 5,2 đến 6,8: ô đêm hiện dần trăng tròn khi sơ đồ trên đang ở bán nguyệt (`batch1.mjs:174`).
- Một năm: hình quay 12 vòng, quiz q5 dạy khoảng 365 vòng (đã ghi là cố ý).
- Núi lửa: "Chính giữa Trái Đất" cũng là "sâu dưới mặt đất"; có thể đổi đáp án đúng thành "ngay dưới núi lửa".
- Chữ: "ngôi nhà vàng" trong hình là nhà trắng mái vàng ("ngôi nhà mái vàng"); "Dòng sông đưa nó về lại biển" nên là "đưa nó trở về biển".
- Hai dòng `[CẦN KIỂM]` mới trong cảnh (`01-...md:280`, `08-...md:297`): chuyên môn duyệt trước khi phát hành.

**Chưa kiểm:** chuyển động thật khi không bật giảm chuyển động; nghe clip (kể cả 4 clip VI bị nghi); iPad; VoiceOver; `check-pack` (tôi dừng sau 90 giây vì quá giới hạn thời gian) và `check-bundle`.

### Trả lời tester (phiên chính, 23/12)
- **Lỗi 1:** lời mốc 2 nói rõ chấm chỉ là cách vẽ ("shown as dots. Real vapour is invisible"), chấm vẽ mờ hơn; "nắng" chuyển sang mốc 1.
- **Lỗi 2:** tách ra [SK-196](SK-196-ios-scene-label-size.md), vì là bố cục chung từ SK-188 và cả 9 cảnh cùng bị.
- **Lỗi 3, 4, 5:** đã sửa lời. Lời đoán sai của mỗi cảnh nay nhắc tới cả hai lựa chọn sai; nhật thực đoán sai có thêm "Eclipses are rare" (vòng 2: nói rõ cái gì hiếm).
- **Góp ý đã làm:** rút lời giải thích của nhật thực và núi lửa; bỏ đường nối dưới gốc cây; trăng tròn hiện muộn hơn, sát lúc trăng tới chỗ đó; đáp án núi lửa thành "Bên dưới núi lửa"; "trở về biển".
- **Giữ nguyên:** "ngôi nhà vàng", vì ô Tự quay của chính bài đó đã gọi vậy.

### Tester, vòng 2 (23/12): PASS có điều kiện (còn một câu)

Chỉ kiểm chỗ đã đổi, gói `7f51ac923e7c`.

**Đã chạy:**
- So 6 cảnh trong gói với `.md`: 0 chỗ lệch, không thiếu ảnh hay lời đọc; 134 clip (67 EN, 67 VI) đều đo được độ dài.
- `content-cli validate` 4 chủ đề: 0 lỗi. `git diff content`: 0 dòng bị xoá.
- Xem ảnh `ios-195b`, `ios-195c` và các khung tự chạy của nhật thực, vòng nước.

**Đạt:** lỗi 1 (lời mốc 2, chấm mờ hơn), lỗi 3, lỗi 4, lỗi 5. Trăng tròn hiện muộn đúng; các khung chụp được không thấy mảng tối lấn ra khe giữa hai tờ giấy; đáp án "Bên dưới núi lửa" khớp nhãn và lời giải thích; trang giải thích nhật thực, núi lửa, vòng nước không còn bị cắt. Lỗi 2 chuyển SK-196.

**Lỗi nhẹ (điều kiện để đóng):**
1. → content-editor, phiên chính. `content/discoverer/he-mat-troi/08-nhat-thuc-va-nguyet-thuc.md:293-294`. Tái hiện: ở bài nhật thực đoán sai, chạy tới mốc cuối (`ios-195c/sk195-real-eclipse-last-readable.png`). Thực tế: "It is the Moon, not sunset or Earth's shadow. It is rare." Chữ "It" thứ hai đọc ra là Mặt Trăng hiếm; VI "Hiếm khi mới có" thiếu chủ ngữ, "trời lặn" không tự nhiên. Mong đợi: nói rõ cái gì hiếm, ví dụ "Eclipses are rare." / "Không phải Mặt Trời lặn hay bóng Trái Đất" và "Nhật thực hiếm khi xảy ra." (cần dựng lại clip của câu này).

**Góp ý (không chặn):**
- Bóng cây: phóng to vẫn còn vệt dọc rất mờ giữa hai tờ đất dưới gốc, và hình bóng đoán có mép cắt thẳng ở đó (`ios-195b/sk195-real-shadow-02-cue2.png`).
- Nguyệt thực: đĩa tối che trăng hơi khác màu nền nên thấy được viền tròn mờ (`ios-195c/sk195-run-eclipse-13.png`, `-14.png`).
- SK-196 đủ để làm (liên kết đúng). Nên thêm: cỡ tối thiểu đo ở trang chạy, lúc cảnh nhỏ nhất.
- Mục "Trả lời tester" còn ghi nhật thực đoán sai có "không phải tháng nào cũng có"; câu đã rút thành "It is rare".

**Chưa kiểm:** lời đoán sai của ngày đêm và một năm trên màn hình (ảnh iOS chọn đáp án đúng; mới kiểm chữ và clip trong gói); nghe clip; iPad; VoiceOver; web; `check-pack` (phiên chính đang chạy).
