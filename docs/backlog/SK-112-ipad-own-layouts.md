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
| C | Chơi: giỏ Explorer một giỏ, giỏ Discoverer mọi giỏ, màn phóng to, `arrange_board` 4 layout | như trên | như trên | tester ĐẠT 01/12 (vòng 2), chờ pm nghiệm thu |
| D | Quiz mọi format + Khởi động (chọn ảnh, chọn chữ, Đúng/Sai, `order_sequence`, `picture_bar_chart`, điền từ…), phiếu kết quả, gợi ý SK-084 | như trên | như trên | tester ĐẠT 01/12 (vòng 2), chờ pm nghiệm thu; D2 (T18 + ba điều kiện) còn lại |
| E | Bộ sưu tập (Thẻ, Từ vựng, Huy hiệu), Góc phụ huynh, Cài đặt, Nguồn hình | như trên | như trên | todo |

Thứ tự: designer làm cả A–E trên canvas trước (một lượt, ưu tiên B, C, D vì là màn bé dùng lâu nhất), PM duyệt nhanh theo nguyên tắc trên; rồi ios-dev làm B → C → D → A → E, mỗi mục một commit; tester kiểm từng mục trên simulator iPad.

## Ngoài phạm vi
iPhone ngang (khoá dọc, xem trên); Android; Mac Catalyst; Split View / Slide Over ngoài việc không vỡ bố cục (cỡ hẹp dùng layout iPhone).

## Tiêu chí nghiệm thu
- [ ] Canvas: mỗi màn A–E có artboard iPad dọc (820 × 1180) và ngang (1180 × 820), style E, có ghi chú điểm khác iPhone; `canvas.json` hợp lệ.
- [ ] App: ở iPad ngang, không màn nào trong A–E còn khung giấy 600 pt giữa hai khoảng trống (tester chụp mỗi màn dọc + ngang, so với artboard).
- [x] Xoay iPad giữa Học, Chơi, Quiz: không mất trạng thái, không phát lại lời đọc từ đầu; `IPadLayoutUITests/testRotationKeepsTheQuizState` chạy (không skip) và pass. (tester 01/12 vòng 2: Học và Quiz xanh ở mục B; Chơi xanh ở mục C — thẻ đã xếp, thẻ xem to và thẻ đã đặt trên bảng đều giữ qua lần xoay.)
- [ ] Split View 1/3 trên iPad: dùng layout iPhone, không vỡ.
- [ ] iPhone giữ dọc; `Info.plist` iPhone chỉ Portrait (không đổi).
- [ ] Giảm chuyển động, VoiceOver thứ tự đọc hợp lý ở bố cục hai cột (vùng lời trước, vùng nội dung sau).
- [x] UI test iPad một lượt trên **một** simulator iPad (iPad Air 11-inch M3), dòng tổng xcodebuild ghi vào ticket. Lượt test iPad dùng iPad thay iPhone 16, không bật hai máy cùng lúc. (mục B và mục C: mỗi mục một lượt iPad + một lượt iPhone, dòng tổng ở dưới; không bật hai máy cùng lúc.)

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

