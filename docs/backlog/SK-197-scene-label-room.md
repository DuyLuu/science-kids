# SK-197 · Cảnh động: nền dưới nhãn đủ đậm, "Trời ngày" không chạm Mặt Trời, lời giải thích Mặt Trăng gọn lại

Trạng thái: done (23/12, tester PASS có điều kiện: chưa có người nghe hai clip mới, chưa thử iPad, VoiceOver thật, iPhone cỡ khác, Safari) · Ngày: 2026-12-23 · Phụ trách: designer (hình và toạ độ trong 3 bài), content-editor (một lời giải thích) → dev (giọng đọc, dựng gói) · Tester: tester
Nguồn: designer làm [SK-196](SK-196-ios-scene-label-size.md) (23/12)

## Mục tiêu
Bé đọc rõ mọi nhãn trong cảnh, kể cả ở màn nhỏ hoặc ngoài trời sáng.

## Hiện trạng
- "East / Phía đông", "West / Phía tây" (bóng cây theo giờ) và "At the house / Ở ngôi nhà vàng" (ngày và đêm) nằm trên cỏ xanh: chữ `giay` chỉ 3,5:1, cần 4,5:1 vì chữ nhỏ.
- "Day sky / Trời ngày" (nhật thực): khe với Mặt Trời hẹp ở 13 u; ở 17 u (web điện thoại nằm ngang) chữ chạm vành Mặt Trời.
- Cảnh Mặt Trăng, lời giải thích khi đoán sai (`04-mat-trang-trang-tron-trang-khuyet.md`, `predict.explanation_wrong`): dài nhất trong 9 cảnh, EN 4 dòng và VI 4 dòng trên iPhone 16, nên thanh kéo bị che một nửa (thấy 26,7 trên 44 pt; tester SK-196).

## Phạm vi / Ngoài phạm vi
- Trong: màu hoặc hình của mảng cỏ dưới chữ; toạ độ nhãn hoặc Mặt Trời trong ô "Trời ngày". Nếu dời Mặt Trời thì dời cùng mọi lớp đi với nó (đĩa che, nhật hoa).
- Trong: rút `predict.explanation_wrong` của cảnh Mặt Trăng cho mỗi thứ tiếng còn tối đa 3 dòng (cột chữ 266 pt); vẫn gạt cả hai ý sai (bóng Trái Đất, mây) và nhắc lại ý đúng; sinh lại giọng đọc cho lời đó.
- Ngoài: hợp đồng `motion_scene`, lời đọc khác, cỡ chữ (đã chốt ở SK-196).

## Tiêu chí nghiệm thu
- [x] Ba nhãn trên cỏ đạt ≥ 4,5:1 ở mọi mốc, kể cả khi trời tối dần.
- [x] "Trời ngày" cách vành Mặt Trời ở 13 u và không đè ở 17 u, mọi mốc và giữa các mốc.
- [x] Bóng cây vẫn thấy rõ trên cỏ; ba cảnh vẫn đúng khoa học (xem lại từng mốc và giữa mốc).
- [x] iPhone 16, song ngữ, đoán sai: thanh kéo và ba nút hiện đủ ở trang giải thích của cả 9 cảnh, không phải cuộn (thêm vào UI test gói thật).
- [x] Gói mới: `validate` và check-pack 0 lỗi; `e2e/195` đạt; web và iOS cùng một gói.

## Phụ thuộc
SK-196. Không dựng gói khi ios-dev đang build hoặc test.

## Quyết định đã ghi
- (23/12, content-editor, nháp AI) Rút `predict.explanation_wrong` của cảnh Mặt Trăng.
  - Cũ, EN: "Not quite, and that is fine. Watch it again. A shadow or a cloud is not the reason. We see more or less of the lit half."
  - Cũ, VI: "Chưa đúng, không sao. Mình xem lại nhé. Không phải bóng hay mây đâu. Ta thấy nửa sáng của trăng lúc nhiều, lúc ít."
  - Mới, EN (96 ký tự): "Not quite, and that is fine. It is not a shadow or a cloud. We see more or less of the lit half."
  - Mới, VI (96 ký tự): "Chưa đúng, không sao. Không phải bóng hay mây đâu. Ta thấy nửa sáng của trăng lúc nhiều, lúc ít."
  - Lý do: lời cũ bốn dòng mỗi thứ tiếng, đẩy thanh kéo khuất dưới hình. Bỏ câu mời xem lại (nút ◀ và thanh kéo vẫn ở đó). Vẫn gạt cả hai ý sai và nhắc ý đúng. Giữ câu trọn nghĩa: EN không dùng "No shadow, no cloud" (cụt, bé dễ hiểu là trong hình không có bóng, không có mây); VI giữ "của trăng".
  - Số dòng: phiên chính đối chiếu ảnh iPhone 16, một dòng chứa được khoảng 38 ký tự, nên mỗi câu vào ba dòng; câu mới chưa đo trên máy. → dev sinh lại giọng đọc; → tester đo.
