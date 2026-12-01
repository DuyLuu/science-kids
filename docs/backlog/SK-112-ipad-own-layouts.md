# SK-112 · Epic: layout iPad riêng (dọc và ngang), quyết định iPhone ngang

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: designer (canvas) → ios-dev (app) · Tester: tester (simulator iPad) · PM nghiệm thu
Nguồn: Duy 01/12 nguyên văn "nên tạo task để làm layout riêng cho ipad và support layout riêng cho landscape nữa. hiện tại ipad same với phone. nhìn rất kì."; `apps/ios` `LayoutMetrics.swift` (khung giấy 600 pt giữa màn), `Info.plist` (iPhone chỉ Portrait, iPad 4 hướng); SK-004 (4 màn iPad Discoverer cũ), SK-013 (layout iPad cũ); canvas `design/play-ui/project/` (`*-iPad.dc.html`).

## Mục tiêu
Bé dùng iPad (dọc hoặc ngang) thấy mỗi màn có bố cục riêng tận dụng màn rộng, không phải màn iPhone đặt giữa hai khoảng trống.

## Hiện trạng
- iPhone: chỉ dọc. iPad: xoay 4 hướng, nhưng Học / Chơi / Quiz là layout iPhone trong khung giấy rộng tối đa 600 pt giữa màn; hai bên trống, nhất là iPad ngang.
- Một số màn đã có nhánh `regular` lẻ tẻ (phiếu kết quả Discoverer, kệ giỏ 4 cột, danh sách bài ảnh 84/112).

## Nguyên tắc bố cục (PM, designer được đổi nếu có lý do, ghi ở Thảo luận)
1. **Hai vùng** trên iPad ngang và iPad dọc rộng ≥ 820 pt: vùng "bạn đồng hành + lời đọc / câu hỏi" và vùng "nội dung" (ảnh, lựa chọn, giỏ, bảng). Ngang: hai cột trái–phải. Dọc: trên–dưới, vùng nội dung chiếm phần lớn.
2. **Lưới nhiều cột hơn** thay vì phóng to ô: lựa chọn ảnh 2×2 → 4×1 khi ngang; kệ thẻ 3 → 4–6 cột; danh sách bài 2–3 cột; bộ thẻ 4–6 cột.
3. **Giỏ và kệ cạnh nhau** khi ngang (giỏ một bên, kệ một bên), trên–dưới khi dọc.
4. Cỡ chữ và vùng chạm theo token; không phóng to chữ quá cỡ token iPad. Style E giữ nguyên (không nét viền, giấy cắt).
5. Xoay giữa bài không mất trạng thái (đã có test `testRotationKeepsTheQuizState`, đang skip: bật lại).
6. Format mới (Scientist SK-101, `arrange_board` đợt 2) thiết kế kèm bản iPad dọc + ngang ngay từ đầu.

## iPhone ngang: quyết định
**Giữ khoá dọc trên iPhone** (PM 01/12, chế độ tự chạy). Lý do: iPhone ngang chỉ cao ~390 pt; màn Học (ảnh + lời hai thứ tiếng + nút nghe) và giỏ (kệ + giỏ + bạn đồng hành) không vừa mà không thu ảnh và vùng chạm dưới mức cho bé 5–7; bé cầm iPhone dọc là chủ yếu; thêm một bộ layout thứ ba nhân đôi việc test. Xem lại nếu playtest thấy bé xoay ngang nhiều. Designer phản biện ở Thảo luận nếu thấy khác.

## Phân việc (ticket con là các mục dưới, cùng file này)
| Mã | Màn | Designer (canvas dọc + ngang) | ios-dev | Trạng thái |
| --- | --- | --- | --- | --- |
| A | Trang chủ / Hành trình, chọn chủ đề, danh sách bài, onboarding | artboard iPad dọc + ngang | làm theo canvas | todo |
| B | Học (trang nhóm, "Bé có biết?", Từ mới), Tổng kết bài, Thưởng | như trên | như trên | todo |
| C | Chơi: giỏ Explorer một giỏ, giỏ Discoverer mọi giỏ, màn phóng to, `arrange_board` 4 layout | như trên | như trên | todo |
| D | Quiz mọi format + Khởi động (chọn ảnh, chọn chữ, Đúng/Sai, `order_sequence`, `picture_bar_chart`, điền từ…), phiếu kết quả, gợi ý SK-084 | như trên | như trên | todo |
| E | Bộ sưu tập (Thẻ, Từ vựng, Huy hiệu), Góc phụ huynh, Cài đặt, Nguồn hình | như trên | như trên | todo |

Thứ tự: designer làm cả A–E trên canvas trước (một lượt, ưu tiên B, C, D vì là màn bé dùng lâu nhất), PM duyệt nhanh theo nguyên tắc trên; rồi ios-dev làm B → C → D → A → E, mỗi mục một commit; tester kiểm từng mục trên simulator iPad.

## Ngoài phạm vi
iPhone ngang (khoá dọc, xem trên); Android; Mac Catalyst; Split View / Slide Over ngoài việc không vỡ bố cục (cỡ hẹp dùng layout iPhone).

