# SK-208 · Web: kiểm toàn bộ trước khi đưa lên mạng

Trạng thái: done (23/12) · Ngày: 2026-12-22 · Phụ trách: tester (dev sửa lỗi) · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 8; tiêu chí của SK-200 → SK-211; Duy giao 22/12

## Mục tiêu
Biết chắc cả 228 bài chạy trọn trên web và điểm giống app, trước khi mời ai dùng thử.

## Phạm vi
**Được sửa:** `apps/web/e2e/**`, `apps/web/playwright.config.ts` (project cho ba cỡ). Lỗi thì ghi ở Thảo luận kèm bước tái hiện, dev của ticket gốc sửa.

Chạy trên bản đã xuất (`npm run build` + `npm run preview`), Google Chrome có sẵn (`channel: 'chrome'`), headless, `--mute-audio`, chính sách chặn tự phát tiếng bật.

1. **Quét 228 bài** ở 1280 × 720: mở từng bài, đi qua mọi bước bằng `&step=`; bắt lỗi console, yêu cầu hỏng, ảnh không hiện, bước bị bỏ, dạng thiếu renderer. Ra bảng bài × bước.
2. **Trọn luồng như bé thật** ở 390 × 844 (cảm ứng), 820 × 1180 (cảm ứng), 1280 × 640 (chuột): hồ sơ mới → một bài mỗi nhóm tuổi → Thưởng → Thẻ. Chín lượt.
3. **So với iOS:** cùng `attempt_id` và cùng câu trả lời cho ba bài mẫu, điểm, sao, XP và thứ tự lựa chọn bằng kết quả engine Swift (qua test vector hoặc kết quả ghi sẵn).
4. **Bàn phím:** một bài mỗi nhóm tuổi chỉ dùng bàn phím.
5. **Trợ năng:** axe trên mọi màn và mọi dạng câu; phóng chữ 200%; giảm chuyển động.
6. **Mạng và lưu trữ:** mất mạng giữa bài, clip 404, ảnh 404, IndexedDB bị chặn, hai tab cùng mở, tải lại giữa Quiz.
7. **Riêng tư:** ghi mọi yêu cầu mạng của một lượt trọn luồng: chỉ tới app và server nội dung, không cookie, tên bé không xuất hiện trong URL hay yêu cầu nào.
8. **Safari thật** trên máy này: một bài mỗi nhóm tuổi, bằng tay hoặc `safaridriver` nếu đã bật sẵn; ghi phiên bản, dạng audio đã dùng. Không tự bật quyền hệ thống.

## Ngoài phạm vi
Tải nhiều người dùng, iPhone và iPad thật (Duy, `cho-duy.md` 23e), nội dung bài đúng hay sai.

## Tiêu chí nghiệm thu
- [x] Quét 228/228 bài: 0 lỗi console, 0 yêu cầu hỏng, 0 bước bị bỏ ngoài dự kiến. Số bài đọc từ `index.json`, lệch 64 / 97 / 67 thì đỏ.
- [x] Chín lượt trọn luồng xanh.
- [x] Ba bài so với iOS bằng nhau hoàn toàn.
- [x] axe: 0 lỗi mức nghiêm trọng trở lên; chữ 200% không mất nút nào.
- [x] Mục 7: danh sách tên miền trong báo cáo chỉ có app và server nội dung.
- [x] Trang `/home` và một bài: dữ liệu tải lần đầu được ghi lại (KB JS, KB nội dung, thời gian tới lúc bấm được trên máy này) để SK-209 có số nền.
- [x] Tối đa 3 vòng sửa; lỗi còn lại ghi vào `docs/cho-duy.md` hoặc ticket mới, có mức nặng nhẹ. (2 vòng tester; Safari ở `cho-duy.md` 23e, góp ý nhẹ ở Thảo luận)
- [x] README của `apps/web` ghi lệnh chạy lại từng phần.

## Phụ thuộc
SK-203, 204, 205, 206, 207, 210, 211.

## Quyết định đã ghi
- (22/12, pm) Mỗi đợt đã có lượt kiểm riêng; ticket này kiểm phần chỉ thấy được khi ghép đủ, không chạy lại mọi test đơn lẻ nhiều lần.