- (23/12, designer) Phần hình và toạ độ của ba cảnh, sửa ở `design/illustrations/motion-scene/batch1.mjs`, đưa ra bằng `to-content.mjs`. Lời đọc và mốc không đổi.
  - **Bóng cây, ngày và đêm:** thêm bờ đất sẫm (`rockDark`, pha `nau_dat` và `than_tre`) ở mép dưới tờ cỏ, mép trên y khoảng 255. Cỏ, màu bóng và cây giữ nguyên, bóng vẫn nằm trọn trên cỏ. Dải bóng và bóng gốc cây dời lên 5 u (y 248 → 243). Bờ đất vẽ trọn bề ngang trong hai nửa che, nên không có đường nối ở giữa. Không chọn cách làm sẫm cả cỏ (bóng khó thấy) hay cỏ sẫm ở mép (lẫn với màu bóng).
  - **Ngày và đêm:** một ngôi sao ở ô trái dời từ y 274 lên 232; ở 17 u nó nằm sau chữ "Seen from above" (1,49:1, nay 14,6:1).
  - **Nhật thực:** Mặt Trời dời từ (92, 238) sang (104, 250); đĩa che đi từ +45 thay +50 (để không lấn ra ngoài ô) tới −50; nhật hoa đi cùng. Ba lớp trăng ở ô đêm hạ từ y 238 xuống 250 cho hai ô ngang hàng.
  - **Nhật thực:** nhãn "Trời ngày" ẩn đúng lúc nhật hoa hiện (mờ đi ở t 1,6–1,75, hiện lại ở 2,35–2,5; trước là 1,7–1,85 và 2,2–2,4). Ở 17 u nhật hoa rộng hơn khoảng trống còn lại, nên không để hai thứ cùng hiện.
  - Mặt Trời chỉ dời được 12 u ngang: đĩa che phải đi trọn từ ngoài vành này sang ngoài vành kia mà không ra khỏi ô rộng 170 u.

**Đo tương phản** (điểm ảnh thật dưới nét chữ, dựng từ SVG nguồn, phông Be Vietnam Pro, mỗi nhãn lấy điểm xấu nhất, 241 giá trị t cộng các mốc; trước → sau)

| Nhãn (13 u) | Mốc 1 | Mốc 2 | Mốc 3 | Mốc 4 | Mốc 5 | Nhỏ nhất, mọi t |
|---|---|---|---|---|---|---|
| East / Phía đông | 4,69 → 9,04 | 3,55 → 7,88 | 3,55 → 7,88 | 3,55 → 7,88 | 7,37 → 11,24 | 3,55 → 7,88 |
| West / Phía tây | 4,69 → 9,04 | 3,55 → 7,88 | 3,55 → 7,88 | 3,55 → 7,88 | 7,37 → 11,24 | 3,55 → 7,88 |
| At the house / Ở ngôi nhà vàng | 5,81 → 10,11 | 3,55 → 7,88 | 5,81 → 10,11 | 11,12 → 13,22 | 5,81 → 10,11 | 3,55 → 7,88 |
| Day sky / Trời ngày | 4,90 → 4,90 | ẩn → ẩn | 4,90 → 4,90 | 4,90 → 4,90 | 4,90 → 4,90 | 4,86 → 4,90 |

- Ở 17 u các số sau khi sửa là: Phía đông, Phía tây 7,88; Ở ngôi nhà vàng 7,88; Trời ngày 4,86.
- "Trời ngày" tính lúc nhãn hiện rõ. Trước khi sửa, lúc đang mờ dần trên nền nhật hoa thấp nhất 2,20.
- Khoảng cách từ nét chữ "Day sky / Trời ngày" tới vành Mặt Trời: 13 u từ 3,4 u lên **20,3 u**; 17 u từ đè 10,9 u thành **hở 5,5 u**. Không có lúc nào nhãn và nhật hoa cùng hiện.
- Kiểm: `validate` ba bài 0 lỗi (cảnh báo `scene_image_missing` như trước vì chưa dựng gói). Xem ảnh ba cảnh ở từng mốc và giữa các mốc ở 264, 273 (13 u) và 240 px (17 u).
- Còn lại cho dev: `images fetch` và `build` để gói mới lấy 7 SVG đã đổi; tester chạy `e2e/195`, check-pack và iPhone.