- **pm chốt (01/12, lượt 2):** (1) Lệch artboard mục D (bộ đếm ô vuông, không nhãn dưới bóng nói, sai lần 1 không "Thử lại", Explorer đúng chỉ mũi tên, chấm câu header Explorer) nhận, artboard sửa theo app; kèm ba điều kiện của designer: nhãn "Chọn tất cả đáp án đúng" cho `multi_choice` Discoverer (chuỗi mới, content-editor + ios-dev), thẻ đúng Explorer vẫn đóng triện, nút mũi tên có `accessibilityLabel` "Kiểm tra"/"Câu tiếp" — làm ở mục D2. (2) T18 nhận phương án designer (đổi tỉ lệ ô theo ảnh 5:2: Explorer 3 lựa chọn một cột thẻ 424 × 184 / 334 × 148, 2 lựa chọn 340 × 210, 4 lựa chọn ô vuông 177/166, ảnh `fill`; Discoverer 2–3 lựa chọn cùng kiểu cột, ≥ 4 ô đứng 200 × 250 / 184 × 230). Thứ tự: tester chạy D vòng 2 (T13–T15) → commit D → designer đổi token `layout.ipad.grid.*` + `gen_d.py` → ios-dev làm **D2** (T18 + ba điều kiện) → tester → commit. D2 tính vòng riêng, không cộng vào 3 vòng của D.
- **pm 01/12 → designer, ios-dev: chốt các quyết định designer 2, 5, 6, 9.** (2) ≤ 4 lựa chọn luôn một hàng, 5–6 là 3×2, 7–8 là 4×2: nhận, thay nguyên tắc 2 của ticket. (5) Tổng kết iPad ngang gộp hai tờ thành sách mở, một mũi tên sang Thưởng: nhận; iPad dọc và iPhone giữ hai trang. (6) Màn phóng to Chơi Discoverer trên iPad nâng ba giỏ thật nhận chạm, bỏ hàng giỏ mini: nhận; UI test chọn giỏ từ màn phóng to phải có nhánh iPad. (9) Vùng người lớn không chia hai vùng, dòng tối đa 640: nhận. Đề xuất Split View: regular mà khung < 700 pt dùng bố cục dọc: nhận. iPhone khoá dọc: giữ (designer đồng ý).
- **pm 01/12 → ios-dev:** việc đầu của mục B là `cd packages/design-tokens && npm run export:swift` (designer đã thêm `layout.ipad.*`), rồi chạy `TokensExportTests`; commit token + Swift xuất cùng commit mục B.
- **pm 01/12 → dev:** kiểm `content-cli` xuất ảnh Học đủ 1424 px rộng và ảnh thẻ Thưởng đủ 880 px; thiếu thì ghi số bài thiếu, không chặn mục B (app tự co).
- **designer → pm, iPhone ngang (01/12): đồng ý giữ khoá dọc.** Thêm hai lý do từ bố cục iPad: (1) bố cục hai vùng ngang cần chiều cao vùng nội dung ≥ 520 cho lựa chọn ảnh một hàng + khoang 140, iPhone ngang chỉ còn ~ 300 sau vùng an toàn và header, nên phải bỏ hình câu hỏi hoặc cuộn, cả hai đều tệ cho bé 5–7; (2) iPhone ngang là compact height, ô lựa chọn sẽ xuống dưới 140 và nút loa phải nhỏ hơn 72 ở Explorer. Không có hướng nào giữ được token vùng chạm mà không phải dựng bộ layout thứ ba.
- **designer → pm, đổi so với nguyên tắc (01/12):** nguyên tắc 2 "2 × 2 → 4 × 1 khi ngang" thành "≤ 4 luôn một hàng" (quyết định 2); Tổng kết ngang gộp hai trang (quyết định 5); xem to bỏ hàng giỏ mini trên iPad (quyết định 6); vùng người lớn một cột 640 thay hai vùng (quyết định 10). Cần pm xác nhận hoặc bác trước khi ios-dev làm B, C.
- **tester 01/12 → ios-dev (T1, lỗi không chặn): hoa giấy Thưởng không hiện trên iPad.** `RewardStep.swift:90-95` và `ExplorerRewardStep.swift:99-104` gắn `.background(alignment: .top) { Confetti() }` **ngoài** `IPadStepScreen`, mà `IPadStepScreen` tự vẽ nền đục `Tokens.Role.bgScreen.ignoresSafeArea()` phủ kín khung (`IPadParts.swift:77`) → hoa giấy nằm sau nền, không bao giờ thấy. Tái hiện: chơi hết một bài tới Thưởng trên iPad (dọc hoặc ngang). Mong đợi: hoa giấy trải hết bề ngang như ghi ở "Kết quả ios-dev mục B" và như artboard `iPad-Reward-*`. Thực tế: không có hoa giấy. Bằng chứng: iPhone cùng test có hoa giấy (`…/sk112b/shots-iphone/iphone-16-ipad-13-reward-portrait.png`), iPad không (`…/sk112b/shots-ipad2/ipad-air-11-inch-m3-ipad-13-reward-portrait.png`, `…/sk112t/rot/sk112-x-reward-landscape.png`). Nền của hai màn Thưởng nên nằm trong `IPadStepScreen` (hoặc `Confetti` đặt trong `IPadStepScreen` content, trên nền).
- **tester 01/12 → ios-dev (T2, góp ý): ba chỗ lệch artboard chưa có lý do ở mục kết quả.** (a) Header iPad dùng `StepSquaresPlain` không nhãn và canh giữa khi không có tên bài; artboard Học/Tổng kết có bốn ô bước **có nhãn** ("Khởi động · Học · Chơi · Quiz") đặt sát lề phải, và Tổng kết có tên bài + dòng "Tổng kết" (app: không có). (b) "Từ mới" iPad: `SecondVoiceButton` nằm **ngoài** thẻ từ (`ExplorerLearnStep.swift:283`), trôi vào khe giữa hai cột nên hai ô lệch bề ngang; artboard để loa trong thẻ. (c) Tổng kết Explorer dọc: nút loa + chip VI của `ExplorerSpeechRow` tràn ra ngoài bóng nói 756 pt và nhô lên mép trên (`…/sk112t/sk112-x-recap-portrait.png`). Ba chỗ này không chặn; cần ios-dev sửa hoặc ghi lý do vào mục kết quả để PM nghiệm thu.
- **tester 01/12 → ios-dev (T3, góp ý, nối G1 của SK-089):** `guard onScreen` chặn hạ cánh sau khi bước biến mất (`SortStep.swift:920`, `OneBasketSortStep.swift:799`) nhưng không dọn trạng thái: `flying`/`drag` vẫn khác `nil` và `settleTouches()` không chạy, nên cổng chạm đóng vĩnh viễn. Hiện không tái hiện được vì bước bị huỷ hẳn khi đổi bước (state reset), nhưng nếu sau này có màn phủ lên bước Chơi mà giữ `@State` thì bé sẽ thấy thẻ kẹt giữa màn và không chạm được. Đề xuất: ở `onDisappear` đặt `flying = nil` / `drag = nil` và `settleTouches()`.
- **tester 01/12 → designer (T4, góp ý): `canvas.json` có 6 tiêu đề lặp.** `Discoverer-{Home,Learn,Play,Quiz,QuizFill}-iPad.dc.html` và `Topic-Lessons-A-iPad.dc.html` có hậu tố "· cũ (khung 600), thay bằng iPad-… SK-112" **hai lần** trong `title` → script `design/play-ui/ipad-gen/canvas_update.py` không idempotent (chạy lại là cộng thêm). File vẫn parse được, 106 board, không board nào trỏ tới file thiếu.
- **tester 01/12 (lượt 2, mục C + T1–T3): T1, T2a, T2b, T2c, T3 ĐẠT; mục C CHƯA ĐẠT, 3 UI test đỏ.** Một lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112c/ipad-run2.log`, lượt trước bị ngắt — `** BUILD INTERRUPTED **`, không có dòng tổng, nên chạy lại một lần):
  ```
  	 Executed 4 tests, with 0 failures (0 unexpected) in 306.476 (306.480) seconds
  	 Executed 1 test, with 0 failures (0 unexpected) in 208.412 (208.413) seconds
  	 Executed 3 tests, with 3 failures (0 unexpected) in 90.641 (90.644) seconds
  	 Executed 8 tests, with 3 failures (0 unexpected) in 605.529 (605.542) seconds
  ✔ Test run with 67 tests passed after 0.433 seconds.
  ✔ Test run with 256 tests passed after 6.207 seconds.
  ** TEST FAILED **
  ```
  `DesignSystemTests` 67 pass, `LessonPlayerTests` 256 pass, `IPadLayoutUITests` 4/4 pass (gồm `testScreensAndScreenshots` — sửa test Thưởng của ios-dev đúng), `SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad` pass; `SK112PlayIPadUITests` **0/3**. Lượt iPhone 16 `3E0435D8` (`SK071OneBasketUITests`, `SK079DiscovererSortUITests`, `SK080ArrangeUITests`, `BasketFlyUITests`, `LessonUITests/testScreenshots`, log `…/scratchpad/sk112c/iphone-run.log`): `Executed 12 tests, with 0 failures (0 unexpected) in 538.774` · `** TEST SUCCEEDED **` → nhánh iPhone không đổi hành vi. Hai máy đã `simctl shutdown`. Chụp `…/sk112c/shots-ipad/`, artboard dựng lại để so `…/sk112c/art/`.
- **tester 01/12 → ios-dev (T5, lỗi): bảng `arrange_board` tràn và đè lên kho thẻ ở iPad dọc.** Test `ScienceKidsUITests/SK112PlayIPadUITests/testArrangeBothWays`, `SK112PlayIPadUITests.swift:213`: `XCTAssertLessThan failed: ("936.0") is not less than ("870.0") - portrait: the board over the bank (34.5, 285.0, 751.0, 651.0) (83.5, 870.0, 648.0, 176.0)`. Tái hiện: iPad dọc, bài `fixture-discoverer-arrange/01` (layout `stack`), mở bước Chơi. Mong đợi: bảng nằm trọn trong vùng của nó, kho thẻ ở dưới (canvas `gen_c.py` cho bảng dọc `W, H = 756, 520`). Thực tế: bảng cao 651 từ y 285 → maxY 936, kho thẻ bắt đầu y 870 → chồng 66 pt; kho vẽ sau nên che đáy bảng, ô dưới cùng có thể không chạm được. Nguyên nhân: `ArrangeStep.swift:62-68` `fit` trả `nil` khi `isRegular` nên bảng giữ cỡ canvas theo bề rộng vùng, còn `ArrangeBoardView.swift:126` ghim `.frame(width: geometry.size.width, height: geometry.size.height)`; `IPadPlayLayout` (dọc) chỉ chia phần cao còn lại cho `.content` chứ không ép bảng co. Cần một `fit` cho iPad (hoặc kẹp chiều cao bảng theo chiều cao vùng).
- **tester 01/12 → ios-dev (T6, lỗi): nút Chơi xong / Kiểm tra trên iPad hẹp hơn 5 pt và lệch tâm 2,5 pt.** Test `SK112PlayIPadUITests/testOneBasketBothWays`, `SK112PlayIPadUITests.swift:99`: `XCTAssertEqualWithAccuracy failed: ("275.0") is not equal to ("280.0") +/- ("2.0") - portrait: the arrow 280 (270.0, 801.5, 275.0, 79.0)`. Tái hiện: iPad dọc, Explorer một giỏ, xếp xong. Mong đợi 280 (canvas `primary('', 280, …)`), tâm 410. Thực tế 275, tâm 407,5. Nguyên nhân: `OneBasketSortStep.swift:578` `doneArrow` có `.padding(.trailing, metrics.gridTrailingInset)` (5 pt, chừa chỗ bóng của ô lưới trên iPhone) nằm **trong** `.frame(width: 280)` của `ipadBody` (`OneBasketSortStep.swift:220-223`). `SortStep.swift:635` `doneButton` có đúng lỗi này → nút 360 sẽ ra 355 (test chưa chạy tới). Nên bỏ inset khi `ipadZones != nil`.
- **tester 01/12 → ios-dev (T7, lỗi của test, không phải của app): `assertHeaderSteps` sai ở màn Chơi Discoverer dọc.** Test `SK112PlayIPadUITests/testDiscovererSortBothWays`, `SK112PlayIPadUITests.swift:157`: `XCTAssertGreaterThan failed: ("351.0") is not greater than ("410.0") - portrait: the steps on the right (351.0, 67.5, 294.25, 41.25)`. App đúng artboard: ở màn Chơi, chip XP đứng **bên phải** ô bước (canvas `iPad-Play-Sort-*`: `steps` rồi `xp_chip` sát lề), nên `lesson.steps` không thể ở nửa phải khi màn chỉ rộng 820. Đối chiếu màn Học (không có chip XP) trong cùng lượt: `lesson.steps` ở `{{465.0, 67.5}, {294.2, 41.2}}` — khung thật 452…788, ô vuông 483…757, **khớp canvas** (svg 336, ô đầu +31, ô cuối kết thúc ở +305). Đề xuất: ở màn Chơi kiểm `lesson.play.xp` sát lề phải và `steps.maxX < xp.minX`, bỏ mốc `width / 2`.
- **tester 01/12 → ios-dev (T8, góp ý): nút loa của bóng nói Chơi trên iPad nằm đè mép trên-phải bóng nói.** Ảnh `…/sk112c/shots-ipad/sk112c-x-onebasket-start-portrait.png`: nút loa nhô lên trên mép bóng nói và ra ngoài mép phải; artboard `iPad-Play-OneBasket-Portrait` để loa **trong** bóng, canh giữa theo chiều cao. Chơi vẫn dùng `messageRow` của iPhone trong khe `.words` thay vì `IPadLeadSpeech` như các màn khác (đã sửa cho Tổng kết ở T2c). Không chặn.
- **tester 01/12 → ios-dev (T9, góp ý): hai chỗ nhỏ trong diff.** (a) Thẻ xem to: `SortStep.ipadZoom` đặt `.padding(pad)` **trước** `.frame(width: 380)` nên bề ngoài thẻ là 380 và ảnh còn 352; canvas để ruột 380 + padding 14 mỗi bên (bề ngoài 408, ảnh 380). Chọn một và ghi vào mô tả token `layout.ipad.zoom_card_width`. (b) `IPadParts.swift` đặt `.accessibilityHidden(true)` rồi `.accessibilityIdentifier("lesson.reward.confetti")` → id không truy vấn được từ UI test; để lại cũng được nhưng đừng dựa vào nó để kiểm hoa giấy.
- **tester 01/12 (vòng 2) → designer (T9a, đề xuất sửa mô tả token):** `layout.ipad.zoom_card_width` hiện ghi "Chơi Discoverer: thẻ xem to nổi giữa vùng kệ; không có hàng giỏ mini, giỏ thật nhận chạm" — không nói 380 là ruột hay bề ngoài, nên vòng 1 app hiểu nhầm (bề ngoài 380, ảnh 352). Canvas `ipad-gen/gen_c.py:165` để `width: 380px; padding: 14px` trên một div **không** `box-sizing: border-box`, tức ruột 380, bề ngoài 408, ảnh 380 × 290. Đề xuất mô tả: **"ruột thẻ 380, padding 14 (bề ngoài 408); ảnh trong thẻ 380 × 290"**, giữ nguyên `$value: 380`. App vòng 2 đã làm đúng cách hiểu này.
- **tester 01/12 (vòng 2) → ios-dev, pm (T10, lỗi của test, tester đã sửa, CHƯA chạy lại):** `SK112PlayIPadUITests/testArrangeBothWays` đỏ ở `SK112PlayIPadUITests.swift:239`: `XCTAssertTrue failed - place 1: Roots and worms, Rễ và giun, tap to take it out`. App **đúng**: thẻ `arrange_soil` đặt vào ô `arrange_s1` vẫn còn đó sau khi xoay (nhãn ô đọc được tên thẻ). Test sai vì mong nhãn chứa chữ "soil" (lấy theo *key*), trong khi nhãn của thẻ `arrange_soil` ở fixture là "Roots and worms / Rễ và giun" (`TestContent/discoverer/fixture-discoverer-arrange/01-…-stack.json`). Đã sửa kỳ vọng thành "roots and worms"; theo luật một lượt **không chạy lại**, nên nhánh Explorer `cycle` của test này (chạy sau chỗ đỏ) vẫn chưa được kiểm — ios-dev hoặc tester kiểm ở lượt kế của mục D.
- **tester 01/12 (vòng 2) → ios-dev (T11, góp ý, cùng loại T6): lưới cố định trên iPad lệch tâm 2,5 pt.** `metrics.gridTrailingInset` (5 pt, chừa bóng ô trên iPhone) vẫn gắn ngoài lưới đã `fixedSize` của iPad: `OneBasketSortStep.swift:608` (kệ), `SortStep.swift:783-784` (kệ Discoverer, cả `.bottom`), `SortStep.swift:495` (hàng giỏ Discoverer), `ArrangeBoardView.swift:349` (kho). Số đo lượt này: kệ một giỏ dọc (89.5, w 636) → tâm 407,5 thay vì 410; kho ráp hình dọc (83.5, w 648) → 407,5; kệ Discoverer dọc (39.5, w 736) và hàng giỏ dọc (85.5, w 644) → 407,5. Không chặn (mắt khó thấy 2,5 pt), nhưng nên bỏ inset khi `ipadZones != nil` cho đồng bộ với T6.
- **tester 01/12 (mục D, vòng 1) → ios-dev (T13, lỗi): bộ đếm câu trên iPad mất nhãn VoiceOver.** `IPadLayoutUITests/testRotationKeepsTheQuizState` đỏ ngay ở lần đọc đầu (iPad dọc, chưa xoay): `IPadLayoutUITests.swift:303: XCTAssertEqual failed: ("") is not equal to ("Câu 3 trên 6")`. Tái hiện: bài mẫu trên iPad, vào Quiz, đọc `lesson.progress`. Mong đợi nhãn "Câu 3 trên 6" (như iPhone, `DiscovererTopBar` đặt `.accessibilityIdentifier` **ngay trên** `ProgressSquares`). Thực tế nhãn rỗng: `IPadQuizParts.swift:196-200` đặt id sau `.padding().frame(height: 56).paperSurface(…)`, nên id rơi vào phần tử bao ngoài không có nhãn, còn nhãn "Câu n trên m" nằm ở phần tử con. Hệ quả thật: VoiceOver không đọc được số câu ở Quiz/Khởi động trên iPad. Đề xuất: đặt `.accessibilityIdentifier("lesson.progress")` trực tiếp trên `ProgressSquares` (hoặc thêm `.accessibilityElement(children: .ignore).accessibilityLabel(a11y)` cho lớp ngoài).
- **tester 01/12 (mục D, vòng 1) → ios-dev (T14, lỗi): thẻ Đúng/Sai Explorer trên iPad cao 252 thay vì 150 của artboard → tràn vùng nội dung và bị cắt đáy.** `SK084ExplorerHintUITests/testReduceMotionStillHints` đỏ: `SK084ExplorerHintUITests.swift:139: XCTAssertLessThanOrEqual failed: ("1048.0") is greater than ("1041.0") - lesson.tf.false (420.0, 768.0, 368.0, 280.0) (cell height 252.0) is under the bar (top 1040.0)`. Tái hiện: iPad dọc, bài `fixture-explorer-ios`, câu Đúng/Sai (ảnh + hai thẻ ngón tay). Mong đợi (canvas `ipad-gen/gen_d.py:131` `hh = 150 if E else 120`, ảnh `max-height: 440` dọc / `360` ngang, `flex: 1` nên co được): ảnh + hai thẻ vừa vùng nội dung, không cuộn, thẻ đúng cách khoang đáy ≥ 28. Thực tế: `ExplorerQuestionStep.trueFalseLayout` (`ExplorerQuestionStep.swift:229-233`) ở nhánh regular trả `metrics.illustration(cellMost 168)` = **252** và ảnh là `IPadQuizMetrics.photo` **400** cố định → 416 + 16 + 258 = 690 > ~616 pt của vùng cuộn: hai thẻ bị `ScrollView` **cắt ngang** (ảnh `…/sk112d/sk084-04-tf-strong.png`: thẻ mất mép dưới và bóng), và chỉ cách mũi tên 20 thay vì 28. `testSingleChoiceAndTrueFalseLadder` xanh nhờ `slack: 9`. Đề xuất: khi `ipadZones != nil` dùng cỡ artboard (thẻ 150 Explorer / 120 Discoverer, ảnh co theo chỗ còn lại, tối đa 440 / 360) thay `illustration(...)`.
- **tester 01/12 (mục D, vòng 1) → ios-dev (T15, lỗi): thẻ lựa chọn ảnh Explorer không co về ô của `IPadGridLayout` → hai thẻ đè nhau, hàng lệch tâm 25 pt.** `SK112QuizIPadUITests/testExplorerQuizBothWays` đỏ ở Khởi động (2 lựa chọn): `SK112QuizIPadUITests.swift:141: XCTAssertEqualWithAccuracy failed: ("435.0") is not equal to ("410.0") +/- ("3.0") - portrait: the row centred in the content zone (180.0, 563.5, 510.0, 298.0)`. Tái hiện: iPad dọc, `fixture-explorer-ios`, câu Khởi động đầu (`w1_bird`, `w1_cat`, ảnh trong fixture là ảnh thiếu → ô giữ chỗ). Mong đợi: hai ô 220 × 270, khe 20, hàng rộng 460 canh giữa vùng (tâm 410). Thực tế: `IPadGridLayout` đặt đúng chỗ (x 180 và 420) nhưng mỗi thẻ tự rộng ~250–270 và cao 298, nên thẻ phải **đè lên mép phải thẻ trái** (ảnh `…/sk112d/x-warmup-crop.png`, trích từ bản ghi màn hình của lượt đỏ) và hàng rộng 510, tâm 435. Nguyên nhân: `ExplorerCardFace` chỉ có `.frame(maxWidth: .infinity, minHeight:…, maxHeight:…)` nên bề rộng nhỏ nhất của ruột (ô giữ chỗ vuông `size = height − 16` = 254) đẩy thẻ rộng hơn ô lưới; `ExplorerQuestionStep.choiceCards` không ghim `width: grid.cell.width`. Ảnh thật dạng ngang thì không thấy (ảnh `…/sk112d/sk084-01-idle.png` 3 thẻ vẫn đều), nhưng bé **offline / ảnh thiếu** sẽ thấy thẻ chồng. Đề xuất: ghim `.frame(width: grid.cell.width)` cho mỗi thẻ ở nhánh iPad (và cho `ContentPicture` đề xuất đúng cỡ ô).
- **tester 01/12 (mục D, vòng 1) → ios-dev, pm (T16, T17 — lỗi của test, tester đã sửa, CHƯA chạy lại):** (T16) `LessonPlayerTests/IPadChoiceGridTests.narrowZoneShrinksCells` viết kỳ vọng `(600 - 32) / 3` đọc thành số nguyên **189**, trong khi lưới trả `568 / 3 = 189,33` (app đúng); đã đổi thành `CGFloat(600 - 2 * 16) / 3`. (T17) `SK112QuizIPadUITests.checkQuestion` mốc `steps.minX > window.width / 3` quá chặt: bộ đếm câu ô vuông (lệch artboard pm đã nhận 01/12) rộng ~247 với 6 câu, nên ô bước bắt đầu ở 247 < 273,3 ở iPad dọc (`XCTAssertGreaterThan failed: ("247.0") is not greater than ("273.33") - portrait: the steps on the right (247.0, 67.5, 294.25, 41.25)`); app vẫn đúng thứ tự và lề của artboard. Đã đổi sang dạng T7: bộ đếm (`lesson.progress` / `lesson.explorer.progress`) sát lề phải ±6, `steps.maxX ≤ counter.minX`, `steps.minX > lesson.back.maxX`.
- **tester 01/12 (mục D, vòng 1) → designer, ios-dev (T18, góp ý): ảnh trong thẻ lựa chọn Explorer trên iPad để quá nhiều khoảng trống.** Thẻ 220 × 270 nhưng `ContentPicture(box: .fillWidth)` giữ tỉ lệ ảnh ngang nên ảnh chỉ cao ~124, hơn nửa thẻ là giấy trống (ảnh `…/sk112d/sk084-01-idle.png`). Trên iPhone thẻ nằm ngang nên không thấy. Artboard `pic_option` để hình gần đầy thẻ. Cần designer chốt: cắt ảnh theo ô (`fill`) hay đổi tỉ lệ ô Explorer trên iPad. Không chặn.
- **designer 01/12 → ios-dev, pm (chốt T18): đổi tỉ lệ ô, không cắt theo ô.** Lỗi gốc ở artboard: `gen_d.py` `pic_option` vẽ hình SVG vuông, trong khi ảnh thật của Explorer theo khung `image-slots.json` là 5:2 (3 lựa chọn) và 17:10 (2 lựa chọn). Ô ảnh trong thẻ 220 × 270 là ~196 × 246 (0,8 : 1); ảnh 5:2 vào đó lệch × 3,1, quá `PictureFit.maxCropRatio` 2,2, nên app không cắt (đúng cái tester thấy). Ép `fill` thì chỉ còn 32 % bề ngang ảnh: mất cánh cò, cánh dơi, đuôi cá (vd ba lựa chọn q4 mới của SK-114). Làm crop riêng cho iPad thì mỗi chỗ có hai file ảnh, gấp đôi việc chọn ảnh và dung lượng gói: không đáng. Chốt số (Explorer, iPad, chọn ảnh ở Khởi động và Quiz):
  - **3 lựa chọn (ảnh 5:2): một cột, ba thẻ chồng dọc, canh giữa vùng nội dung**, như iPhone nhưng to hơn. Dọc: thẻ **424 × 184**, ảnh **400 × 160**, đệm 12, khe 20 → cao 592 (vùng cuộn ~616). Ngang: thẻ **334 × 148**, ảnh **310 × 124**, khe 20 → 484 (vùng ~504 sau vùng an toàn, header 72, khoang 140, lề 28). Ngoại lệ có lý do với quyết định 2 ("≤ 4 luôn một hàng"): ba ô 5:2 một hàng chỉ còn ảnh ~222 × 89.
  - **2 lựa chọn (ảnh 17:10): một hàng hai thẻ 340 × 210, ảnh 316 × 186**, khe 20 → rộng 700, cùng số cho dọc (756) và ngang (712).
  - **4 lựa chọn (ảnh 1:1): giữ một hàng ô vuông** 177 (dọc) / 166 (ngang) như artboard.
  - Ảnh trong thẻ dùng `fill` (phủ ô ảnh, cắt giữa), bỏ `fillWidth`: ô ảnh đã đúng tỉ lệ khung nên chỉ cắt vài phần trăm. Vùng chạm vẫn ≥ 72 (thẻ thấp nhất 148).
  - Việc kéo theo: designer đổi token `layout.ipad.grid.choice_picture_explorer` (thành ba cỡ theo số lựa chọn) và `gen_d.py` (`fmt_pick`, `warmup` Explorer) **sau khi ios-dev sửa xong T13–T15**, để không đổi đích test giữa vòng; ios-dev đổi `IPadChoiceGrid` nhánh Explorer theo số lựa chọn; tester đổi số ô 220 × 270 / 200 × 260 trong `IPadChoiceGridTests` và `SK112QuizIPadUITests`. PM nhận thì designer làm token + artboard lượt kế.
  - Ý kiến thêm, không chặn: Discoverer 2–3 lựa chọn cũng là ảnh 5:2 trong ô 232 × 200, ảnh chỉ còn ~208 × 83 (cùng gốc lỗi). Đề nghị dùng cùng cột thẻ 5:2 như Explorer (tên chồng góc dưới trái như iPhone); từ 4 lựa chọn (ảnh 4:5) dùng ô đứng **200 × 250** dọc / **184 × 230** ngang (3 × 2 cao 516 / 476) thay 232 × 200 / 216 × 196.
- **designer 01/12 → pm (ý kiến về các lệch artboard mục D pm đã nhận, không chặn):**
  - Bộ đếm câu ô vuông thay "Câu 3/6": đồng ý (A2 không chữ, VoiceOver đọc số); artboard sẽ vẽ lại ô vuông cho khớp app ở lượt token T18.
  - Explorer giữ chấm câu trong header: đồng ý, artboard thiếu; thêm vào `gen_d.py` cùng lượt.
  - Không in nhãn hướng dẫn dưới bóng nói: đồng ý cho Explorer. Riêng `multi_choice` Discoverer, "Chọn tất cả đáp án đúng" là luật chơi chứ không chỉ là lời dẫn; đề nghị content-editor thêm chuỗi ở lượt sau (một dòng Be Vietnam Pro 15, chữ phụ `#4E4336`, dưới bóng nói), không chặn.
  - Sai lần 1 không nút "Thử lại": đồng ý (chạm là trả lời từ SK-043); artboard bỏ nút đó.
  - Explorer đúng chỉ mũi tên, không tờ "Great!": đồng ý, với điều kiện thẻ đúng vẫn đóng triện lá tre (dấu Đúng) như iPhone; tester nhìn lại ở vòng sau.
  - Nút Kiểm tra / Xong / Tiếp là nút mũi tên không chữ: đồng ý cho Explorer. Discoverer đọc được chữ; giữ mũi tên cho thống nhất với iPhone cũng được, miễn `accessibilityLabel` là "Kiểm tra" / "Câu tiếp".
  - Tên lựa chọn Discoverer chồng góc dưới trái ảnh (tester ghi): giữ như iPhone; artboard sửa theo.