## Câu hỏi còn mở
Không.

## Thảo luận
- (22/12, phiên chính, từ SK-203) `/credits` từng không hiện dòng nào trong 30 giây ở hai lượt test lúc máy đầy swap, sau đó 9/9 và 25/25 không lặp lại. Nếu gặp lại, xem `error-context.md` là đang tải, báo lỗi mạng hay trang trắng.
- (23/12, phiên chính) Chia hai lượt chạy tuần tự: phần A là mục 1, 2, 3; phần B là mục 4 → 8 và số nền cho SK-209. Việc các ticket trước để lại cho phần B:
  - SK-210: dải báo mất mạng đè dòng tên bài ở màn thấp chữ 200%; `vi_first` 844 × 390 câu cho người lớn bị cắt đáy; thẻ Đọc 1280 × 640 chữ 200% vẫn cuộn trong.
  - SK-210: làm thí nghiệm ở lượt 1 rồi "Làm sau" ở lượt 2 thì bài lại mang nhãn "để dành"; so với `ScientistSession.swift`.
  - SK-211: bước nhảy của thanh kéo cảnh động khi tăng giảm bằng trình đọc màn hình.
- (23/12, tester, phần A: mục 1, 2, 3; gói `17f6051dd2d4`, bản đã xuất, Google Chrome headless tắt tiếng)
  - **Mục 1, quét 228 bài** 1280 × 720, bản xuất debug: 64 / 97 / 67, 2.915 bước (548 Khởi động, 228 Học/Đọc, 228 Chơi, 20 Thí nghiệm, 1.368 Quiz, 67 Câu hỏi mở, 228 Tổng kết, 228 Thưởng), 3.814 màn kể cả trang trong bước, 1.622 s. 0 lỗi console, 0 yêu cầu hỏng, 0 yêu cầu ra ngoài localhost, 0 bước bị engine bỏ, 0 thẻ giữ chỗ, 0 cuộn ngang; 100.185 tệp hình và clip của bài HEAD đều tải được. **1 bước đỏ** (lỗi L1). Bảng: `apps/web/test-results/208-sweep/{sweep.csv,summary.json}`. Quét chạy với "Tự đọc" tắt, nên không kiểm khoá nghe.
  - **Mục 2, chín lượt** bản xuất không debug, `/welcome` → bài → Thưởng → Thẻ → hành trình: 9/9 xanh (9,6 phút). Bài: Explorer `f8d6eae8` (3 cỡ); Discoverer cảnh động `ab69269f` (390, 1280), `b162b1ad` (820); Scientist thí nghiệm `fdf2deba` (390, 1280), `0827b01c` không thí nghiệm (820). Hai cỡ cảm ứng dùng chạm (`tap`) trên Chrome giả lập, không phải máy thật. Lượt chạy đầu 7/9: hai lượt `ab69269f` đỏ do test không cuộn tới bộ thẻ phía dưới; sửa test rồi chạy lại cả chín.
  - **Mục 3, so với iOS:** biên dịch nguyên nguồn `SKKit` (chỉ đọc) thành chương trình Mac Catalyst, chạy `LessonSession` thật, không simulator (`e2e/208/ios/`). Chín lượt ở mục 2 (cùng `attempt_id`, cùng câu trả lời): 55 thứ tự lựa chọn đọc từ DOM, điểm, sao, XP, 54 câu quiz bằng nhau. Thêm: 228 bài × 6 lượt giữa `lesson-engine` và iOS: 1.368 lượt, 8.544 thứ tự, 8.208 câu quiz, **0 lệch** (tự kiểm: đổi `attempt_id` phía Swift thì báo lệch). Không phủ: giao diện iOS, ván Chơi (chỉ đưa cờ đã chơi xong), chuỗi ngày.
  - **Chặn:** không có.
  - **Lỗi L1** (nội dung, đã ở `cho-duy.md` mục 4; → pm): bài `547449b6` (Discoverer, *Các châu lục và đại dương*), Học trang 5/6, ô "Việt Nam" không có hình; web hiện "Hình chưa hiện được" như thể mạng lỗi. Tái hiện: `/lesson/?id=547449b6-09ca-4800-82fd-3c943a13c8ba&step=learn` (bản debug), bấm mũi tên tới trang 5; thấy ở 1280 × 720. Mong đợi: có bản đồ (nguồn nhà nước, đủ Hoàng Sa, Trường Sa) hoặc ô không báo lỗi. Nguyên nhân: gói không có `asset` cho `learn[0].groups[4].image`; `src/ui/content-picture.tsx` dùng chung một câu cho thiếu hình và tải hỏng. Đây là hình nội dung duy nhất thiếu trong 228 bài.
  - **Góp ý G1** (→ dev, designer): từ Thưởng bấm "Xem thẻ", trang Bộ thẻ mở ở đầu; thẻ vừa nhận có thể nằm dưới và chưa được dựng (`ab69269f` ở 390 × 844: màn thứ 3). Bé thấy toàn ô "?". `src/features/collection/cards.tsx`. Chưa so với iOS.
  - **Góp ý G2** (→ content-editor, ios-dev): bộ thẻ `living_things` (Explorer, *Sinh vật sống ở đâu?*) không có khoá `collectible.set.living_things` trong `Localizable.xcstrings`, nên tiêu đề chỉ là "Thẻ" (web; iOS đọc cùng bảng chữ).
  - **Chạy lại** (từ `apps/web`):
    ```sh
    SK_DIST_DIR=.next-208 NEXT_PUBLIC_SK_DEBUG=1 npm run build && PORT=3208 SK_DIST_DIR=.next-208 npm run preview   # cửa sổ riêng
    SK_SWEEP=1 PORT=3208 npx playwright test e2e/208/sweep-all.spec.ts --workers=1 --reporter=line --output=test-results/208-tmp
    SK_DIST_DIR=.next-208r npm run build && PORT=3209 SK_DIST_DIR=.next-208r npm run preview                        # tắt 3208 trước
    PORT=3209 npx playwright test e2e/208/full-lesson.spec.ts --workers=1 --reporter=line --output=test-results/208-tmp
    e2e/208/ios/build.sh /tmp/sk208-ios
    node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk
    node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk --records test-results/208-full
    ```