## Dựng gói (dev, 23/12)

- **Mã gói mới:** phẳng `5cb80af4d78c` (trước `b65d842460d5`), tách `896f767691e9` (trước `5b1ac18b339a`; `bundle/` và `remote/` cùng manifest). 34 chủ đề, 55.204 asset. Chủ đề đổi phiên bản: `he-mat-troi` `82419ce24e00` → `f2d6054bfde8`, `anh-sang-bong-va-cau-vong` `edc476926073` → `c97e7a66927c`.
- **Sao lưu gói cũ:** `content/.build/pack-before-sk197`, `content/.build/pack-split-before-sk197`.
- **Clip sinh mới:** 1 EN (`a32abd8a…caf` trong gói), 1 VI (`2657928d…caf`), đúng lời `explanation_wrong` của cảnh Mặt Trăng. `refresh` chế độ chỉ dùng cache báo thiếu đúng 1 clip EN ở `he-mat-troi` và không thiếu gì ở `anh-sang-bong-va-cau-vong`; 939 clip EN và 931 clip VI còn lại lấy từ cache.
- **Nghe kiểm bằng ASR:** VI, tự kiểm của `tts` (Whisper large-v3-turbo, 2 lượt) khớp từng chữ, không cờ. EN, faster-whisper `small.en` và `base.en` chạy offline đều ra đúng câu. Chưa có người nghe.
- **Hình:** `images fetch` 3 file chọn ảnh, 7 SVG đổi đều OK.
- **Kiểm:** `validate` 2 chủ đề 0 lỗi (52 và 20 cảnh báo); `check-pack` phẳng OK, `check-pack` `pack-split/remote` OK, `check-bundle` 6.563 file 0 lỗi.
- **So với bản sao lưu:** chỉ 4 bài khác. `trai-dat-tu-quay-ngay-va-dem`: 2 hình. `mat-trang-trang-tron-trang-khuyet`: lời EN, VI và 2 clip. `nhat-thuc-va-nguyet-thuc`: 2 hình, toạ độ lớp, track `sun_cover_x` và `lab_day`. `bong-doi-theo-gio`: 3 hình, `y` của 3 lớp. File asset: thêm 9 (7 webp, 2 caf), mất 9 (7 webp, 2 caf). Ngoài ra chỉ có manifest, `pack.json` và `files.json` của 2 chủ đề đổi mã. `bundle/` không thêm, không mất file nào, chỉ manifest đổi (2 chủ đề này tải về, không đóng sẵn).
- **Web:** `npm run content` (33 chủ đề, 228 bài, liên kết 11, xoá 11) và `--verify` 228 bài, 0 thiếu. Không build lại web.
- **Log:** `content/.build/logs/sk197-*.log`, script `sk197-build.sh`.
- **Còn cho tester:** `e2e/195`, iPhone 16, đo số dòng của lời mới.

## Thảo luận

### Designer (23/12)
- → tester: ở 17 u, mốc trăng đỏ, chữ "Night" sát đĩa trăng (hở khoảng 2 u, không đè). Xem lại trên web điện thoại nằm ngang.

**Phiên chính, 23/12.** Đã xem ảnh trước và sau của ba cảnh: duyệt. Vệt sáng mảnh ở mép dưới trong ảnh dựng thô có từ trước lần sửa này; app và web cắt hình theo mép giấy nên không thấy. → tester: xem lại đúng mép dưới trên máy thật, và lúc đĩa che vừa hiện ở nhật thực (t 0,6, vết khuyết 7 u) có bị bật ra đột ngột không.

## Kiểm (tester, 23/12)

**Kết luận: PASS.** Cả 5 tiêu chí đạt trên iPhone 16 (tắt tiếng) và web, cùng gói `5cb80af4d78c`.

| Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|
| Ba nhãn trên đất ≥ 4,5:1 | Đạt | Điểm ảnh iPhone ở mọi mốc: Phía đông/tây 7,87–11,22; Ở ngôi nhà vàng 7,87–13,37. Web mỗi 0,5 t, kể cả lúc trời tối dần (42 ảnh `between`): nhỏ nhất 7,87 |
| "Trời ngày" và Mặt Trời | Đạt | iPhone (13 u): nét chữ cách vành 15,6 pt (khoảng 21 u). Web 17 u (844×390, 740×360), mỗi 0,1 t: khung mực cách 1,3 u, nét chữ thật trên ảnh 740×360 cách 6,3 u; không lúc nào nhãn cùng nhật hoa |
| "Night" và đĩa trăng (câu hỏi của designer) | Đạt | 17 u: không đè, khung mực cách 3,2 u, sát nhưng đọc rõ |
| Bóng cây rõ, ba cảnh đúng khoa học | Đạt (xem bằng mắt) | iPhone từng mốc, web mỗi 0,5 t. Mép dưới không có vệt sáng (chỉ bóng đổ giấy) |
| Thanh kéo và ba nút ở trang giải thích, 9 cảnh | Đạt | `testSK197ExplainedControlsWholeAllScenes`: song ngữ, đoán sai, không cuộn tay; so khung thật với khung vùng cuộn (375,0–687,7 pt). Thanh kéo bắt đầu từ 384,7 (một năm, bóng cây: dư 9,7 pt) tới 411,0 (vòng nước); Mặt Trăng 394,3 |
| Lời Mặt Trăng | Đạt | EN 3 dòng, VI 3 dòng (trước 4 và 4); khung chữ cao 151,0 → 114,3 pt, tờ 212,0 → 175,3 pt |
| Gói và e2e | Đạt | Đọc log dev: `validate` 0 lỗi, check-pack phẳng và remote OK, check-bundle 0 lỗi. `e2e/195` 21/21; `e2e/197` 3/3 |

**Vì sao tin test bắt được lỗi cũ:** `testSK197CheckSeesTheOldMoonCut` chạy đúng phép đo trên gói sao lưu `pack-before-sk197`: app hiện lời cũ ("Watch it again."), thanh kéo ở 357,7–401,7 so với mép 375,0 (thấy 26,7/44 pt), phép đo báo lỗi. Test này tự bỏ qua khi không còn thư mục sao lưu. App dùng gói mới: tờ giải thích trên màn hình chứa đúng lời EN và VI đọc từ gói, có "It is not a shadow or a cloud."

**Đã chạy**
- `xcodebuild test … -only-testing:ScienceKidsUITests/SK188RealPackScenesUITests -only-testing:ScienceKidsUITests/SK195RealPackScenesUITests`: 18/18 (một lượt, gồm 3 test SK-197 mới).
- `PORT=3208 npx playwright test e2e/195 e2e/197 --workers=1`: 23/24. Cái đỏ là spec mới của tôi đo theo khung dòng chữ (gồm cả phần đuôi chữ dưới đường chân) nên báo đè 0,4 u ở 740×360. Đổi sang đo khung mực, chạy lại riêng `e2e/197`: 3/3. Ảnh 740×360 của lượt đầu cũng cho thấy không chạm.
- Không build lại web: `.next-208` không chứa lời bài (trang tải nội dung lúc chạy từ cổng 4100, đang phục vụ `5cb80af4d78c`).

**Góp ý, không chặn**
- → designer: nhật thực t 0,5–0,6, vết khuyết 7 u hiện dần trong khoảng 0,2 giây (video iPhone). Nhìn kỹ thì thấy nó "bật ra", nhỏ; muốn êm hơn thì nới đoạn mờ dần.
- → content-editor, dev: trang giải thích chỉ còn dư 9,7 pt ở cảnh một năm và bóng cây; lời giải thích dài thêm một dòng (22 pt) là thanh kéo lại bị che. Chưa có luật nào trong `validate` chặn; test mới sẽ bắt khi chạy lại.

**Chưa kiểm:** nghe giọng đọc mới (chỉ có ASR của dev); iPad; iPhone cỡ khác; VoiceOver thật; chữ lớn với lời mới; chế độ một ngôn ngữ trên iPhone; Safari.

## Nghiệm thu (phiên chính, 23/12)

- Đã xem ảnh trang giải thích của 9 cảnh trên iPhone 16 (thanh kéo và ba nút hiện đủ, gói cũ để đối chứng thì bị cắt), ảnh nhật thực từng mốc và web nằm ngang; đã đối chiếu số test trong log.
- **Vết khuyết nhật thực hiện trong 0,2 giây:** để vậy. Vết nhỏ (7 u), đúng lúc lời đọc nói Mặt Trăng bắt đầu che.
- **Lời giải thích dài thêm một dòng ở cảnh một năm và bóng cây thì thanh kéo lại bị che:** không thêm luật vào `validate` (số dòng tuỳ phông và máy, luật đếm ký tự dễ báo sai). Ai sửa `explanation_wrong` của một cảnh thì chạy `testSK197ExplainedControlsWholeAllScenes`.