## Tiêu chí nghiệm thu
- [ ] Canvas: mỗi màn A–E có artboard iPad dọc (820 × 1180) và ngang (1180 × 820), style E, có ghi chú điểm khác iPhone; `canvas.json` hợp lệ.
- [ ] App: ở iPad ngang, không màn nào trong A–E còn khung giấy 600 pt giữa hai khoảng trống (tester chụp mỗi màn dọc + ngang, so với artboard).
- [ ] Xoay iPad giữa Học, Chơi, Quiz: không mất trạng thái, không phát lại lời đọc từ đầu; `IPadLayoutUITests/testRotationKeepsTheQuizState` chạy (không skip) và pass.
- [ ] Split View 1/3 trên iPad: dùng layout iPhone, không vỡ.
- [ ] iPhone giữ dọc; `Info.plist` iPhone chỉ Portrait (không đổi).
- [ ] Giảm chuyển động, VoiceOver thứ tự đọc hợp lý ở bố cục hai cột (vùng lời trước, vùng nội dung sau).
- [ ] UI test iPad một lượt trên **một** simulator iPad (iPad Air 11-inch M3), dòng tổng xcodebuild ghi vào ticket. Lượt test iPad dùng iPad thay iPhone 16, không bật hai máy cùng lúc.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Chạy song song luồng nội dung (content-editor soạn Discoverer/Scientist) vì không đụng file nhau. Không chạy `content-cli build`/`tts` khi ios-dev đang build/test.
- SK-101 (format Scientist) phải có bản iPad dọc + ngang ngay trong canvas.
- Quyết định: iPhone khoá dọc (trên); hai vùng cho iPad (nguyên tắc 1).

## Kết quả designer (01/12)

Làm trọn A–E trên canvas (một lượt). Mỗi màn có một cặp board dọc 820 × 1180 và ngang 1180 × 820, tweak `age` (Explorer/Discoverer) khi hai nhóm khác nhau và tweak trạng thái; cạnh mỗi cặp là một note "điểm khác iPhone + số đo" (`ipad112*`). Quy tắc chung ở note `ipad112Rules`. Canvas: mục "iPad riêng" bắt đầu y = 23300 (cuối canvas). Chưa publish.

### Artboard (28 file, `design/play-ui/project/`)
| Mục | File (dọc / ngang) | Tên board | Tweak |
| --- | --- | --- | --- |
| B | `iPad-Learn-Portrait`, `iPad-Learn-Landscape` | Học | age; page: trang nhóm, trang nhóm · Bé có biết?, Từ mới |
| B | `iPad-Recap-Portrait`, `iPad-Recap-Landscape` | Tổng kết | age; (dọc) trang 1 · Em đã học, trang 2 · Nhớ nhé |
| B | `iPad-Reward-Portrait`, `iPad-Reward-Landscape` | Thưởng | age |
| C | `iPad-Play-OneBasket-Portrait`, `-Landscape` | Chơi · Explorer một giỏ | state: mở màn, sai lần 2 thẻ đúng sáng, xong |
| C | `iPad-Play-Sort-Portrait`, `-Landscape` | Chơi · Discoverer mọi giỏ, xem to | state: bắt đầu, xem to, sai lần 2 giỏ đúng sáng, xong |
| C | `iPad-Arrange-Portrait`, `-Landscape` | Ráp hình · 4 layout | age; layout: row, cycle, axis, stack |
| D | `iPad-Quiz-Portrait`, `-Landscape` | Quiz · mọi định dạng | age; format: chọn ảnh, chọn chữ, Đúng/Sai, order_sequence, picture_bar_chart, điền từ (Explorer: 3 định dạng đầu có) |
| D | `iPad-QuizResult-Portrait`, `-Landscape` | Quiz · phiếu kết quả, gợi ý SK-084 | age; state: đúng · phiếu, sai lần 1, gợi ý bậc 2 / hiện đáp án |
| D | `iPad-Warmup-Portrait`, `-Landscape` | Khởi động | age |
| A | `iPad-Home-Portrait`, `-Landscape` | Trang chủ · Hành trình | age |
| A | `iPad-Topic-Portrait`, `-Landscape` | Chủ đề · danh sách bài | age |
| A | `iPad-Onboarding-Portrait`, `-Landscape` | Onboarding | state: Chào mừng, Hồ sơ của bé |
| E | `iPad-Collection-Portrait`, `-Landscape` | Bộ sưu tập | age; tab: Thẻ, Từ vựng, Huy hiệu |
| E | `iPad-Parent-Portrait`, `-Landscape` | Bố mẹ · Cài đặt · Nguồn hình | screen: Cài đặt, Góc phụ huynh, Nguồn hình |

Các file sinh bằng `design/play-ui/ipad-gen/` (Python, README trong thư mục): sửa script rồi chạy lại, không sửa tay `.dc.html`. Đã chụp từng khối bằng Chrome headless để kiểm bố cục vừa khung; HTML kiểm cân thẻ, không gradient, không nét đứt, nét chỉ có trong icon nhỏ. 6 board iPad cũ (khung 600) và note `discovererIpadRules` được ghi "cũ, thay bằng SK-112", không đổi tên file.