- (23/12, phiên chính) Xử lý ba chỗ của phần A:
  - **L1:** ô chưa có hình trong gói vẽ mảnh giấy trống, không còn câu "Hình chưa hiện được" (iOS vẽ `PlaceholderArt`). Câu đó chỉ dành cho hình tải hỏng. Bản đồ vẫn chờ Duy (`cho-duy.md` mục 4). Lượt quét ghi bài này là ngoại lệ có tên; ô thiếu hình ở bài khác vẫn đỏ.
  - **G1:** từ Thưởng, trang Bộ thẻ mở đúng tại thẻ vừa nhận (`/cards/?new=<id bài>`). iOS chưa có, đề xuất cho ios-dev.
  - **G2:** thêm khoá `collectible.set.living_things` ("Living things cards" · "Thẻ sinh vật", chữ đã đề xuất ở SK-046) vào `Localizable.xcstrings` và bảng chữ web. App iOS nhận ở lần build sau, chưa chạy thử trên iOS.
- (23/12, phiên chính, đọc mã) Nhãn "để dành" sau khi bấm "Làm sau" ở lượt 2: web giống iOS. Cả hai chỉ nhìn cờ `experiment_done` của lượt đang học (`ScientistSession.swift:130`, `session.ts:404`), nên bài đã làm thí nghiệm ở lượt 1 vẫn mang nhãn nếu lượt 2 để lại. Giữ nguyên; phần B không cần kiểm lại.
  - Chạy sau khi sửa: chín lượt trọn luồng trên bản xuất không debug 9/9 (thẻ mới phải nằm trọn trên màn hình khi trang mở); `e2e/207` + `e2e/200/ui` + `e2e/208/missing-picture` đạt; web 113/113. Chưa chạy lại lượt quét 228 bài sau khi sửa; phần B quét lại bài `547449b6`.