- **tester 01/12 (vòng 2) → ios-dev (T12, góp ý): thẻ Từ mới iPad nay bị kẹp `maxHeight: grid.cellHeight`.** `ExplorerLearnStep.swift:280` đổi `minHeight:` thành `minHeight: … , maxHeight: grid.cellHeight` để hai cột bằng nhau; với Dynamic Type lớn (AX1 trở lên) chữ từ + nghĩa có thể bị cắt trong ô 150. Chưa kiểm được ở lượt này (test chạy cỡ chữ mặc định). Đề nghị kiểm bằng mắt một lần ở cỡ chữ lớn nhất, hoặc cho ô cao thêm khi `dynamicTypeSize >= .accessibility1`.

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

## Kết quả ios-dev mục C + T1–T3 (01/12)

Chưa commit. Trạng thái mục C: review (chờ tester).

### T1–T3 (lỗi tester mục B)
- **T1 hoa giấy Thưởng iPad:** `IPadStepScreen(confetti:)` vẽ `Confetti` trong nền của chính màn, trên lớp điệp, dưới nội dung; `RewardStep` và `ExplorerRewardStep` nhánh iPad bỏ `.background` ngoài. Có id `lesson.reward.confetti` (ẩn VoiceOver).
- **T2a header iPad:** `ExplorerStepHeader` trên iPad (khi `ipadZones != nil`) dùng `IPadStepSquares`: Discoverer ô có nhãn "Khởi động · Học · Chơi · Quiz" (cột 84), Explorer ô 30 + dòng "bước n · <bước>"; luôn sát lề phải, cao 64 / 72; chip XP Chơi Discoverer cao 56. Tổng kết iPad (`RecapHeader(ipad:)`): Discoverer in tên bài + dòng "Tổng kết", Explorer không chữ (như `header('E')` của canvas); ô bước có nhãn, tất cả lá tre. Chuỗi mới (EN + VI): `lesson.step_caption`, `lesson.recap.header_sub`, `lesson.play.zoom.tap_basket`. iPhone không đổi (`phoneBody`).
- **T2b Từ mới iPad:** chip VI nằm trong thẻ từ (overlay góc dưới phải, chừa padding phải khi có chip); hai cột thẻ bằng nhau.
- **T2c Tổng kết Explorer iPad:** bóng nói ý chính dùng `IPadLeadSpeech` (loa + chip VI trong bóng) thay `ExplorerSpeechRow`; text id `lesson.recap.point_text`; bubble id giữ `lesson.explorer.bubble`.
- **T3:** `onDisappear` của `OneBasketSortStep` (`flying = nil`, `drag = nil`, `settleTouches()`) và `SortStep` (`drag = nil`, `settleTouches()`).