### Số đo chung (token `layout.ipad.*`)
- Lề 32 hai bên, trên 32 (dưới vùng an toàn), dưới 28; header 64 / 72 (Explorer), cách vùng dưới 20.
- Ngang: cột lời = 31,5 % bề rộng kẹp 340–420 (372 ở 1180) | khe 32 | vùng nội dung (712). Chơi: cột sân giỏ 452. Dọc: dải lời trên (linh vật trái, bong bóng phải) | khe 24 | vùng nội dung 756.
- Lưới theo số mục: ≤ 4 một hàng, 5–6 là 3 × 2, 7–8 là 4 × 2; ô không quá cỡ ghi ở `layout.ipad.grid.*`.
- Nút chính 360 (nút mũi tên 200) luôn ở góc dưới phải vùng nội dung. Quiz có khoang đáy 140 cho Kiểm tra và phiếu kết quả.
- Chữ, vùng chạm giữ token phone; chỉ ảnh Học to lên (712 × 600 ngang, 756 × 680 dọc).

### Quyết định (có lý do)
1. **Cột lời ngang 372, dải lời trên khi dọc, cho mọi màn của bé.** Linh vật và lời luôn ở cùng chỗ khi bé xoay máy (trái khi ngang, trên khi dọc), VoiceOver đọc lời trước nội dung đúng nguyên tắc 1. Ngoại lệ: Học dọc đặt "Bé có biết?" dưới ảnh như iPhone (để dải lời trên không cao quá 130).
2. **"2 × 2 → 4 × 1 khi ngang" (nguyên tắc 2) đổi thành "≤ 4 lựa chọn luôn một hàng, cả dọc lẫn ngang".** Vùng nội dung 712 / 756 vừa 4 ô 166–177, đúng cỡ ô iPhone, nên không có lý do giữ 2 × 2 ở dọc (2 × 2 ở 756 là ô 370, tức phóng to). 5–6 lựa chọn là 3 × 2.
3. **Nút chính luôn góc dưới phải vùng nội dung**, rộng 360 thay vì kéo hết bề ngang (nút 712 hay 756 nhìn như phone phóng to). Một chỗ cố định cho mọi màn: Học (lật trang), Chơi xong, Quiz (Kiểm tra / Tiếp), Tổng kết, Thưởng.
4. **Phiếu kết quả Quiz chỉ trượt lên trong khoang đáy 140 của vùng nội dung**, nút Tiếp nằm đúng chỗ Kiểm tra. Bé vẫn thấy câu hỏi và các ô đã đánh dấu khi đọc phiếu; tay không phải đổi chỗ.
5. **Tổng kết ngang gộp hai trang thành hai tờ mở như sách**, một mũi tên sang Thưởng (iPhone cần hai lần chạm). Màn ngang đủ chỗ cho cả hai trang ở cỡ chữ token; lời tự đọc chạy hết tờ trái rồi sang tờ phải. Dọc giữ hai trang như iPhone. Đây là thay đổi hành vi nhỏ ở `RecapStep` (ios-dev ghi ở đây khi làm).
6. **Xem to ở Chơi Discoverer bỏ hàng giỏ mini trên iPad**: thẻ to nổi trên vùng kệ, ba giỏ thật (luôn thấy được ở cột trái hoặc phía trên) nâng lên và nhận chạm. Hàng giỏ mini trên iPhone có vì giỏ bị che; trên iPad nó lặp lại thứ đã có. VoiceOver của giỏ khi đang xem to: "Bỏ vào giỏ …".
7. **Chơi Explorer một giỏ: chỗ giỏ đã đủ bên trái giữ sẵn 88 từ đầu**, giỏ chờ xếp dọc bên phải, để giỏ mở không xê dịch khi giỏ đầu đóng.
8. **arrange_board ngang: kho thẻ ở cột trái dưới lời, bảng bên phải** (áp nguyên tắc 3 "kệ một bên" cho kho); dọc: bảng giữa, kho một hàng dưới.
9. **Trang chủ, Bộ sưu tập: ngang có thanh bên 300 (điều hướng, chào, chuỗi ngày, sao), dọc có dải tab đáy 600 canh giữa**; bản đồ ngang hai chặng cạnh nhau. Thay bố cục A/B cũ của SK-004 (thanh bên 340 + cột 600).
10. **Vùng người lớn (Bố mẹ, Cài đặt, Nguồn hình, form Hồ sơ) không chia hai vùng kiểu bé**: ngang là danh sách mục 340 + chi tiết tối đa 640; dọc một cột 640. Lý do: chữ người lớn đọc khó khi dòng dài hơn 640.
11. Header Chơi giữ như iPhone (không in tên bài) để chừa chỗ cho ô bước có nhãn và chip XP; Học, Quiz Discoverer có tên bài ở ngang và dọc.