- (23/12, tester, phần B: mục 4 → 8 và số nền; gói `17f6051dd2d4`, bản đã xuất, Google Chrome headless tắt tiếng. Kết luận: **chưa PASS**)
  - **Mục 4, bàn phím** (không debug): ba lượt `/welcome` → Thẻ xong (`f8d6eae8`, `ab69269f`, `fdf2deba`), không bẫy Tab, mọi điểm tiêu điểm đều thấy (102 / 143 / 178). Tiêu điểm rơi về `body` 8 / 10 / 8 chỗ (L3).
  - **Mục 5:** 136 màn × 2 cỡ (390×844, 1280×640) chạy axe; mức serious chỉ có `label-content-name-mismatch` (L1), không có critical. Chữ 200%: một nút bị che (L2). Giảm chuyển động: đi trọn bài, còn một animation (L4). Cây trợ năng: nút và thanh kéo đều có tên, `aria-valuetext` là câu của mốc; phím mũi tên nhảy từng mốc.
  - **Mục 6:** clip 404, ảnh 404, IndexedDB bị chặn, hai tab (1 bản ghi), tải lại giữa Quiz (XP một lần), server nội dung chết, mất mạng rồi có lại: đạt.
  - **Mục 7:** 452 / 500 / 506 yêu cầu, chỉ `localhost:3209` và `localhost:4100`, chỉ GET và HEAD, không thân, không cookie, không WebSocket; tên bé không có trong URL, header, thân. Trên máy chỉ có IndexedDB `science-kids` (profile, records, in_progress, settings, words, hints, experiments); localStorage, sessionStorage, cookie, Cache Storage, service worker đều trống; ngoài ra là cache HTTP của trình duyệt.
  - **Mục 8, Safari:** chưa kiểm được, "Allow Remote Automation" chưa bật. Không đổi cài đặt.
  - **Số nền SK-209** (tới lúc bấm được; KB là byte chưa nén, preview không nén):

    | Trang | Yêu cầu | Tổng KB (gzip ước) | JS | CSS | Font | Nội dung JSON | Hình | Tiếng | ms máy này / 10 Mbps / 1,6 Mbps |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | `/welcome` | 23 | 1447 (793) | 663 | 157 | 528 | 75 | 14 | 0 | 30 / 795 / 4650 |
    | `/home` | 68 | 1663 (908) | 748 | 164 | 528 | 75 | 99 | 0 | 38 / 1131 / 6897 |
    | bài `f8d6eae8` | 38 | 1958 (1107) | 815 | 182 | 528 | 179 | 200 | 44 | 38 / 1234 / 7191 |
    | bài `ab69269f` | 39 | 1854 (988) | 815 | 182 | 528 | 204 | 36 | 80 | 40 / 1277 / 7441 |
    | bài `fdf2deba` | 34 | 1721 (852) | 815 | 182 | 398 | 209 | 19 | 88 | 41 / 1277 / 7463 |

    Cả bài (từ hành trình tới Thưởng): Explorer 4833 KB, Discoverer 4737 KB, Scientist 4710 KB (tiếng 1,4–2,2 MB).
    Bản xuất app: 182 tệp, 3,1 MB trên đĩa, tệp lớn nhất 230 KB (JS). `.content/v1`: 293 tệp, 32 MB, lớn nhất `credits.json` 2,4 MB. `.content/assets`: 100.283 tệp, khoảng 738 MB (ogg 293, caf 289, webp 155), lớn nhất 292 KB.
  - **Việc cũ:** dải mất mạng đè tên bài còn (L5); câu người lớn `vi_first` 844×390 không bị cắt, cuộn trang là thấy; thẻ Đọc 1280×640 chữ 200% không còn cuộn trong; nút loa ở Thưởng 1023×768 nằm trong màn đầu; thanh kéo `step="any"`: trình đọc màn hình thật chưa kiểm (`stepUp()` ném `InvalidStateError`).
  - **Bài `547449b6`:** quét lại 1/1, 12 bước, 0 lỗi.
  - **L1** (→ dev): `aria-label` không chứa chữ đang thấy: chặng ở `/home` (`home/journey-map.tsx:167`), dòng bài ở `/topic` (`topic/index.tsx:197`), nút START (`lesson/start-screen.tsx:82`), nút giỏ ở Chơi (`play/basket.tsx:49`).
  - **L2** (→ dev): `f8d6eae8` bước Chơi, 1280×640, chữ 200%: giỏ đè câu tiếng Việt và nút loa VI (`play/play.module.css`, lưới `.sort`).
  - **L3** (→ dev): tiêu điểm về `body` khi vào bước đầu, `learn → play`, `play → experiment`, lật trang Học 4 → 5 → 6 của `ab69269f`; cả khi đổi trang (welcome → home, home → topic, tab, cài đặt).
  - **L4** (→ dev): giảm chuyển động mà thanh dưới mũi tên vẫn chạy (`lesson/parts.module.css:83`, `.fill` nằm ngoài `prefers-reduced-motion: no-preference`; iOS chỉ hiện ô đầy).
  - **L5** (→ dev): chữ 200%, mất mạng giữa bài, dải báo đè tên bài ở 844×390 (189×10 px) và 667×375 (301×24 px) (`lesson/lesson.module.css:62`).
  - **Góp ý:** hình hỏng lúc mất mạng không tự tải lại khi có mạng (lật trang đi về thì được); mất mạng bấm về danh sách ra trang lỗi của trình duyệt (service worker ngoài phạm vi); hình 404 ở lựa chọn câu hỏi chỉ hiện "The picture did not load", không có mô tả, không có tiếng Việt khi chế độ song ngữ; axe mức moderate (`<main>` lồng nhau ở màn mất server, thứ tự heading ở Nguồn hình, màn câu hỏi không có h1); SK-209 lưu ý 100.000 tệp khi chọn hosting.