### Mục C: Chơi trên iPad
- Khung chung `IPadPlayLayout` (một `Layout`, vai trò `.words / .lead / .content / .foot` qua `LayoutValueKey`): ngang = cột trái (lời trên, `.lead` phần còn lại, `.foot` đáy) | khe 32 | vùng nội dung; dọc = một cột theo thứ tự các mảnh, `.content` lấy phần cao còn lại. Xoay chỉ đổi tham số → mọi mảnh giữ identity (đĩa trong giỏ, chuyến bay, reveal, thẻ xem to). Thứ tự VoiceOver = thứ tự mảnh (lời → giỏ → kệ). Mỗi mảnh nhận `layoutMetrics.inZone(width:)` của vùng nó đứng.
- **Explorer một giỏ** (`OneBasketSortStep.ipadBody`): cột sân giỏ 452 (lời trên, giỏ ở đáy cột) | kệ 3 cột ô 190 × 180 khe 18 giữa vùng; dọc: lời, sân giỏ, kệ 200 × 180. Giỏ mở 240 × 379, giỏ nhỏ 88 × 139 (`OneBasketLayout.ipad`), ảnh thẻ 156. Xong: ba giỏ đóng 120 (ngang) / 160 (dọc) khe 24, mũi tên 280 × 84 giữa vùng kệ (dọc: dải 260 dưới sân giỏ).
- **Discoverer mọi giỏ** (`SortStep.ipadBody`, chỉ Discoverer): cột 452 lời + 3 giỏ 136 × 215 khe 18 giữa phần còn lại | kệ 4 cột 146 × 170; dọc: lời, giỏ 196 × 309 khe 28, kệ 172 × 176; khe kệ 16. Không cuộn, kéo nhấc ngay (`dragmode.immediate`). Xong: mũi tên 360 giữa vùng kệ.
- **Xem to iPad** (quyết định 6): `ipadZoom` thẻ 380 (ảnh 290, tên, loa 56, "Chạm một giỏ để bỏ vào", nút đóng 56 ở góc thẻ) trên màn điệp 86 % chỉ phủ vùng kệ; không hàng giỏ mini; ba giỏ thật nâng lên (lớp vàng hoè) và nhận chạm → `sortFromZoom`. Khi đang xem to, giỏ đổi nhãn VoiceOver "Xếp vào …" và id `lesson.play.zoom.sort.<group>` (cùng id với giỏ mini của iPhone, nên `PlayDrag.sortAll` và các test chọn giỏ chạy chung không cần nhánh iPad). Sai lần 2: giỏ đúng sáng, hai giỏ kia mờ 40 % như iPhone.
- **arrange_board** (`ArrangeStep.ipadBody`, `ArrangeBoardView(parts: .board / .bank, ipadBank:)`): ngang cột 372 = lời + kho 2 cột (150 × 176 Discoverer, 160 × 160 Explorer, khe 16) + Kiểm tra 340 | bảng giữa vùng phải; dọc: lời, bảng, kho một hàng (số cột vừa 756), Kiểm tra 360 sát phải. Xong: mũi tên cùng chỗ nút Kiểm tra. Kéo thả hệ thống giữa hai `ArrangeBoardView` vẫn chạy.
- Explorer mọi giỏ (`-SKPlayMode all_at_once`, chỉ test) giữ khung giấy 600 cũ trên iPad.

### Quyết định đã ghi (ios-dev, C)
1. Một `Layout` riêng cho Chơi thay `IPadZonesStack`: sân giỏ đổi vùng khi xoay (ngang ở cột trái, dọc ở vùng nội dung), `IPadZonesStack` sẽ dựng lại giỏ và mất trạng thái.
2. Sân giỏ một giỏ ngang: khe giỏ mở–giỏ nhỏ 18 thay 28 để 88 + 240 + 88 vừa cột 452 (canvas 28 tràn 20 pt).
3. Nút xong Chơi vẫn là nút mũi tên (không chữ "Quiz" như artboard), rộng theo artboard (280 Explorer, 360 Discoverer); arrange xong dùng chỗ nút Kiểm tra.
4. Thẻ xem to iPad không là modal VoiceOver (để đi tiếp tới giỏ); thoát bằng cử chỉ escape hoặc nút đóng.
5. VoiceOver arrange: lời → bảng → kho → nút ở cả hai chiều (canvas ngang để kho trước bảng). → designer: nếu muốn kho trước bảng khi ngang, báo lại.
6. Kho arrange ngang 2 cột: bài có > 4 thẻ sẽ cao hơn cột lời (chưa có bài như vậy; chưa co ô).

### Thảo luận (→ designer)
- Nút xong Chơi và Ráp hình: app giữ nút mũi tên như iPhone; artboard có chữ "Quiz". Nếu muốn có chữ cần chuỗi + quyết định chung cho iPhone.

## Kết quả tester mục C vòng 2 (01/12)

**Mục C: ĐẠT** (không có lỗi chặn). T1, T2a–c, T3, T5, T6, T7, T8, T9a, T9b đều đã sửa và kiểm được. Một lỗi mới là lỗi của test, tester tự sửa (T10, chưa chạy lại); hai góp ý mới (T11, T12).

### Lượt test (mỗi máy một lượt, không chạy lại)

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, `SK112PlayIPadUITests` + `IPadLayoutUITests` + `LessonPlayerTests`, log `…/scratchpad/sk112r2/ipad-run.log`):

```
	 Executed 4 tests, with 0 failures (0 unexpected) in 284.360 (284.362) seconds
	 Executed 3 tests, with 1 failure (0 unexpected) in 160.829 (160.830) seconds
	 Executed 7 tests, with 1 failure (0 unexpected) in 445.189 (445.195) seconds
	 Executed 7 tests, with 1 failure (0 unexpected) in 445.189 (445.196) seconds
	 Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.001) seconds
✔ Test run with 256 tests passed after 6.460 seconds.
** TEST FAILED **
```

- `IPadLayoutUITests` **4/4 pass** (gồm `testRotationKeepsTheQuizState`, `testRotationKeepsTheLearnPage`, `testScreensAndScreenshots`, `testHomeTouchTargetsBothWays`).
- `SK112PlayIPadUITests`: `testOneBasketBothWays` **pass**, `testDiscovererSortBothWays` **pass**, `testArrangeBothWays` **fail** — lỗi của **test**, không phải app (T10 dưới).
- `LessonPlayerTests` **256 pass**.

Lượt iPhone 16 `3E0435D8` (`SK071OneBasketUITests`, `SK079DiscovererSortUITests`, `SK080ArrangeUITests`, log `…/scratchpad/sk112r2/iphone-run.log`):

```
	 Executed 10 tests, with 0 failures (0 unexpected) in 368.686 (368.697) seconds
** TEST SUCCEEDED **
```

→ nhánh iPhone không đổi hành vi sau mục C. Hai máy đã `simctl shutdown`.

### Số đo lấy được (in trong log, iPad Air 11-inch M3)
| Màn | Dọc 820 × 1180 | Ngang 1180 × 820 |
| --- | --- | --- |
| Explorer một giỏ | giỏ mở (290, 316, 240 × 379), kệ (89.5, 711, 636 × 378) ô 200 × 180 | giỏ mở (138, 388, 240 × 379) trong cột 452, kệ (526.5, 268.5, 606 × 378) ô 190 × 180 |
| Discoverer mọi giỏ | giỏ (85.5, 290, 644 × 309), kệ (39.5, 684.5, 736 × 368) ô 172 × 176 | giỏ (33.5, 417, 444 × 215) trong cột 452, kệ (516, 273, 632 × 356) ô 146 × 170 |
| arrange_board (stack) | bảng (34.5, 285, 751 × 572) → maxY 857 **trên** kho (83.5, 870, 648 × 176) | kho (57.5, 296, 316 × 368) trong cột 372, bảng (438.5, 143, 707 × 627) |
| Nút | Chơi xong Explorer 280, Discoverer 360, Kiểm tra dọc 360 (maxX = 788) | Kiểm tra ngang 340 trong cột |