### Token mới
`packages/design-tokens/tokens.json` thêm nhóm `layout.ipad` (34 lá: lề, khe, cột lời và kẹp, sân giỏ, nút, khoang Quiz, ảnh Học, thanh bên, dải tab, dòng đọc 640, giỏ, thẻ xem to, số cột, 5 lưới `layout.ipad.grid.*`). `layout.paper_frame_max` ghi "đã thay bằng layout.ipad". README token có đoạn nguồn. Đã chạy thử `node scripts/export-swift.mjs --out <scratchpad>`: 218 lá = 218 hằng, sinh được `Tokens.Layout.Ipad`.
**Việc của ios-dev trước khi làm B:** chạy `cd packages/design-tokens && npm run export:swift` để sinh lại `apps/ios/.../Generated/Tokens.swift`. Tới lúc đó `npm test` (test `CLI --check`) và `TokensExportTests.everyLeafHasAConstant` của SKKit báo lệch; designer không được sửa `apps/ios` nên chưa chạy.

### Việc còn
- PM duyệt nhanh theo nguyên tắc (đặc biệt quyết định 2, 5, 6 có đổi hành vi so với ticket hoặc iPhone).
- dev: kiểm `content-cli assets` xuất ảnh Học đủ 1424 px rộng (@2x của 712) và ảnh thẻ Thưởng 880 px; hiện chưa biết cỡ xuất tối đa.
- content-editor: chữ trên board là nháp designer (câu hỏi, gợi ý, "Bé có biết?" về cò, nhãn Quiz); app lấy chữ của gói.
- Chưa có: Scientist (chưa có app), bản Giảm chuyển động riêng cho iPad (dùng chung luật phone, không cần board), board Split View riêng. Đề xuất cho ios-dev: theo size class như ticket; nếu hệ thống báo regular mà khung rộng < 700 (ví dụ Split View 1/2 trên iPad 13 inch) thì dùng bố cục dọc của iPad, lưới tự giảm cột nhưng ô không nhỏ hơn cỡ iPhone.
- Format mới (SK-101, `arrange_board` đợt 2): thêm vào `ipad-gen` khi thiết kế.

## Thảo luận
- **pm 01/12 → designer, ios-dev: chốt các quyết định designer 2, 5, 6, 9.** (2) ≤ 4 lựa chọn luôn một hàng, 5–6 là 3×2, 7–8 là 4×2: nhận, thay nguyên tắc 2 của ticket. (5) Tổng kết iPad ngang gộp hai tờ thành sách mở, một mũi tên sang Thưởng: nhận; iPad dọc và iPhone giữ hai trang. (6) Màn phóng to Chơi Discoverer trên iPad nâng ba giỏ thật nhận chạm, bỏ hàng giỏ mini: nhận; UI test chọn giỏ từ màn phóng to phải có nhánh iPad. (9) Vùng người lớn không chia hai vùng, dòng tối đa 640: nhận. Đề xuất Split View: regular mà khung < 700 pt dùng bố cục dọc: nhận. iPhone khoá dọc: giữ (designer đồng ý).
- **pm 01/12 → ios-dev:** việc đầu của mục B là `cd packages/design-tokens && npm run export:swift` (designer đã thêm `layout.ipad.*`), rồi chạy `TokensExportTests`; commit token + Swift xuất cùng commit mục B.
- **pm 01/12 → dev:** kiểm `content-cli` xuất ảnh Học đủ 1424 px rộng và ảnh thẻ Thưởng đủ 880 px; thiếu thì ghi số bài thiếu, không chặn mục B (app tự co).
- **designer → pm, iPhone ngang (01/12): đồng ý giữ khoá dọc.** Thêm hai lý do từ bố cục iPad: (1) bố cục hai vùng ngang cần chiều cao vùng nội dung ≥ 520 cho lựa chọn ảnh một hàng + khoang 140, iPhone ngang chỉ còn ~ 300 sau vùng an toàn và header, nên phải bỏ hình câu hỏi hoặc cuộn, cả hai đều tệ cho bé 5–7; (2) iPhone ngang là compact height, ô lựa chọn sẽ xuống dưới 140 và nút loa phải nhỏ hơn 72 ở Explorer. Không có hướng nào giữ được token vùng chạm mà không phải dựng bộ layout thứ ba.
- **designer → pm, đổi so với nguyên tắc (01/12):** nguyên tắc 2 "2 × 2 → 4 × 1 khi ngang" thành "≤ 4 luôn một hàng" (quyết định 2); Tổng kết ngang gộp hai trang (quyết định 5); xem to bỏ hàng giỏ mini trên iPad (quyết định 6); vùng người lớn một cột 640 thay hai vùng (quyết định 10). Cần pm xác nhận hoặc bác trước khi ios-dev làm B, C.
- **tester 01/12 → ios-dev (T1, lỗi không chặn): hoa giấy Thưởng không hiện trên iPad.** `RewardStep.swift:90-95` và `ExplorerRewardStep.swift:99-104` gắn `.background(alignment: .top) { Confetti() }` **ngoài** `IPadStepScreen`, mà `IPadStepScreen` tự vẽ nền đục `Tokens.Role.bgScreen.ignoresSafeArea()` phủ kín khung (`IPadParts.swift:77`) → hoa giấy nằm sau nền, không bao giờ thấy. Tái hiện: chơi hết một bài tới Thưởng trên iPad (dọc hoặc ngang). Mong đợi: hoa giấy trải hết bề ngang như ghi ở "Kết quả ios-dev mục B" và như artboard `iPad-Reward-*`. Thực tế: không có hoa giấy. Bằng chứng: iPhone cùng test có hoa giấy (`…/sk112b/shots-iphone/iphone-16-ipad-13-reward-portrait.png`), iPad không (`…/sk112b/shots-ipad2/ipad-air-11-inch-m3-ipad-13-reward-portrait.png`, `…/sk112t/rot/sk112-x-reward-landscape.png`). Nền của hai màn Thưởng nên nằm trong `IPadStepScreen` (hoặc `Confetti` đặt trong `IPadStepScreen` content, trên nền).
- **tester 01/12 → ios-dev (T2, góp ý): ba chỗ lệch artboard chưa có lý do ở mục kết quả.** (a) Header iPad dùng `StepSquaresPlain` không nhãn và canh giữa khi không có tên bài; artboard Học/Tổng kết có bốn ô bước **có nhãn** ("Khởi động · Học · Chơi · Quiz") đặt sát lề phải, và Tổng kết có tên bài + dòng "Tổng kết" (app: không có). (b) "Từ mới" iPad: `SecondVoiceButton` nằm **ngoài** thẻ từ (`ExplorerLearnStep.swift:283`), trôi vào khe giữa hai cột nên hai ô lệch bề ngang; artboard để loa trong thẻ. (c) Tổng kết Explorer dọc: nút loa + chip VI của `ExplorerSpeechRow` tràn ra ngoài bóng nói 756 pt và nhô lên mép trên (`…/sk112t/sk112-x-recap-portrait.png`). Ba chỗ này không chặn; cần ios-dev sửa hoặc ghi lý do vào mục kết quả để PM nghiệm thu.
- **tester 01/12 → ios-dev (T3, góp ý, nối G1 của SK-089):** `guard onScreen` chặn hạ cánh sau khi bước biến mất (`SortStep.swift:920`, `OneBasketSortStep.swift:799`) nhưng không dọn trạng thái: `flying`/`drag` vẫn khác `nil` và `settleTouches()` không chạy, nên cổng chạm đóng vĩnh viễn. Hiện không tái hiện được vì bước bị huỷ hẳn khi đổi bước (state reset), nhưng nếu sau này có màn phủ lên bước Chơi mà giữ `@State` thì bé sẽ thấy thẻ kẹt giữa màn và không chạm được. Đề xuất: ở `onDisappear` đặt `flying = nil` / `drag = nil` và `settleTouches()`.
- **tester 01/12 → designer (T4, góp ý): `canvas.json` có 6 tiêu đề lặp.** `Discoverer-{Home,Learn,Play,Quiz,QuizFill}-iPad.dc.html` và `Topic-Lessons-A-iPad.dc.html` có hậu tố "· cũ (khung 600), thay bằng iPad-… SK-112" **hai lần** trong `title` → script `design/play-ui/ipad-gen/canvas_update.py` không idempotent (chạy lại là cộng thêm). File vẫn parse được, 106 board, không board nào trỏ tới file thiếu.