- (23/12, phiên chính, vòng sửa 1 của phần B; gói `173d488466f4`)
  - **Ảnh ô Việt Nam:** Duy chốt "Thay bằng ảnh phong cảnh". Ô dùng ảnh vịnh Kỳ Co, Nhơn Lý, Quy Nhơn (phạm vi công cộng, đã có trong kho). Không còn bài nào thiếu hình, nên lượt quét bỏ ngoại lệ có tên. Hai chủ đề `da-va-dat` và `he-mat-troi` cũng đổi phiên bản vì dùng chung ảnh này: nay xuất cỡ 800 thay cho 640, nội dung khác không đổi.
  - **L1:** tên đọc của chặng, dòng bài, nút Bắt đầu và giỏ chứa đúng chữ đang hiện, để người dùng điều khiển bằng giọng nói gọi được. Số "1/3" trên giỏ do CSS in, vì tên đã có "Giỏ 1 trên 3".
  - **L2:** hàng giỏ cao tối thiểu bằng nội dung, chữ 200% thì bước Chơi cuộn thay vì đè nhau.
  - **L3:** dùng bàn phím thì đổi bước hay lật trang Học đưa tiêu điểm vào nút đi tiếp (trang cảnh động: ô đoán trước); đổi trang đưa tiêu điểm về tiêu đề (`features/nav/route-focus.tsx`). Dùng chuột hay chạm thì không đổi gì.
  - **L4:** thanh dưới mũi tên chỉ chạy khi máy không bật giảm chuyển động.
  - **L5:** dải báo mất mạng ở màn thấp nằm trong lề trên; chữ to hơn lề thì nó đẩy đầu bài xuống, không đè.
  - **Góp ý đã làm:** hình hỏng vì mất mạng tự tải lại khi có mạng.
  - **Góp ý để lại (nhẹ):** mất mạng mà rời bài thì gặp trang lỗi của trình duyệt (cần service worker, ngoài phạm vi); axe mức moderate; `stepUp()` ở thanh kéo. Hình 404 ở lựa chọn không mô tả vì chữ của lựa chọn in ngay bên dưới.
  - **Tìm thêm khi chạy lại:** trang Đọc trượt vào làm trang điện thoại rộng thêm 16 px trong khoảng 70 ms; khung bài cắt phần thừa. Test kéo thẻ `e2e/206` mở lại trang trước khi lưu xong; test nay chờ lưu.
  - **Đã chạy** (bản xuất, tuần tự): `a11y` 5/5; `network` 7/7; `leftovers` + `missing-picture` 8/8; bàn phím không debug 3/3, tiêu điểm rơi về `body` 0/0/0; giảm chuyển động 2/2; bộ cũ 203–211 386/388, hai lỗi còn lại đã sửa và chạy lại đạt; web 113/113; `check-pack` OK. Quét lại 228 bài: giao tester vòng 2.