### Từng mục
- **T1 hoa giấy Thưởng iPad: ĐẠT** (xác nhận ở mục B vòng 2 và `IPadLayoutUITests/testScreensAndScreenshots` xanh lượt này).
- **T2a, T2b, T2c: ĐẠT.** Header iPad có ô bước **có nhãn** sát lề phải ("Warm-up · Learn · Play · Quiz", Explorer "step 3 · Play"), chip XP Chơi Discoverer cao 56 sát lề; Tổng kết Discoverer có tên bài + "Recap".
- **T3: ĐẠT.** `onDisappear` của `OneBasketSortStep` dọn `flying`, `drag`, `settleTouches()`; `SortStep` dọn `drag` + `settleTouches()` (bước này không có state `flying` riêng, chuyến bay nằm trong `drag`, đã rà `SortStep.swift:55`).
- **T5 bảng tràn lên kho: ĐẠT.** `ArrangeBoardGeometry.of(…heightLimit:)` co bảng theo chiều cao vùng (tối đa 4 vòng, không dưới 0,5); dọc bảng maxY 857 < kho minY 870 (trước: 936 > 870).
- **T6 nút hẹp 5 pt: ĐẠT.** Chơi xong Explorer 280 ±2, Discoverer 360 ±2, Kiểm tra 360 dọc / 340 ngang; `gridTrailingInset` chỉ còn ở nhánh phone.
- **T7: ĐẠT** (test sửa theo pm): `assertHeaderSteps` kiểm chip XP sát lề phải (±6), `steps.maxX < xp.minX`, `steps.minX > width / 3` — xanh ở cả Chơi Discoverer, Ráp hình và màn không có chip XP.
- **T8 loa bóng nói Chơi: ĐẠT** không dùng `IPadLeadSpeech` (theo pm): `messageRow` của `OneBasketSortStep` trên iPad đặt loa **trong** bóng, canh giữa chiều cao, chừa padding phải (`OneBasketSortStep.swift:283-293`); ảnh `…/sk112r2/shots/sk112c-x-onebasket-start-portrait.png` khớp artboard.
- **T9a thẻ xem to: ĐẠT.** `.frame(width: 380)` rồi `.padding(14)` → ruột 380, bề ngoài 408, ảnh 380 × 290; đúng canvas (`gen_c.py:165` `width: 380px; padding: 14px`, div này **không** `box-sizing: border-box` nên 380 là ruột). Đề xuất sửa mô tả token ở Thảo luận.
- **T9b id hoa giấy: ĐẠT**, `accessibilityHidden` chỉ khi VoiceOver bật.

### So ảnh với artboard
Ảnh lượt này: `…/scratchpad/sk112r2/shots/` (12 ảnh: `sk112c-x-onebasket-{start,done}-*`, `sk112c-d-sort-{start,zoom,done}-*`, `sk112c-d-arrange-stack-*`). Artboard dựng sẵn: `…/sk112c/art/`.
- **Chơi Explorer một giỏ** (dọc, ngang): dải lời trên / cột 452 trái, sân giỏ (giỏ mở 240 + hai giỏ nhỏ xếp dọc bên phải), kệ 3 cột — khớp `iPad-Play-OneBasket-Portrait/-Landscape`. Không còn khung giấy 600.
- **Chơi Discoverer mọi giỏ** (dọc, ngang, cả trạng thái xem to): ba giỏ cạnh nhau, thẻ xem to nổi trên màn điệp **chỉ phủ vùng kệ**, không có hàng giỏ mini, ba giỏ thật nâng lên vàng hoè — khớp `iPad-Play-Sort-Portrait-1`, đúng quyết định 6.
- **Ráp hình** (dọc, ngang): dọc = lời · bảng · kho một hàng 4 thẻ · nút sát phải; ngang = cột trái lời + kho 2 cột + Kiểm tra, bảng bên phải — khớp quyết định 8.
- Lệch còn lại là các lệch đã ghi lý do ở mục ios-dev (nút mũi tên thay chữ "Quiz", bóng nói Discoverer không in VI).

### Chưa kiểm
- **Nhánh Explorer của `arrange_board`** (`fixture-explorer-arrange/01`, cycle): test dừng ở lỗi T10 trước khi tới (`continueAfterFailure = false`), theo luật một lượt không chạy lại. Phần Discoverer stack (dọc + ngang) đã xanh.
- Chụp `sk112c-d-arrange-stack-placed-landscape` và `sk112c-x-arrange-cycle-*`: chưa có (cùng lý do).
- VoiceOver thật trên iPad, Dynamic Type lớn ở thẻ Từ mới (nay có `maxHeight` cố định), Split View 1/2 và 1/3, iPad 13 inch, Giảm chuyển động trên nhánh iPad Chơi (test chạy với `-SKReduceMotion YES` nên nhánh động chưa kiểm).

## Kết quả ios-dev mục D + T11, T12 (01/12)

Chưa commit. Trạng thái mục D: review (chờ tester). Lượt này chỉ code + `xcodegen generate` + `xcodebuild build-for-testing` (generic iOS Simulator): `** TEST BUILD SUCCEEDED **`; **chưa chạy test nào** (tester chạy). Nhìn tay một màn: iPad Air 11-inch M3, Khởi động Discoverer dọc (ô ảnh 232 × 200 một hàng, câu hỏi ở dải lời trên); ngang và phiếu kết quả chưa nhìn được (tool simulator không được cấp quyền xoay/chạm), máy đã shutdown.

### Mục D: Khởi động và Quiz trên iPad
- Khung chung `IPadQuestionScreen` (file mới `IPadQuizParts.swift`): `IPadStepScreen` → header → `IPadZonesStack` (vùng lời | vùng nội dung). Vùng nội dung = phần cuộn được (`GeometryReader` + `ScrollView`, `.basedOnSize`: vừa thì canh giữa, chữ to hay biểu đồ dài thì cuộn trong vùng) + **khoang đáy** cao tối thiểu `layout.ipad.result_dock_height` (140). Xoay chỉ đổi `AnyLayout` nên chọn tạm, chữ đã điền, gợi ý đã mở, thẻ đã sai giữ nguyên.
- `DiscovererQuestionStep.ipadBody` / `ExplorerQuestionStep.ipadBody`; iPhone giữ nguyên `phoneBody` (code cũ, chỉ tách ra). Mọi định dạng đi qua cùng khung: chọn ảnh, chọn chữ, Đúng/Sai (kể cả câu của Na), `order_sequence`, `picture_bar_chart`, điền từ, `arrange_board` trong Quiz.
- **Header** (`IPadQuizHeader`): nút đóng, ô bước có nhãn sát phải (`IPadStepSquares`), rồi bộ đếm câu. Discoverer: ô vuông câu trên chip giấy cao 56 (id `lesson.progress`, VoiceOver "Câu n trên m" như cũ). Explorer: nút VI, ô bước, rồi chấm câu (id `lesson.explorer.progress`).
- **Vùng lời**: Discoverer `IPadQuestionBubble` = linh vật (96 ngang / 88 dọc, mặt đổi theo trạng thái) + bóng nói chứa câu hỏi (`lesson.prompt`), nút Gợi ý, nút loa; câu Na giữ `SpeakerLine`; thẻ "Nhớ lại" (Khởi động) và phiếu Gợi ý đã mở (SK-047) nằm dưới bóng nói. Explorer dùng `IPadLeadSpeech` (thêm `note` cho câu Đúng/Sai đầu tiên, `sways`, `keepsBubbleButton` để bóng nói vẫn là nút `lesson.explorer.bubble` khi đang đọc tên).
- **Vùng nội dung**: ảnh câu hỏi theo luật cũ `QuestionPicture` nhưng cỡ iPad, không nhân `illustration` (Đúng/Sai 400 dọc / 300 ngang; trên lựa chọn chữ 380 / 240; trên biểu đồ 120); câu điền từ thành thẻ giấy trong vùng nội dung (giữ id `lesson.prompt`, lời dẫn ở bóng nói đổi id thành `lesson.question` để không trùng); rồi các lựa chọn.
- **Lưới lựa chọn** `IPadChoiceGrid` + `IPadGridLayout` (quyết định 2): ≤ 4 một hàng, 5–6 là 3 × 2, 7–8 là 4 × 2, mỗi hàng canh giữa; ô không vượt token: Discoverer 232 × 200 dọc / 216 × 196 ngang, Explorer 220 × 270 / 200 × 260; 4 ô co theo vùng (177 / 166). Lựa chọn chỉ có chữ: 2 cột, cao 88. Đúng/Sai Explorer khe 20.
- **Khoang đáy** (quyết định 4): chưa xong → nút Xong (`lesson.check`, multi_choice) hoặc Kiểm tra (`lesson.arrange.check`) rộng 360 góc dưới phải; sai còn lượt → phiếu gập `FeedbackSlip` (`lesson.hint`) trong khoang, cạnh nút nếu có. Xong → `IPadResultSheet` trượt lên đúng chỗ đó: dấu ĐÚNG (hoặc linh vật khi hết lượt), lời giải thích (`lesson.result.explanation`), loa, mũi tên 300 (`lesson.result.next`), chip "+XP" vàng hoè nhô qua mép trên phải (`lesson.result.xp`). Explorer: khoang chỉ có mũi tên 220 (`lesson.explorer.next`) góc dưới phải khi xong.
- **Gợi ý SK-084 (Explorer)**: thang gợi ý giữ nguyên (đồng hồ rảnh 8 s, nảy nhẹ sau lần sai, bậc 2 trên đáp án đúng, chạm đáp án đúng để đi tiếp); trên iPad không cần cuộn tới đáp án vì không có thanh nút che (barTop = nil → bậc 2 hiện ngay). Probe `lesson.explorer.hint` vẫn ở màn.
- Sửa kèm: bước câu hỏi đọc `layoutMetrics` **trên** `IPadZonesStack`, nên lưới tính theo khung 600 cũ (ô 170). Nay `metrics` của hai bước câu hỏi = `screenMetrics.inZone(width: ipadContentWidth)` trên iPad (iPhone không đổi).

### T11, T12
- **T11:** bỏ `gridTrailingInset` khi ở iPad: kệ một giỏ (`OneBasketSortStep`), hàng giỏ và kệ Discoverer (`SortStep`, cả `.bottom`), kho `arrange_board` (`ArrangeBoardView`, khi `ipadBank != nil`), lưới Từ mới iPad (`ExplorerLearnStep.ipadWords`), `ExplorerOrderSequence` và các lưới Quiz trên iPad. iPhone giữ inset.
- **T12:** thẻ Từ mới iPad kẹp `maxHeight: 150` chỉ ở cỡ chữ thường; từ `dynamicTypeSize.isAccessibilitySize` thẻ cao theo chữ (không cắt). Hai cột có thể lệch chiều cao ở cỡ AX, chấp nhận.