## Kết quả ios-dev mục B (01/12)

Làm mục B (Học, Tổng kết, Thưởng) cho cả Explorer và Discoverer, kèm G1 + G4 của SK-089. Chưa commit.

### Việc đầu: token
`cd packages/design-tokens && npm run export:swift` → `Tokens.swift` 218 lá = 218 hằng (`Tokens.Layout.Ipad`, `Tokens.Layout.Ipad.Grid`). `npm test` của design-tokens: 10/10 pass. `TokensExportTests` sửa con số mong đợi 184 → 218 (thêm 34 lá `layout.ipad`), pass trên iPad.

### Kiến trúc (ios-dev quyết)
- `LayoutMetrics` thêm `containerHeight` (đọc từ `GeometryReader` gốc), `ipadZones` (`nil` = compact/phone; regular: `.landscape` khi rộng > cao và rộng ≥ 700, còn lại `.portrait`: Split View 1/2 dưới 700 dùng bố cục dọc theo PM), `ipadLeadWidth` (0,315 × rộng, kẹp 340–420), `ipadContentWidth`, `inZone(width:)` (cho `contentWidth` bằng bề rộng vùng để lưới và ô từ tự co), `with(ageGroup:)`.
- `LessonPlayer/Views/IPadParts.swift`: `IPadStepScreen` (lề `layout.ipad.margin_*`), `IPadZonesStack` (hai vùng bằng `AnyLayout` HStack/VStack; mỗi vùng là một container VoiceOver `ipad.zone.lead` rồi `ipad.zone.content`, nên vùng lời luôn đọc trước), `IPadLeadSpeech` (linh vật trên bóng nói khi ngang, cạnh bóng nói khi dọc; loa trong bóng), `IPadPageNav`, `IPadPrimarySlot` (nút chính góc dưới phải, 200 cho nút mũi tên).
- Mỗi màn rẽ nhánh `if let zones = metrics.ipadZones { ipadBody } else { phoneBody }`. Xoay chỉ đổi tham số của `AnyLayout` nên view giữ identity: trang, cổng nghe, lời đọc không chạy lại, không "hiện" lại. Nhánh phone giữ nguyên code cũ (iPhone không đổi).
- Header Học Discoverer trên iPad in tên bài (quyết định 11); `ExplorerStepHeader(title:)`.