- (23/12, tester, phần B vòng 2; gói `173d488466f4`. Kết luận: **PASS có điều kiện**)
  - Quét lại 228 bài (debug, bỏ ngoại lệ): 64 / 97 / 67, 2.915 bước, 3.814 màn, 0 bước lỗi, 0 hình thiếu, 1.603 s.
  - **L1:** `a11y` chạy lại 5/5, 136 màn × 2 cỡ, 0 lỗi axe serious hay critical. Tên đọc ở `bilingual`, `vi_first`, `en_first` đều chứa chữ đang hiện. **L2:** Chơi 1280×640 và 1024×640 chữ 200%, ba nhóm tuổi, không nút nào bị che. **L3:** bàn phím Discoverer 0 lần rơi về `body`; đổi trang bằng chuột không nhảy tiêu điểm; Back/Forward và tab đưa về tiêu đề. **L4:** giảm chuyển động 2/2. **L5:** 36 ca (844×390, 667×375, 320×568; 100% và 200%; ba nhóm tuổi) không đè gì.
  - Cảnh động ở 390×844 và 320×568 chữ 200%: cảnh vẫn ghim khi cuộn sau khi thêm `overflow-x: clip`.
  - **Còn lại, nhẹ 1** (→ dev; theo đọc mã là có từ trước vòng sửa): tắt tự đọc, giữ Enter ở mũi tên trang Học thì lật liền nhiều trang (`f8d6eae8` trang 1 → 5 → Chơi; `ab69269f` trang 1 → 5, dừng ở ô đoán). `NextButton` ở `learn.tsx` chưa bỏ qua `event.repeat`. Bắt đầu, Khởi động, Quiz, Đọc, chặng 1 thí nghiệm không nhảy hai bước.
  - **Còn lại, nhẹ 2** (→ dev; `learn.module.css`/`scene` không đổi ở vòng này): trang cảnh động `ab69269f` ở máy rộng 320, mũi tên đi tiếp bị ép còn 34 px (chữ 100%) và 11 px (200%); ở 390 là 104 / 81 px. Trang Học thường không bị.
  - **Góp ý:** nội dung chậm quá 3 giây thì `RouteFocus` bỏ, tiêu điểm ở `body` (2 giây thì được); tên nút Bắt đầu lặp chữ ("Start Bắt đầu. Start the lesson: …", "Bắt đầu. Bắt đầu bài: …"); dòng bài đọc dấu "~" thay cho "Khoảng".
  - **Chưa kiểm:** Safari, Firefox, máy cảm ứng, trình đọc màn hình thật; giữ Enter ở các chặng thí nghiệm sau chặng 1.
  - Test thêm: `e2e/208/round2.spec.ts`. Test `b) giữ Enter` còn đỏ cho tới khi sửa "nhẹ 1".
- (23/12, phiên chính, sửa hai lỗi nhẹ của vòng 2)
  - **Nhẹ 1:** trang Học bỏ qua phím bị giữ (Enter, mũi tên trái phải): một lần nhấn lật đúng một trang. `round2` mục b xanh ở cả ba nhóm tuổi.
  - **Nhẹ 2:** luật đặt bề rộng tối thiểu cho mũi tên ở trang cảnh trúng nhầm dòng chữ cho trình đọc màn hình đứng sau nút. Nay mũi tên rộng tối thiểu bằng vùng chạm cộng 16 px; máy rộng 320 thì nó xuống hàng riêng, từ 390 vẫn một hàng như cũ. `e2e/211` thêm hai cỡ 320 × 568 (chữ 100% và 200%).
  - **Để lại (nhẹ):** nội dung chậm quá 3 giây thì tiêu điểm bàn phím không về tiêu đề; tên nút Bắt đầu lặp chữ; dấu "~" trong dòng bài.
  - **Đã chạy lại:** `round2` mục b 1/1; `e2e/211` + `204/learn` + `leftovers` + `missing-picture` 65/65; web 113/113. Lượt quét 228 bài là trước hai sửa này, không quét lại.