### Lệch artboard (có lý do)
- Bộ đếm câu Discoverer là ô vuông trên chip, không in "Câu 3/6" / "Nhớ lại · 1/2": A2 giữ header không chữ, VoiceOver vẫn đọc số câu; không thêm chuỗi mới.
- Explorer giữ chấm câu trong header (artboard chỉ có ô bước): bé không còn biết đang ở câu mấy nếu bỏ.
- Không có nhãn hướng dẫn ("Chọn tất cả đáp án đúng"…) dưới bóng nói: A2 nói hướng dẫn chỉ đọc, không in; app chưa có chuỗi đó.
- Sai lần 1 Discoverer: phiếu gập hiện trong khoang đáy, **không** có nút "Thử lại" (artboard có): từ SK-043 chạm là trả lời, bé chạm lại thẻ khác.
- Phiếu kết quả Explorer khi đúng: chỉ mũi tên 220, không có tờ "Great!" (Explorer không in chữ; lời khen ở bóng nói + giọng).
- Nút Kiểm tra/Xong và mũi tên là nút mũi tên (không chữ), như các mục trước.
- Ảnh lựa chọn vẫn `fillWidth` (cắt theo bề ngang, ảnh quá dài thì hiện nguyên): ô 232 × 200 gần 4 : 3 nên ít viền hơn khung 600 cũ.

### Test
- Unit mới `LessonPlayerTests/IPadChoiceGridTests` (số cột theo số lựa chọn, cỡ ô token dọc/ngang, 4 ô co, khung hẹp Split View, lựa chọn chữ 2 cột, khoang 140, nút 300/220).
- UI mới `ScienceKidsUITests/SK112QuizIPadUITests` (bỏ qua trên iPhone): `testDiscovererQuizBothWays` (bài mẫu `LessonFixture`: Khởi động chọn ảnh dọc + ngang, sai lần 1 → phiếu trong khoang, giữ qua xoay, đúng → phiếu kết quả, mũi tên 300; điền từ: câu trong vùng nội dung; multi_choice: Xong 360 góc phải, lựa chọn giữ qua xoay; Đúng/Sai; tới Tổng kết) và `testExplorerQuizBothWays` (`fixture-explorer-ios`: Khởi động ô 220 × 270 / 200 × 260, Đúng/Sai, order_sequence trong vùng nội dung, mũi tên 220 góc phải). Mỗi màn kiểm vùng lời/vùng nội dung, thứ tự VoiceOver `ipad.zone.lead` trước `ipad.zone.content`, ô bước bên phải; chụp `sk112d-*` vào `SK_SHOT_DIR`.
- Sửa `IPadLayoutUITests`: `testScreensAndScreenshots` phần Quiz (kiểm hai vùng thay khung 600, ô 200 dọc / 196 ngang, phiếu kết quả mũi tên 300 ở khoang), `testRotationKeepsTheQuizState` (kiểm hai vùng thay khung 600).
- T10 (nhánh Explorer `cycle` của `testArrangeBothWays`) vẫn chờ tester chạy lại.

### Cho tester
- iPad Air 11-inch M3: `DesignSystemTests`, `LessonPlayerTests`, `IPadLayoutUITests`, `SK112QuizIPadUITests`, `SK112PlayIPadUITests` (T10, T11), `SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad`, `SK084ExplorerHintUITests` (thang gợi ý trên iPad).
- iPhone 16: `LessonUITests`, `SK047FlowUITests`, `SK084ExplorerHintUITests`, `SK084OrderHintUITests`, `SK054ChoiceVoiceOverUITests`, `SK080ArrangeUITests` (nhánh phone không đổi sau khi tách `phoneBody` và `trailingInset`).
- Chưa kiểm: `picture_bar_chart` và lựa chọn chữ trên iPad (bài mẫu không có; chỉ build), Dynamic Type lớn trong khoang đáy (phiếu cao hơn 140 thì khoang lớn lên, vùng cuộn co lại), Split View 1/2, iPad 13 inch, VoiceOver thật.

## Kết quả tester mục D vòng 1 (01/12)

**Mục D: CHƯA ĐẠT** — 3 lỗi app (T13 nhãn VoiceOver bộ đếm câu, T14 thẻ Đúng/Sai Explorer bị cắt, T15 thẻ lựa chọn Explorer đè nhau), 2 lỗi của test tester đã sửa (T16, T17, **chưa chạy lại**), 1 góp ý (T18). Tin tốt: T10 và T11 của vòng trước ĐẠT, `SK112PlayIPadUITests` 3/3 xanh, phần Discoverer của Quiz/Khởi động/phiếu kết quả khớp artboard.

### Lượt test (mỗi máy một lượt, không chạy lại; iPad xong mới bật iPhone)

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112d/ipad-run.log`, `.xcresult` cùng thư mục), đúng lệnh ios-dev đề nghị:

```
	 Executed 4 tests, with 1 failure (0 unexpected) in 299.576 (299.581) seconds
	 Executed 2 tests, with 1 failure (0 unexpected) in 57.518 (57.519) seconds
	 Executed 3 tests, with 0 failures (0 unexpected) in 181.575 (181.579) seconds
	 Executed 2 tests, with 2 failures (0 unexpected) in 75.694 (75.695) seconds
	 Executed 12 tests, with 4 failures (0 unexpected) in 833.379 (833.395) seconds
✔ Test run with 67 tests passed after 0.457 seconds.
✘ Test run with 263 tests failed after 6.130 seconds with 1 issue.
** TEST FAILED **
```

- `DesignSystemTests` **67 pass**. `LessonPlayerTests` **262/263** — chỉ `IPadChoiceGridTests.narrowZoneShrinksCells` đỏ (T16, lỗi của test).
- `IPadLayoutUITests` 3/4: `testScreensAndScreenshots`, `testRotationKeepsTheLearnPage`, `testHomeTouchTargetsBothWays` xanh (phần Quiz mới của `testScreensAndScreenshots` xanh: ô 232 × 200 dọc / 216 × 196 ngang, phiếu kết quả mũi tên 300 trong khoang); `testRotationKeepsTheQuizState` đỏ → **T13 (lỗi app)**.
- `SK112QuizIPadUITests` **0/2**: `testDiscovererQuizBothWays` đỏ ở câu điền từ vì mốc `width / 3` (T17, lỗi của test — Khởi động, sai lần 1, phiếu kết quả đều xanh trước đó), `testExplorerQuizBothWays` đỏ ngay Khởi động → **T15 (lỗi app)**.
- `SK084ExplorerHintUITests` 1/2: `testSingleChoiceAndTrueFalseLadder` xanh (nhờ `slack: 9`), `testReduceMotionStillHints` đỏ → **T14 (lỗi app)**.
- `SK112PlayIPadUITests` **3/3 pass** → **T10 ĐẠT** (nhánh Explorer `cycle` của `testArrangeBothWays` nay chạy hết: log in `arrange portrait/landscape explorer true`), `SK047FlowUITests/testSK112ExplorerLearnRecapRewardOnIPad` pass.
- **T11 ĐẠT** (số đo in trong log, iPad dọc, vùng rộng 756 tâm 410): kệ một giỏ (92, w 636) → 410; kệ Discoverer (42, 736) → 410; hàng giỏ (88, 644) → 410; kho ráp hình (86, 648) → 410 (vòng trước đều 407,5). Ngang cũng khớp tâm vùng (kệ Chơi 832 = tâm vùng 516…1148).

Lượt iPhone 16 `3E0435D8` (log `…/scratchpad/sk112d/iphone-run.log`):

```
	 Executed 34 tests, with 2 tests skipped and 3 failures (3 unexpected) in 2485.051 (2485.083) seconds
Failing tests:
	LessonUITests.testAccessibilityAudit()
	LessonUITests.testFillBlankWrongTwice()
	LessonUITests.testScreenshots()