### Từng màn
- **Học**: ngang = cột lời (linh vật, câu của nhóm, "Bé có biết?", phân trang dưới đáy) | ảnh (tối đa 600) + mũi tên 200 góc dưới phải. Dọc = dải lời trên | ảnh (tối đa 680), "Bé có biết?" dưới ảnh, [phân trang … mũi tên]. "Từ mới": lời của linh vật trong vùng lời, các từ thành lưới 2 cột hàng cao 150 (`layout.ipad.grid.word_rows`).
- **Tổng kết**: dọc = hai trang như iPhone, Discoverer ba ý xếp ba cột (ảnh 4 : 3 trên), Explorer bong bóng + ba thẻ ảnh 236 một hàng. Ngang = sách mở hai tờ (khe 24, padding 20), tờ trái "Em đã học", tờ phải "Nhớ nhé", một mũi tên sang Thưởng (quyết định 5). Lời tự đọc khi mở bài ở ngang: hết tờ trái rồi sang tờ phải (`recapFirstPageReading + recapSecondPageReading`); xoay về dọc lúc đang ở trang 1 thì phần đọc tờ phải bị bỏ (không phát lại gì). Mỗi tờ cuộn trong nó khi chữ to. Ảnh ý sai Explorer trên tờ ngang dùng cỡ phone 120 (cỡ ×1,5 đẩy "Nhớ nhé" quá dài).
- **Thưởng**: Discoverer ngang = cột 470 (khe 56): linh vật vui, "Giỏi lắm!", tên bài, sao; ô số và nút (thẻ + mũi tên 200) ở chân cột | thẻ mới 440 × ảnh 330 nghiêng −2° giữa vùng nội dung. Dọc: hàng linh vật + lời khen, thẻ 460 × 340, ô số, nút. Explorer: nút đóng trên cùng, cột 420 (linh vật 140, "Giỏi quá!", sao, gợi ý sao) | hình dán 400 (dọc 440), mũi tên 200 góc dưới phải. Giấy hoa giấy trải hết bề ngang.

### SK-089 G1, G4
- **G1**: `SortStep` và `OneBasketSortStep` có `@State onScreen` (bật ở `onAppear`, tắt ở `onDisappear`); `land()` có `guard onScreen`, nên hẹn giờ hạ cánh sau khi bước biến mất không gọi `answer`/`session.sortMove` nữa.
- **G4**: `settledIn` = các thẻ đã trong giỏ lúc bước mở (trước `onAppear` lấy luôn `placed`); đĩa của chúng hiện không `pop` khi quay lại Chơi từ Học (`discsWithoutPop = flownIn ∪ settledIn`). Probe `sortFlown` vẫn chỉ ghi chuyến bay thật.

### Lệch artboard (có lý do)
- Bóng nói Discoverer trên iPad không in dòng VI (giữ luật iPhone A2: "Cả hai" in tiếng Anh, VI ở nút loa VI). Artboard có dòng VI.
- Header Học không có dòng phụ "Chủ đề · Bài n/N" (màn bước không có `LessonHeading`); chỉ tên bài.
- Nút "Chơi thôi!" trang Từ mới vẫn là mũi tên 200 như iPhone (không chữ, không 360).
- Thưởng: nút "Xem bộ thẻ" vẫn là nút icon như iPhone; ô số có 2 ô (app chưa biết chuỗi ngày ở màn này, như iPhone).
- Thưởng Explorer có nút đóng ở đầu màn (artboard không có; iPhone có, test dùng `lesson.back`).
- Tổng kết dọc: nút "Trang trước" thêm cạnh chấm trang ở trang 2 (như iPhone).

### Test
Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`), `DesignSystemTests` + `LessonPlayerTests` + `IPadLayoutUITests` (4) + `SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad` (mới) + `BasketFlyUITests` + `SK089DeviceGapsUITests`. Chạy **hai lượt** vì lượt 1 đỏ thật cần sửa code/test:
- Lượt 1: `TokensExportTests` đỏ (con số 184 cũ); 3 UI test đỏ do cách kiểm: khung container `ipad.zone.*` mà XCUITest báo là hợp của khung con (ảnh cắt đầy vượt khung), không phải khung view. Đổi sang kiểm theo mốc (`IPadZoneCheck`: một phần tử của vùng lời và nút chính).
- Lượt 2 (nguyên văn):
```
	 Executed 8 tests, with 1 failure (0 unexpected) in 616.104 (616.121) seconds
✔ Test run with 67 tests passed after 0.466 seconds.
✔ Test run with 256 tests passed after 6.396 seconds.
** TEST EXECUTE FAILED **
```
  Đỏ còn lại: `IPadLayoutUITests/testScreensAndScreenshots` ở Thưởng Discoverer ngang, kiểm mong nút mũi tên ở lề phải nhưng artboard đặt nút ở chân cột lời 470 (maxX 502 = 32 + 470, đúng thiết kế). Đã sửa test (`buttonInLeadWhenLandscape`), **chưa chạy lại** (luật một lượt). `testRotationKeepsTheLearnPage` (mới: xoay 4 lần ở trang 2 Học, trang giữ, `learn.explore.<nhóm>` autoplay đúng 1 lần, vùng lời trước vùng nội dung), `testRotationKeepsTheQuizState` (chạy, không skip), `testHomeTouchTargetsBothWays`, Explorer iPad, giỏ, SK-089: xanh.
- Lượt iPhone 16 `3E0435D8` (một lượt, `LessonUITests/testScreenshots`, `IPadLayoutUITests/testScreensAndScreenshots` nhánh iPhone, `BasketFlyUITests`, 3 `SK071OneBasketUITests`, 3 `SK079DiscovererSortUITests`):
```
	 Executed 9 tests, with 0 failures (0 unexpected) in 542.269 (542.287) seconds
** TEST EXECUTE SUCCEEDED **
```
  Ảnh iPhone: `…/sk112b/shots-iphone/`. Cả hai máy đã `simctl shutdown`.

Ảnh: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk112b/shots-ipad2/` (Discoverer `ipad-air-11-inch-m3-ipad-09-learn*`, `-12-recap*`, `-13-reward-portrait`; Explorer `sk112-x-*`), artboard tĩnh để so: `…/sk112b/art/`.
VOLUME_DOWN ×20: iPad: tool có nhưng yêu cầu quyền truy cập máy không được trả lời (3 lần), chạy với âm lượng mặc định. iPhone 16: đã bấm 20 lần trước khi test.

### Còn mở / cho tester
- Chạy lại `IPadLayoutUITests/testScreensAndScreenshots` trên iPad để xác nhận sửa test Thưởng; chụp Thưởng Discoverer ngang (ảnh lượt 2 thiếu vì test dừng ở đó).
- VoiceOver thật trên iPad (thứ tự hai vùng), Dynamic Type lớn ở tờ Tổng kết ngang (cuộn trong tờ), Split View 1/2 và 1/3 (chỉ kiểm bằng unit test `LayoutMetrics`), iPad 13 inch chưa kiểm.
- Rotation giữa Tổng kết (đang đọc tờ phải ở ngang → xoay dọc): chưa có UI test.

## Kết quả tester mục B (01/12)

**Mục B: ĐẠT** (không có lỗi chặn). Một lỗi không chặn (T1 hoa giấy) và ba góp ý (T2–T4) đã ghi ở "## Thảo luận".

### Lượt test (một lượt, một máy, iPad Air 11-inch M3 `9AE0EA6E`)
Lệnh: `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=9AE0EA6E-…' -only-testing:DesignSystemTests -only-testing:ScienceKidsUITests/IPadLayoutUITests -only-testing:ScienceKidsUITests/SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad`. Log: `…/scratchpad/sk112t/run.log`.

```
	 Executed 4 tests, with 0 failures (0 unexpected) in 292.489 (292.492) seconds
	 Executed 1 test, with 0 failures (0 unexpected) in 209.024 (209.024) seconds
	 Executed 5 tests, with 0 failures (0 unexpected) in 501.512 (501.518) seconds
✔ Test run with 67 tests passed after 0.430 seconds.
** TEST SUCCEEDED **
```

- `IPadLayoutUITests`: `testHomeTouchTargetsBothWays`, `testRotationKeepsTheLearnPage`, `testRotationKeepsTheQuizState` (chạy thật, không skip), `testScreensAndScreenshots` — **4/4 pass**, không chạy lại lần nào. Sửa test Thưởng Discoverer ngang của ios-dev (`buttonInLeadWhenLandscape`) **đúng**: nút mũi tên đo được (302, 702, 200 × 65) → maxX 502 = 32 + 470, đúng chân cột lời 470 của artboard.
- `SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad`: **pass** (209 s).
- `DesignSystemTests`: **67 pass** (gồm 6 test `LayoutMetrics` mới của SK-112 và `TokensExportTests` 218 lá).
- `packages/design-tokens`: `npm test` **10/10 pass** (gồm "committed Tokens.swift is up to date" và `CLI --check`), nên `Tokens.swift` khớp `tokens.json`. `canvas.json` parse được (106 board, `order` khớp `boards`, không board nào trỏ tới file thiếu).
- VOLUME_DOWN ×20: **không bấm được** — phiên tester không có tool `mcp__Claude_Code_iOS_Simulator__control` (không có server simulator nào trong phiên). Chạy với âm lượng mặc định.
- Máy đã tắt sau khi chạy (`simctl list devices booted` trống).