** TEST FAILED **
```

- **Ba đỏ là lỗi môi trường của tester, không phải lỗi app**: tester truyền `TEST_RUNNER_SK_SCREENSHOT_DIR=…/sk112d/iphone/` mà thư mục chưa có; `LessonUITests` ghi ảnh không tự tạo thư mục (`LessonUITests.swift:409, 465, 507`) → `NSCocoaErrorDomain Code=4 "The file … doesn't exist"`. `testScreenshots` chết ngay ảnh đầu nên gần như chưa kiểm được gì; `testFillBlankWrongTwice` và `testAccessibilityAudit` chết giữa chừng. Theo luật một lượt không chạy lại; thư mục đã được tạo sẵn cho lượt sau. (Đề xuất cho ios-dev: cho `shot` của `LessonUITests` `createDirectory(withIntermediateDirectories:)` như `SK112QuizIPadUITests.shot`.)
- **Các bộ còn lại xanh hết**: `SK047FlowUITests` 9 (1 skip), `SK054ChoiceVoiceOverUITests` 2, `SK071OneBasketUITests` 3, `SK079DiscovererSortUITests` 3, `SK080ArrangeUITests` 3, `SK084ExplorerHintUITests` 2, `SK084OrderHintUITests` 2 → nhánh iPhone không đổi hành vi sau khi tách `phoneBody` và `trailingInset` (riêng phần `LessonUITests` còn thiếu, ghi ở "Chưa kiểm").
- Hai máy đã `simctl shutdown` (`simctl list devices booted` trống).

### So ảnh với artboard (Quiz · Khởi động · phiếu kết quả, dọc + ngang)

Ảnh app: `…/scratchpad/sk112d/` (`sk112d-d-warmup-*`, `sk112d-d-retry-*`, `sk112d-d-result-*`, `ipad-air-11-inch-m3-ipad-11-quiz-*`, `sk084-0*`; bản xoay đúng chiều ở `…/sk112d/rot/`). Artboard dựng lại (tắt animation để không chụp giữa chừng): `…/sk112d/art/` (`iPad-Quiz-*`, `iPad-QuizResult-*`, `iPad-Warmup-*`).

- **Khớp**: hai vùng (cột lời 372 khi ngang, dải lời trên khi dọc), không còn khung giấy 600; ô bước có nhãn + bộ đếm câu sát lề phải; ảnh câu hỏi trong vùng nội dung; lựa chọn Discoverer một hàng 232 × 200 (dọc) / 216 × 196 (ngang) canh giữa vùng; khoang đáy 140 với phiếu gập khi sai lần 1 rồi phiếu kết quả đúng chỗ đó, mũi tên 300 sát mép phải phiếu (maxX = 788 − 16), thẻ "Nhớ lại" trong vùng lời.
- **Lệch đã có lý do ở mục ios-dev và pm đã nhận 01/12**: bộ đếm câu ô vuông thay "Câu 3/6", không nhãn hướng dẫn dưới bóng nói, sai lần 1 không nút "Thử lại", Explorer đúng chỉ mũi tên, Explorer giữ chấm câu trong header — **chấp nhận**, đã ghi để designer xem lại.
- **Lệch chưa có lý do**: T14 (thẻ Đúng/Sai Explorer 252 thay 150 của canvas, bị cắt), T15 (thẻ lựa chọn Explorer không co về ô), T18 (ảnh trong thẻ Explorer để nhiều khoảng trống). Một điểm nhỏ nữa, **không tính lệch mới**: tên lựa chọn Discoverer là nhãn chồng lên góc dưới trái ảnh (luật iPhone SK-043) trong khi artboard in tên **dưới** ảnh trong thẻ — giữ như iPhone là hợp lý, chỉ ghi để designer biết.

### Rà diff `apps/ios` (SK-112 D + T11, T12)

- **Nhánh iPhone**: mọi màn câu hỏi rẽ `if let zones = metrics.ipadZones { ipadBody } else { phoneBody }`; `phoneBody` là code cũ dời nguyên; `trailingInset` chỉ bỏ khi `ipadZones != nil` (`ArrangeBoardView.swift:349`, `OneBasketSortStep.swift:608`, `SortStep.swift:495,784-785`, `ExplorerOrderSequence.swift:94-99`, `ExplorerLearnStep.swift`). Sáu bộ UI test iPhone xanh là bằng chứng chạy (trừ `LessonUITests`).
- **Xoay không dựng lại view**: `IPadQuestionScreen` chỉ đổi tham số `AnyLayout` của `IPadZonesStack`; `.task(id: naming)` và các `.task` SK-084 dời lên `Group` bọc hai nhánh nên không chạy lại khi xoay. Phiếu gập giữ qua xoay (`sk112d-d-retry-*` và test xanh), lựa chọn multi_choice giữ qua xoay (test xanh).
- **`metrics` của hai bước câu hỏi** nay là `screenMetrics.inZone(width: ipadContentWidth)` — đúng, vì bước đọc environment **trên** `IPadZonesStack`; compact không đổi (`ipadZones == nil` trả `screenMetrics`).
- `IPadChoiceGrid` thuần, không SwiftUI, có unit test; cỡ ô lấy từ `Tokens.Layout.Ipad.Grid.choicePicture*` (232/200, 220/270, khe 16/20) đúng token; các số không có token (300/220, 140, 88, 150) có ghi nguồn canvas trong `IPadQuizMetrics`.
- Không thấy secret, màu hard-code hay chuỗi hiển thị hard-code mới; không thêm khoá chuỗi mới (mọi khoá dùng trong `IPadQuizParts.swift` đã có đủ `en` + `vi` trong `Localizable.xcstrings`, kiểm bằng script: 0 khoá `lesson.*` thiếu `en` hoặc `vi`).
- Một chỗ đáng ngờ còn lại (chưa phải lỗi): `IPadQuestionScreen` để `GeometryReader` + `ScrollView` và khoang đáy trong cùng một `VStack`; nếu phiếu kết quả cao hơn 140 (Dynamic Type lớn) thì vùng cuộn co lại — chưa kiểm được ở cỡ chữ lớn.

### Chưa kiểm

- `LessonUITests` trên iPhone (3 test chết vì thư mục ảnh, xem trên) — cần ở lượt sau.
- `picture_bar_chart`, lựa chọn chỉ có chữ, `arrange_board` **trong Quiz** trên iPad (bài mẫu không có; `IPadChoiceGrid.texts` mới chỉ có unit test).
- Dynamic Type lớn (khoang đáy, thẻ Từ mới T12), VoiceOver thật trên iPad, Split View 1/2 và 1/3, iPad 13 inch, Giảm chuyển động ở nhánh iPad Quiz (test chạy `-SKReduceMotion YES` nên nhánh có animation chưa kiểm).
- Hai test tester vừa sửa (T16 `IPadChoiceGridTests.narrowZoneShrinksCells`, T17 `SK112QuizIPadUITests.checkQuestion`) **chưa chạy lại** — chạy cùng lượt sửa T13–T15 của ios-dev.

## ios-dev mục D vòng 2 (01/12)

Chưa commit. Lượt này chỉ code + `xcodegen generate` + `xcodebuild build-for-testing -destination 'generic/platform=iOS Simulator'`: `** TEST BUILD SUCCEEDED **` (log `…/scratchpad/sk112d-r2-build.log`). **Chưa chạy test nào, không boot simulator** (tester chạy).

- **T13 (sửa):** `IPadQuizParts.swift` `IPadQuizHeader.counter`: `.accessibilityIdentifier("lesson.progress")` đặt ngay trên `ProgressSquares` (trước `.padding/.frame/.paperSurface`), như `DiscovererTopBar` của iPhone → phần tử có id mang nhãn "Câu n trên m".
- **T14 (sửa):** Đúng/Sai Explorer trên iPad theo `fmt_tf`: thẻ **150** (`IPadQuizMetrics.trueFalseHeight`, không còn `illustration(168)` = 252), ngón tay **104** (`trueFalseGlyph`). Ảnh câu hỏi co giãn: `IPadQuestionScreen` đưa chiều cao phần cuộn (trên khoang đáy) xuống environment `ipadContentRoom`; `IPadContentRoom` đọc nó và `IPadQuizMetrics.trueFalsePhoto(room:…)` = chỗ còn lại − khe 16 − thẻ 150 − đệm 6, kẹp **120…440 dọc / 360 ngang**. iPad Air 11" dọc (~616): ảnh 440, ảnh + thẻ = 612, không cuộn, thẻ nằm trọn trên khoang. Chỗ quá thấp (Dynamic Type lớn ở khoang) thì ảnh xuống 120 rồi vùng mới cuộn. Discoverer Đúng/Sai không đổi (400 + 150 vừa vùng; artboard 120 cho Discoverer chưa áp, ngoài T14). iPhone và Split View không vùng (`ipadZones == nil`) giữ luật SK-084 cũ. Unit `IPadChoiceGridTests.explorerTrueFalsePhotoFlexes` (thêm cuối file, không đụng phần T16 tester sửa).
- **T15 (sửa):** `ExplorerQuestionStep.choiceCards` nhánh iPad: mỗi thẻ ghim `.frame(width: grid.cell.width)`, ảnh ghim `width: cell.width − 16` rồi mới `clipShape` → ô giữ chỗ vuông (ảnh thiếu, `height − 16` = 254) bị cắt trong ô 204 thay vì đẩy thẻ rộng ra; hàng 2 thẻ = 460, tâm theo vùng. iPhone: `frame(width: nil)` không đổi gì.
- **T18 (để nguyên):** lúc làm chưa có chốt designer trong Thảo luận (cắt ảnh `fill` hay đổi tỉ lệ ô Explorer iPad); ảnh lựa chọn vẫn `fillWidth`. Làm tiếp khi designer chốt.
- **LessonUITests (đề xuất tester mục D vòng 1):** mọi chỗ ghi ảnh (`SK_SCREENSHOT_DIR`, `SK_CONTRAST_SHOT_DIR`) đi qua `savePNG(_:in:named:)` tự `createDirectory(withIntermediateDirectories: true)` như `SK112QuizIPadUITests.shot`.
- Giữ nguyên hai test tester đã sửa (T16 `IPadChoiceGridTests.narrowZoneShrinksCells`, T17 `SK112QuizIPadUITests.checkQuestion`).

### Cho tester (vòng 2)
- iPad Air 11-inch M3 (một lượt): `LessonPlayerTests` (T16 + test T14 mới), `IPadLayoutUITests/testRotationKeepsTheQuizState` (T13) và cả bộ `IPadLayoutUITests`, `SK112QuizIPadUITests` (T15, T17), `SK084ExplorerHintUITests` (T14: `testReduceMotionStillHints` slack 0).
- iPhone 16 (một lượt): `LessonUITests` (thư mục ảnh tự tạo; trước đó 3 test chết vì thiếu thư mục), `SK084ExplorerHintUITests` (nhánh phone Đúng/Sai không đổi).
- Chưa kiểm (ios-dev): chưa nhìn màn nào ở lượt này; ngang của Đúng/Sai Explorer (vùng ngang ~ thấp hơn, ảnh ≤ 360) chỉ tính, chưa đo.

## Kết quả tester mục D vòng 2 (01/12)

**Mục D: ĐẠT.** T13, T14, T15, T16 sửa đúng và kiểm được; không có lỗi app mới. Hai đỏ còn lại là **lỗi của test** (T19, T20), tester đã sửa và chứng minh app đúng bằng số đo của chính lượt này, theo luật một lượt **chưa chạy lại**. Một góp ý nhỏ (T21). Lượt iPhone xanh hết → nhánh phone không đổi, và ba test chết vì thư mục ảnh ở vòng 1 nay chạy được.

### Lượt test (mỗi máy một lượt, không chạy lại; iPad xong mới bật iPhone)

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112d2/ipad-run.log`, `.xcresult` cùng thư mục; `-only-testing` đúng danh sách "Cho tester (vòng 2)"):

```
	 Executed 4 tests, with 0 failures (0 unexpected) in 312.518 (312.523) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 57.311 (57.312) seconds
	 Executed 2 tests, with 2 failures (0 unexpected) in 11.310 (11.311) seconds
	 Executed 8 tests, with 2 failures (0 unexpected) in 381.139 (381.149) seconds
	 Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.001) seconds
✔ Test run with 67 tests passed after 0.424 seconds.
✔ Test run with 264 tests passed after 6.182 seconds.
Failing tests:
	SK112QuizIPadUITests.testDiscovererQuizBothWays()
	SK112QuizIPadUITests.testExplorerQuizBothWays()
** TEST FAILED **
```

- `DesignSystemTests` **67 pass**. `LessonPlayerTests` **264 pass** (263 → 264 vì test T14 mới `IPadChoiceGridTests.explorerTrueFalsePhotoFlexes`; `narrowZoneShrinksCells` xanh → **T16 ĐẠT**).
- `IPadLayoutUITests` **4/4 pass** (`testRotationKeepsTheQuizState` 81 s, `testScreensAndScreenshots` 155 s, `testRotationKeepsTheLearnPage`, `testHomeTouchTargetsBothWays`).
- `SK084ExplorerHintUITests` **2/2 pass**: `testReduceMotionStillHints` (slack **0**, chính test đỏ ở T14) 19 s, `testSingleChoiceAndTrueFalseLadder` 38 s. File test này **không sửa gì** (`git diff` trống) → T14 được chứng minh bằng test có sẵn.
- `SK112QuizIPadUITests` **0/2** — cả hai đỏ ở lần kiểm **đầu tiên** (5,7 s và 5,6 s), đều là lỗi của test (T19, T20 dưới); không có khẳng định nào về app sai.

Lượt iPhone 16 `3E0435D8` (log `…/scratchpad/sk112d2/iphone-run.log`):

```
	 Executed 9 tests, with 1 test skipped and 0 failures (0 unexpected) in 821.939 (821.948) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 56.785 (56.787) seconds
	 Executed 11 tests, with 1 test skipped and 0 failures (0 unexpected) in 878.725 (878.737) seconds
** TEST SUCCEEDED **
```

- `LessonUITests` **8 pass, 1 skip** (`testGoldenPathWithSystemReduceMotion`, skip có sẵn): `testAccessibilityAudit`, `testFillBlankWrongTwice`, `testScreenshots` — ba test chết ở vòng 1 vì thiếu thư mục ảnh — **nay xanh**, 27 ảnh ghi ra `…/sk112d2/iphone/`. `SK084ExplorerHintUITests` **2/2** → nhánh phone của Đúng/Sai không đổi sau T14.
- Hai máy đã `simctl shutdown` (`simctl list devices booted` trống). VOLUME_DOWN ×20: phiên tester **không có** tool `mcp__Claude_Code_iOS_Simulator__control`; UI test chạy tắt tiếng qua `SKApp.make()` (SK-113), không mở app tay.

### Từng mục

- **T13 bộ đếm câu mất nhãn VoiceOver: ĐẠT.** `testRotationKeepsTheQuizState` in `rotation: 'Câu 3 trên 6' and picks ["q3_island", "q3_river"] kept through landscape left, portrait, landscape right, portrait` — phần tử `lesson.progress` trên iPad nay mang nhãn, giữ qua 4 lần xoay cùng hai lựa chọn đã đánh dấu.
- **T14 thẻ Đúng/Sai Explorer bị cắt: ĐẠT.** `testReduceMotionStillHints` với `slack: 0` xanh (`assertAboveTheBar`: đáy thẻ + 28 ≤ mép thanh). Ảnh `…/sk112d2/ipad/sk084-04-tf-strong.png` (và `-13-rm-tf-strong`): ảnh con trâu co lại, hai thẻ ngón tay **nguyên vẹn** (không mất mép dưới, không mất bóng) và nằm trọn trên khoang mũi tên. Unit `explorerTrueFalsePhotoFlexes` kiểm 440 dọc / 360 ngang / 120 khi vùng thấp.
- **T15 thẻ lựa chọn Explorer đè nhau: ĐẠT phần đo được.** Khởi động `fixture-explorer-ios` (hai lựa chọn, ảnh **thiếu** → ô giữ chỗ vuông, đúng ca gây lỗi): hai thẻ `(180, 563.5, 220 × …)` và `(420, 563.5, 220 × …)` — bề rộng đúng ô 220, khe 20, hàng 180…640 **tâm 410** = tâm vùng (vòng 1: thẻ ~250–270 rộng, hàng 510, tâm 435, đè nhau). Các khẳng định "một hàng", "trong vùng nội dung", "vùng chạm ≥ 71,5", "tâm vùng" đều xanh trước chỗ đỏ T20. Ảnh thật: `…/sk112d2/ipad/sk084-01-idle.png` ba thẻ đều nhau, không đè.
- **T16: ĐẠT** (`LessonPlayerTests` 264 pass).
- **T17 (sửa của tester vòng 1): phải sửa lại** vì chính T13 đổi phần tử mang id → T19.
- **T18**: để nguyên theo pm (làm ở D2). Ảnh `sk084-01-idle.png` cho thấy rõ: thẻ 220 × 270 nhưng ảnh 5:2 chỉ cao ~124, hơn nửa thẻ là giấy trống.

### Lỗi của test (tester đã sửa, CHƯA chạy lại)

- **T19 → ios-dev, pm (lỗi của test, hệ quả của T13): `checkQuestion` mong bộ đếm câu sát lề phải.** `SK112QuizIPadUITests.swift:50` qua `checkQuestion` (dòng 224 cũ): `XCTAssertEqualWithAccuracy failed: ("772.0") is not equal to ("788.0") +/- ("6.0") - portrait: the counter at the right margin (722.0, 77.0, 50.0, 24.0)`. **App đúng**: T13 dời `.accessibilityIdentifier("lesson.progress")` xuống thẳng `ProgressSquares` (`IPadQuizParts.swift:239-243`), mà `ProgressSquares` nằm **trong** chip giấy với `.padding(.horizontal, IPadQuizMetrics.counterPadding)` = 16 → phần tử test đọc kết thúc ở 788 − 16 = 772, chip vẫn chạm lề 788. Chấp nhận đánh đổi này để VoiceOver đọc được số câu (T13). Đã đổi thành: `counter.maxX ≤ lề + 1` **và** `≥ lề − 17` (chừa padding chip; chấm câu Explorer không có chip nên chạm lề).
- **T20 → ios-dev, pm (lỗi của test): `checkSize` đo đúng thẻ của đáp án đúng, thẻ này có mỏ neo cuộn vô hình của SK-084.** `SK112QuizIPadUITests.swift:141`: `XCTAssertEqualWithAccuracy failed: ("298.0") is not equal to ("270.0") +/- ("1.5") - portrait: cell height (180.0, 563.5, 220.0, 298.0)`. **App đúng**: 298 − 270 = 28 = `ExplorerTrueFalseLayout.barGap`; `RightAnswerMark` (`ExplorerQuestionStep.swift:561-570`) gắn cho **riêng** lựa chọn đúng một `Color.clear` cao `barGap` rồi `.offset(y: barGap)`, tức một dải vô hình 28 pt **dưới** thẻ để cuộn tới đáp án; XCUITest gộp dải này vào khung của nút. Thẻ thật cao đúng 270: ô giữ chỗ 254 (= 270 − 2 × 8) + đệm 16 = 270, và `ExplorerCardFace` kẹp `maxHeight: height`. Mỏ neo có sẵn từ SK-084 trên iPhone, không phải việc của SK-112 (test iPhone `assertAboveTheBar` cũng cộng 28 vào đáy thẻ). Đã đổi: lấy **chiều cao nhỏ nhất** trong hàng thẻ (thẻ không phải đáp án đúng) để so với ô token.

### Góp ý

- **T21 → ios-dev (góp ý, không chặn, có sẵn từ SK-084):** dải `Color.clear` của `RightAnswerMark` làm khung phần tử (và do đó khung con trỏ VoiceOver) của thẻ đáp án đúng cao hơn thẻ 28 pt, lệch với các thẻ khác; đồng thời khiến mọi phép đo UI test trên thẻ đó phải trừ đi 28. Nếu dùng `.overlay`/`.background` **không ảnh hưởng accessibility** (`.accessibilityHidden(true)` đã có, nhưng khung vẫn gộp) hoặc đặt mỏ neo ra ngoài nút (một `Color.clear` riêng dưới hàng thẻ) thì thẻ đúng và thẻ sai có cùng khung. Không chặn.

### So ảnh với artboard

Ảnh lượt này: `…/scratchpad/sk112d2/ipad/` (19 ảnh `IPadLayoutUITests` + 8 ảnh `sk084-*`), iPhone: `…/sk112d2/iphone/` (27 ảnh). Artboard dựng sẵn vòng 1: `…/sk112d/art/`.
- `ipad-11-quiz-portrait` / `-landscape`, `-11-quiz-result-portrait`: như vòng 1 (hai vùng, ô 232 × 200 dọc / 216 × 196 ngang, phiếu kết quả mũi tên 300 trong khoang) — mã màn Discoverer không đổi ở vòng này.
- Đúng/Sai Explorer dọc (`sk084-04-tf-strong`): bóng nói + linh vật ở dải lời trên, ảnh co ~440, hai thẻ 150 nguyên vẹn, mũi tên 220 góc dưới phải — **khớp `fmt_tf` của artboard**, hết lệch T14.
- Chọn ảnh Explorer (`sk084-01-idle`): ba thẻ một hàng, đều nhau, canh giữa vùng — khớp quyết định 2; còn lệch T18 (ảnh 5:2 trong ô 220 × 270 để trống hơn nửa thẻ), đã có chốt designer, làm ở D2.
- **Chưa có ảnh**: `sk112d-x-warmup-*`, `sk112d-d-*` của lượt này (hai test `SK112QuizIPadUITests` dừng trước khi chụp).

### Rà diff `apps/ios` (phần mới của vòng 2)

- `IPadQuizParts.swift` (T13, T14): id đặt đúng chỗ như `DiscovererTopBar`; `ipadContentRoom` là `EnvironmentKey` `private` trong file, `IPadContentRoom` chỉ đọc — không ảnh hưởng iPhone (`nil` ngoài `IPadQuestionScreen`, và `trueFalsePhoto(room: nil)` trả cỡ tối đa).
- `ExplorerQuestionStep.swift` (T14, T15): nhánh iPad chỉ chạy khi `metrics.ipadZones != nil`; `trueFalseLayout` thêm nhánh iPad **trước** `guard`, nhánh phone giữ nguyên; `.frame(width: cellWidth)` và `.frame(width: pictureWidth)` đều `nil` trên iPhone (không đổi gì). Lượt iPhone xanh là bằng chứng chạy.
- `LessonUITests.swift`: mọi chỗ ghi ảnh đi qua `savePNG` có `createDirectory(withIntermediateDirectories: true)`.
- Không thấy secret, màu hoặc chuỗi hiển thị hard-code mới; các số mới (150, 104, 120/360/440) có ghi nguồn canvas trong `IPadQuizMetrics`.

### Chưa kiểm

- **Cả bộ `SK112QuizIPadUITests` chưa bao giờ chạy hết** (vòng 1 và vòng 2 đều dừng ở khẳng định đầu). Phần chưa có test nào xác nhận trên iPad: Discoverer câu điền từ, `multi_choice` (nút Xong 360, giữ lựa chọn qua xoay), Đúng/Sai Discoverer, và toàn bộ Explorer sau Khởi động (Đúng/Sai trong Quiz, `order_sequence`, mũi tên 220) ở **cả hai chiều**. Hai sửa test T19, T20 cũng chưa chạy lại. → chạy đầu lượt D2.
- `picture_bar_chart`, lựa chọn chỉ có chữ, `arrange_board` trong Quiz trên iPad (bài mẫu không có).
- Dynamic Type lớn (khoang đáy, thẻ Từ mới T12), VoiceOver thật trên iPad, Split View 1/2 và 1/3, iPad 13 inch, Giảm chuyển động ở nhánh iPad Quiz (test chạy `-SKReduceMotion YES`).
- Dòng tự tạo thư mục ảnh của `LessonUITests` **chưa thật sự chạy**: thư mục `SK_SCREENSHOT_DIR` được tạo sẵn theo yêu cầu lượt chạy, còn `SK_CONTRAST_SHOT_DIR` (thư mục chưa có) không sinh ảnh nào vì lượt audit không có ô nào lệch tương phản.