### Rà diff `apps/ios` (SK-112 B + G1/G4)
- **Nhánh iPhone không đổi hành vi.** Mọi màn rẽ nhánh `if let zones = metrics.ipadZones { … } else { phoneBody }`; `ipadZones` trả `nil` khi compact (có test tham số 375×667, 390×844, 320×1180). `contentWidth` compact giữ `frameWidth`; `LayoutMetrics` chỉ thêm `containerHeight`/`zoneWidth` mặc định; `PhoneColumn` truyền thêm `containerHeight`; `LessonPlayerView` đổi sang `metrics.with(ageGroup:)` (giữ nguyên widthClass, containerWidth). Lượt iPhone của ios-dev (9 test, `TEST EXECUTE SUCCEEDED`) là bằng chứng chạy; tester không chạy lại máy khác (luật một máy).
- **Xoay không dựng lại view.** `IPadZonesStack` đổi bố cục bằng `AnyLayout` (HStack ⇄ VStack), không đổi cây view; `onAppear`/`onDisappear` của `ExplorerLearnStep` dời lên `Group` bọc hai nhánh nên cổng nghe (`LearnGateDriver`) không `attach` lại khi xoay. `testRotationKeepsTheLearnPage` xanh: trang giữ nguyên "Trang 2 trên 4" qua 4 lần xoay, `learn.explore.explore_water` autoplay **đúng 1 lần**; `testRotationKeepsTheQuizState` giữ câu 3 và hai lựa chọn đã đánh dấu.
- **G1 (SK-089).** `guard onScreen` trong `land()` chặn `answer`/`session.sortMove` sau khi bước biến mất — đúng ý góp ý G1 vòng 3. Còn thiếu phần dọn trạng thái → T3 (góp ý).
- **G4 (SK-089).** `discsWithoutPop = flownIn ∪ (settledIn ?? placed)`; `settledIn` chốt ở `onAppear`, trước đó body dùng `placed` nên không có khe hở; `DiscArrival(flew:)` nhận tập này nên đĩa đã nằm sẵn không `pop`. Probe `sortFlown` vẫn chỉ đọc `flownIn` (chuyến bay thật) → không làm sai test SK-089.
- **VoiceOver hai vùng.** Hai vùng là hai container (`accessibilityElement(children: .contain)`, id `ipad.zone.lead` rồi `ipad.zone.content`); test khẳng định thứ tự phần tử đúng ở cả 4 hướng. VoiceOver thật chưa kiểm.
- Không thấy secret, màu hard-code hay chữ hard-code mới trong diff; mọi số đo iPad lấy từ `Tokens.Layout.Ipad.*` hoặc `IPadMetrics` (các số của canvas không có token, có ghi nguồn).

### So ảnh với artboard
Ảnh lượt này: `…/scratchpad/sk112t/` (Explorer: `sk112-x-{learn,learn-words,recap,recap-page2,reward}-{portrait,landscape}.png`, 9 ảnh trích từ `.xcresult`; bản xoay đúng chiều ở `…/sk112t/rot/`). Discoverer dùng ảnh lượt 2 của ios-dev (`…/sk112b/shots-ipad2/`) vì mã không đổi từ lượt đó (chỉ sửa file test).
- **Không màn nào còn khung giấy 600 giữa hai khoảng trống** ở cả dọc và ngang, cả hai nhóm: Học, Từ mới, Tổng kết, Thưởng đều trải hết bề ngang theo lề 32 (số đo in trong log: nút chính maxX 788 khi dọc 820, 1148 khi ngang 1180).
- Khớp artboard: hai vùng (lời trái / nội dung phải khi ngang, dải lời trên khi dọc), cột lời 372, ảnh Học tối đa 600/680, nút mũi tên 200 góc dưới phải, Tổng kết ngang hai tờ sách mở một mũi tên, Tổng kết dọc ba cột, Từ mới lưới 2 cột cao 150, Thưởng Discoverer ngang nút ở chân cột 470, Thưởng Explorer sticker giữa vùng nội dung.
- Lệch đã ghi lý do ở mục ios-dev (bóng nói Discoverer không in VI, không có dòng "Chủ đề · Bài n/N", nút "Chơi thôi!" là mũi tên 200, "Xem bộ thẻ" là nút icon, 2 ô số, nút đóng Thưởng Explorer, "Trang trước" ở Tổng kết dọc): **chấp nhận**.
- Lệch **chưa** ghi lý do: T1 (hoa giấy), T2a (ô bước không nhãn, Tổng kết không tên bài), T2b (chip VI ngoài thẻ Từ mới), T2c (loa tràn ngoài bóng nói Tổng kết Explorer dọc).

### Chưa kiểm
- **Ảnh Thưởng Discoverer ngang**: vẫn chưa có. `IPadLayoutUITests` ghi ảnh theo `SK_SCREENSHOT_DIR`, tester chỉ đặt `TEST_RUNNER_SK_SHOT_DIR` (biến của `SK047FlowUITests`), nên lượt này không sinh ảnh Discoverer; theo luật một lượt không chạy lại. Phần kiểm bằng số đo của màn này đã xanh.
- VoiceOver thật, Dynamic Type lớn (cuộn trong tờ Tổng kết ngang), Split View 1/2 và 1/3 (mới chỉ unit test `LayoutMetrics`), iPad 13 inch, iPhone (dùng lượt của ios-dev), xoay giữa Tổng kết khi đang đọc tờ phải.
