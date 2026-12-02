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
| A | Trang chủ / Hành trình, chọn chủ đề, danh sách bài, onboarding | artboard iPad dọc + ngang | làm theo canvas | done (tester ĐẠT 02/12 vòng 3, đã commit) |
| B | Học (trang nhóm, "Bé có biết?", Từ mới), Tổng kết bài, Thưởng | như trên | như trên | todo |
| C | Chơi: giỏ Explorer một giỏ, giỏ Discoverer mọi giỏ, màn phóng to, `arrange_board` 4 layout | như trên | như trên | tester ĐẠT 01/12 (vòng 2), chờ pm nghiệm thu |
| D | Quiz mọi format + Khởi động (chọn ảnh, chọn chữ, Đúng/Sai, `order_sequence`, `picture_bar_chart`, điền từ…), phiếu kết quả, gợi ý SK-084 | như trên | như trên | D + D2 tester ĐẠT 02/12 |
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
- **tester 02/12 vòng 3 → pm (mục A): ĐẠT, đã commit.** Một lượt, một máy iPad Air `9AE0EA6E`: `SK112HomeIPadUITests` **4/4 ✔** (76,1s), cả bốn màn đo được ở cả hai chiều. A-1 đóng (cột Hồ sơ dọc đo bằng avatar ra đúng 90…730; 654 là khung a11y của `TextField`, app không sai); A-2 và SK-095 đã xanh ở vòng 2, code app không đổi từ đó. Số đo, rà diff test và so ảnh với artboard ở mục "## Tester mục A vòng 3 (02/12)"; 4 góp ý không chặn ở cuối mục đó (nút Tiếp lệch cột ở Chào mừng dọc, dải tab che thẻ cuối ở Trang chủ dọc, `if start.exists` nuốt điều kiện, và Split View / VoiceOver / Giảm chuyển động mục A **chưa kiểm**).
- **tester 02/12 vòng 2 → ios-dev (mục A): KHÔNG ĐẠT, chưa commit.** A-2 và SK-095 xanh (iPhone 16: `OnboardingUITests` 10 ✔/1 skip, `InfoPlistTests` 13/13 ✔). **A-1 vẫn chặn**: đo pixel ảnh chụp xác nhận giấy ô tên đúng 90…730 (cột 640) nên app không sai, nhưng vùng `ipad.zone.content` lấy hợp khung con nên cũng báo 654 → `SK112HomeIPadUITests.swift:79` đỏ, Trang chủ và Chủ đề iPad vẫn chưa đo được. Chi tiết và đề xuất ở mục "## Tester mục A vòng 2 (02/12)".

- **tester 02/12 → ios-dev (mục A + nợ SK-101): KHÔNG ĐẠT, chưa commit.** Hai lỗi, chi tiết (bước tái hiện, số đo, file:dòng) ở mục "## Tester mục A (02/12)" cuối ticket: **A-1 lỗi chặn** — Hồ sơ của bé iPad dọc rộng 654 > 640 nên `SK112HomeIPadUITests.swift:71` đỏ và test dừng trước khi đo Trang chủ/Chủ đề (`ProfileSetupScreen.swift:93`, `:131`); **A-2 lỗi** — `OnboardingUITests.swift:199` còn mong đợi "Scientist học thử Discoverer" trong khi SK-101 đã có bài Scientist. Phần còn lại xanh: `LayoutMetricsTests` 15/15, `ScientistBlocksTests` 6/6, SK080 4/4, SK101 3/3, chạm iPad ≥ 48 cả hai chiều; nợ SK-101 (a) và (b) coi như đạt theo ảnh.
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

- **ios-dev 01/12 (D2) → content-editor: duyệt chuỗi luật `multi_choice` Discoverer.** Key `lesson.multi.instruction` trong `apps/ios/ScienceKids/Resources/Localizable.xcstrings`: EN "Choose all the right answers." (đề xuất), VI "Chọn tất cả đáp án đúng." (chữ designer). Hiện dưới bóng nói ở iPad (Be Vietnam Pro 15, `Tokens.Role.textSecondary`). Thêm key VoiceOver `lesson.quiz.next_question` EN "Next question" / VI "Câu tiếp" cho mũi tên sang câu kế. Đổi chữ thì sửa thẳng trong file đó (hoặc ghi vào đây, ios-dev sửa).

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


## Kết quả designer T18 (01/12)

Làm token `layout.ipad.grid.*` và artboard mục D theo chốt T18 + các lệch pm nhận ("pm chốt (01/12, lượt 2)"). Không sửa `apps/ios`, chưa chạy `npm run export:swift` vào app, không publish canvas, không commit.

### Token: đổi tên lá (ios-dev đổi `IPadChoiceGrid`, tester đổi số trong `IPadChoiceGridTests`, `SK112QuizIPadUITests`)
Bỏ hai lá cũ:
- `layout.ipad.grid.choice_picture_explorer` (`Tokens.Layout.Ipad.Grid.choicePictureExplorer`, ô 220 × 270 / 200 × 260)
- `layout.ipad.grid.choice_picture_discoverer` (`Tokens.Layout.Ipad.Grid.choicePictureDiscoverer`, ô 232 × 200 / 216 × 196)

Thay bằng nhóm `layout.ipad.grid.choice_picture` (Swift `Tokens.Layout.Ipad.Grid.ChoicePicture.*`, 13 lá). `grid` không có bề rộng nên mỗi cỡ có thêm một lá `_width` (bề ngoài thẻ):

| Lá | Swift | Giá trị | Dùng khi |
| --- | --- | --- | --- |
| `column_portrait` + `column_portrait_width` | `columnPortrait`, `columnPortraitWidth` | 1 cột, thẻ 424 × 184, khe 20 | Dọc: Explorer 3 lựa chọn; Discoverer 2–3 (ảnh 5:2) |
| `column_landscape` + `column_landscape_width` | `columnLandscape`, `columnLandscapeWidth` | 1 cột, thẻ 334 × 148, khe 20 | Ngang, như trên |
| `pair` + `pair_width` | `pair`, `pairWidth` | 2 cột, thẻ 340 × 210, khe 20 | Explorer 2 lựa chọn (17:10), dọc và ngang |
| `square_portrait` | `squarePortrait` | 4 cột, ô vuông 177, khe 16 | Dọc: Explorer 4 lựa chọn (1:1) |
| `square_landscape` | `squareLandscape` | 4 cột, ô vuông 166, khe 16 | Ngang: Explorer 4 lựa chọn |
| `tall_portrait` + `tall_portrait_width` | `tallPortrait`, `tallPortraitWidth` | 3 cột, ô 200 × 250, khe 16 | Dọc: Discoverer ≥ 4 (4:5); 5–6 là 3 × 2 (cao 516); 4 một hàng co rộng về 177, cao giữ 250 |
| `tall_landscape` + `tall_landscape_width` | `tallLandscape`, `tallLandscapeWidth` | 3 cột, ô 184 × 230, khe 16 | Ngang: như trên; 3 × 2 cao 476; 4 một hàng co về 166, cao giữ 230 |
| `picture_inset` | `pictureInset` | 12 | Đệm giấy quanh ảnh: ô ảnh = thẻ − 24 mỗi chiều (400 × 160, 310 × 124, 316 × 186, 153, 142, 176 × 226, 160 × 206); tên Discoverer chồng cách mép ảnh 12 |

- Ảnh trong thẻ `fill` (phủ ô ảnh, cắt giữa), bỏ `fillWidth`.
- Lựa chọn chỉ có chữ (`texts`) đang lấy khe từ `choicePictureDiscoverer.columnGap` (16): đổi sang `ChoicePicture.squarePortrait.columnGap` (cùng 16) hoặc một hằng riêng.
- Explorer có 5+ lựa chọn chưa có trong nội dung; nếu gặp thì dùng `square_*` theo luật 3 × 2 / 4 × 2.
- `layout.ipad.zoom_card_width` (T9a): giữ `$value` 380, mô tả nay ghi "ruột thẻ 380, padding 14 (bề ngoài 408); ảnh trong thẻ 380 × 290", có nguồn.
- Đếm lá: 218 → 229 (`node scripts/export-swift.mjs --out <scratchpad>`: 229 lá = 229 hằng, sinh được `Tokens.Layout.Ipad.Grid.ChoicePicture`).

### `npm test` (packages/design-tokens): 8 qua, 2 đỏ, **lệch dự kiến**
Đỏ: `committed Tokens.swift is up to date` và `CLI --check …` vì `apps/ios/Packages/SKKit/Sources/DesignSystem/Generated/Tokens.swift` chưa sinh lại (thiếu 13 lá `layout.ipad.grid.choice_picture.*`, thừa `choice_picture_explorer`, `choice_picture_discoverer`). ios-dev chạy `cd packages/design-tokens && npm run export:swift` đầu D2, cùng lúc đổi `IPadChoiceGrid` (app sẽ không build tới khi đổi vì hai hằng cũ biến mất). `TokensExportTests` của SKKit cũng đỏ tới lúc đó.

### Artboard (`design/play-ui/ipad-gen/gen_d.py`, chạy lại sinh 6 file `iPad-{Quiz,QuizResult,Warmup}-{Portrait,Landscape}.dc.html`)
- `fmt_pick`, `warmup` Explorer: cỡ thẻ theo số lựa chọn như bảng trên (hàm `pick_cells`, thẻ mới `pic_card`: ảnh phủ ô ảnh, đệm 12). Board Quiz có tweak mới `choices` (2, 3, 4, 6 Discoverer); chỉ đổi định dạng chọn ảnh.
- Discoverer: tên lựa chọn là chip giấy chồng góc dưới trái ảnh (như iPhone SK-043); `multi_choice` (6) có ô đánh dấu 28 góc trên phải, dòng "Chọn tất cả đáp án đúng." dưới bóng nói (Be Vietnam Pro 15, `#4E4336`; **chữ nháp, content-editor chốt chuỗi**) và nút mũi tên 360 aria-label "Kiểm tra". Chạm là trả lời ở mọi định dạng khác: bỏ nút Kiểm tra ở chọn 1 ảnh, chọn chữ, Đúng/Sai, biểu đồ, điền từ và Khởi động Discoverer; bỏ mọi nhãn hướng dẫn dưới bóng nói khác.
- Header: Discoverer ô vuông câu 22 khe 6 trên chip giấy 56 (aria "Câu 3 trên 6"), Explorer chấm câu 24 / hiện tại 30, khe 9 (xong gỉ đồng, hiện tại vàng hoè, còn lại lõm). Khởi động: 2 ô.
- Phiếu kết quả: Discoverer đúng = triện + lời giải thích + loa + mũi tên 300 (aria "Câu tiếp") + chip XP; sai lần 1 = mẩu giấy gập trong khoang, **không nút "Thử lại"** (multi giữ Kiểm tra cạnh mẩu); hết lượt = linh vật + đáp án + mũi tên. Explorer đúng = chỉ mũi tên 220 (aria "Câu tiếp"), thẻ đúng vẫn đóng triện lá tre. Gợi ý bậc 2: bàn tay đặt bên phải thẻ đúng (cột thẻ).
- `canvas_update.py`: idempotent (gỡ mọi hậu tố "· cũ (khung 600), thay bằng iPad-… SK-112" rồi gắn một lần); đã chạy hai lần liên tiếp, kết quả như nhau; 6 tiêu đề hết lặp. Ghi chú `ipad112Rules`, `ipad112Quiz`, `ipad112QuizResult`, `ipad112Warmup` cập nhật số T18.
- Đã chụp Chrome headless mọi khối mới (dọc + ngang): vừa khung, không tràn; cột 3 thẻ dọc cao 592, ngang 484; 3 × 2 Discoverer dọc 516 / ngang 476 + khoang 140.

### File đã sửa
`packages/design-tokens/tokens.json`, `packages/design-tokens/README.md`, `design/play-ui/ipad-gen/gen_d.py`, `design/play-ui/ipad-gen/canvas_update.py`, `design/play-ui/project/canvas.json`, `design/play-ui/project/iPad-{Quiz,QuizResult,Warmup}-{Portrait,Landscape}.dc.html`. Canvas chưa publish.

### Chưa chắc
- Discoverer 4 lựa chọn một hàng: ô co về 177 × 250 / 166 × 230 (0,7 : 1), ảnh 4:5 cắt nhẹ hai bên; nếu nhìn trên máy thấy hẹp thì đổi sang 2 × 2 (cần pm vì đi ngược quyết định 2).
- Khởi động Discoverer (điền từ) bỏ nút Kiểm tra vì app chỉ có Kiểm tra ở `multi_choice` và `arrange_board`; nếu điền từ trên app có bước xác nhận thì artboard thêm lại.
- Tiếng Anh của dòng `multi_choice` chưa có (artboard chỉ in tiếng Việt); content-editor quyết chuỗi hai ngôn ngữ.
- Header Explorer trên app có nút VI; artboard chưa vẽ (không thuộc lượt này).

## ios-dev D2 (01/12)

Chưa commit. Lượt này chỉ code + `npm run export:swift` + `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath <scratchpad>/sk112d2-dd`: `** TEST BUILD SUCCEEDED **` (log `…/scratchpad/sk112d2-build.log`; `IPadChoiceGridTests` và `SK112QuizIPadUITests` có trong bản build). Không `xcodegen` (không thêm file). **Chưa chạy test nào, không boot simulator.**

### Đã làm
- **Token:** `cd packages/design-tokens && npm run export:swift` → `Tokens.swift` 229 lá = 229 hằng; `npm test` **10/10 pass**. Hai lá cũ `choicePictureExplorer/Discoverer` hết chỗ dùng.
- **T18, `IPadChoiceGrid.pictures` (`IPadQuizParts.swift`)** theo `Tokens.Layout.Ipad.Grid.ChoicePicture.*`: Explorer 1–2 lựa chọn `pair` 340 × 210 một hàng (dọc và ngang); 3 lựa chọn một cột `column` 424 × 184 dọc / 334 × 148 ngang, khe 20; 4 lựa chọn một hàng ô vuông 177 / 166; 5+ ô vuông 3 × 2 / 4 × 2. Discoverer 1–3 lựa chọn cùng cột 5:2; ≥ 4 ô `tall` 200 × 250 / 184 × 230 (4 một hàng co rộng còn 177 / 166, cao giữ), 5–6 là 3 × 2, 7–8 là 4 × 2. Ô không rộng hơn token, co theo vùng hẹp (Split View). Thêm `IPadChoiceGrid.pictureInset` (= token 12) và `pictureBox` (ô ảnh = ô − 24 mỗi chiều). Lựa chọn chữ lấy khe từ `ChoicePicture.squarePortrait.columnGap` (16).
- **Ảnh trong thẻ:** Explorer và Discoverer trên iPad đệm 12 (`picture_inset`) thay 8, ảnh ghim đúng `pictureBox`, thẻ ghim bề rộng ô (Discoverer giờ cũng ghim như T15 của Explorer). Tên lựa chọn Discoverer chồng cách mép ảnh 12 (cách mép thẻ 24). iPhone không đổi (`cellWidth == nil` → đệm 8 như cũ).
- **Ba điều kiện:** (1) `multi_choice` Discoverer iPad: dòng `lesson.multi.instruction` dưới bóng nói trong vùng lời (Be Vietnam Pro 15 `Typography.body`, `Role.textSecondary`, id `lesson.multi.instruction`). (2) Thẻ đúng Explorer vẫn đóng triện: `ExplorerCardFace` đặt `Seal(.check)` khi `look == .right` ở cả iPhone và iPad, D2 không đụng (đã kiểm code). (3) Nhãn VoiceOver mũi tên: Kiểm tra của `multi_choice` dùng `lesson.check` ("Check" / "Kiểm tra", trước là "Xong, kiểm tra"); mũi tên sau câu đã chấm (`IPadResultSheet`, `DiscovererResultSheet`, `ExplorerNextButton`) đọc `lesson.quiz.next_question` ("Next question" / "Câu tiếp") khi còn câu sau; câu cuối Khởi động giữ "Vào bài học", câu cuối Quiz giữ "Tiếp" (sang Tổng kết, không phải câu).
- **T21:** `RightAnswerMark` chỉ đo (đáy thẻ theo `.global` và theo không gian tên `lesson.explorer.answers`); mỏ neo cuộn `Color.clear` 28 pt nằm trong `.background` của **khối đáp án** (`RightAnswerAnchor`, đặt ngay dưới đáy thẻ đúng bằng `padding(.top:)`), không còn trong khung nút → thẻ đúng cao bằng thẻ sai. iPhone giữ hành vi SK-084: vẫn `scrollTo(rightAnswerAnchor, anchor: .bottom)`, mỏ neo vẫn 28 pt dưới thẻ đúng.
- **Test:** `IPadChoiceGridTests` viết lại theo số mới (Discoverer cột 2–3, tall 4 và 6, Explorer pair / cột / ô vuông, `pictureBox`, khe lựa chọn chữ); `narrowZoneShrinksCells` (T16) giữ dạng `CGFloat`, đổi ca sang 6 lựa chọn vì 3 lựa chọn giờ là cột. `SK112QuizIPadUITests`: `checkQuestion` tính ô mong đợi theo số lựa chọn (`pictureGrid`, như `IPadChoiceGrid`); lựa chọn ảnh dạng cột kiểm cùng `minX`, khe 20, tâm vùng; giữ T19 (bộ đếm ±17) và T20 (đọc thẻ thấp nhất), thêm khẳng định T21 (thẻ cao nhất cũng bằng ô); thêm nhãn "Next question" (mũi tên phiếu kết quả Discoverer, mũi tên Explorer câu đầu Quiz), "Check" và dòng luật "Choose all the right answers." trong vùng lời ở `multi_choice`.

### Quyết định đã ghi (ios-dev, D2)
- Ảnh vẫn qua `ContentPicture(box: .fillWidth)` nhưng hộp ảnh ghim đúng tỉ lệ ô, nên `PictureFit` chọn `fill` (cắt giữa) cho mọi ảnh đúng khung; chỉ ảnh lệch khung > 2,2 lần (vd ảnh dọc trong ô 5:2) mới hiện nguyên — giữ lưới an toàn SK-043 thay vì ép `fill` tuyệt đối.
- Dòng luật `multi_choice` chỉ trên iPad (artboard iPad); iPhone chưa có trên canvas nên chưa thêm. → designer: muốn iPhone có luôn thì ghi vào đây.
- Phím `lesson.multi.done` ("Xong, kiểm tra") còn trong `Localizable.xcstrings` nhưng không còn chỗ dùng; Kiểm tra của `arrange_board` giữ `lesson.arrange.a11y.check` (ngoài phạm vi ba điều kiện).

### Cho tester (D2)
- **iPad Air 11-inch (M3)**, một lượt: `-only-testing:LessonPlayerTests/IPadChoiceGridTests` (hoặc cả `LessonPlayerTests`), `-only-testing:ScienceKidsUITests/SK112QuizIPadUITests` (**chạy hết cả hai test**, kể cả phần sau Khởi động chưa từng chạy), `ScienceKidsUITests/SK084ExplorerHintUITests`, `ScienceKidsUITests/IPadLayoutUITests` (ảnh màn Quiz Discoverer đổi lưới).
- **iPhone 16**, một lượt: `ScienceKidsUITests/SK084ExplorerHintUITests` (T21: cuộn tới đáp án đúng dưới thanh, `assertAboveTheBar` vẫn +28), `ScienceKidsUITests/LessonUITests` (nhãn mũi tên đổi, `testAccessibilityAudit`).
- So ảnh: Khởi động Explorer (2 thẻ 340 × 210), Quiz Explorer 3 lựa chọn (cột), Khởi động Discoverer 3 lựa chọn (cột 424 × 184 / 334 × 148), `multi_choice` (dòng luật dưới bóng nói), với artboard `iPad-{Quiz,Warmup}-*` mới của designer.

### Chưa chắc
- Chưa nhìn màn nào. Cột 3 thẻ Explorer dọc cao 592 trong vùng cuộn ~616 (tính, chưa đo); ngang 484 / ~504.
- T21: mỏ neo cũ có `offset(y: 28)` (khung bố cục ở đáy thẻ), mỏ neo mới có khung thật dưới thẻ 28 pt; nếu `scrollTo` cũ thực ra canh theo khung bố cục thì iPhone giờ cuộn thêm tối đa 28 pt (thẻ vẫn trên thanh, khe ≥ 28). Cần lượt iPhone `SK084ExplorerHintUITests` xác nhận.
- Số lựa chọn của `multi_choice` trong bài mẫu Discoverer chưa đếm; test tự tính theo số nút nên đúng cả 3 (cột) lẫn 4+ (tall).
- Chuỗi EN dòng luật chờ content-editor duyệt.

## Kết quả tester D2 (01/12)

**D2: CHƯA ĐẠT — một lỗi chặn trên iPhone (T22), không commit.** T18 (cỡ ô theo số lựa chọn, ảnh phủ ô) và T21 trên iPad đạt và đo được; ba đỏ của lượt iPad là lỗi của test, tester đã sửa và chứng minh app đúng bằng số đo của chính lượt này (T23, T24, T25, **chưa chạy lại** theo luật một lượt); nhưng lượt iPhone đỏ ở `SK084ExplorerHintUITests/testSingleChoiceAndTrueFalseLadder`: sau khi chạm sai Đúng/Sai, app **không rảnh (non-idle) 12,5 giây** — lượt iPhone trước D2 chỗ này mất 1,2 giây — đúng đường code T21 vừa đổi. Trong ba điều kiện, chỉ điều kiện (2) triện thẻ đúng Explorer kiểm được bằng ảnh; (1) dòng "Chọn tất cả đáp án đúng" và (3) nhãn "Kiểm tra"/"Câu tiếp" của Discoverer **chưa chạy tới** vì `SK112QuizIPadUITests/testDiscovererQuizBothWays` dừng ở khẳng định đầu (T25).

### Lượt test (mỗi máy một lượt, không chạy lại; iPad xong mới bật iPhone; không `content-cli`)

`cd packages/design-tokens && npm test`: **10/10 pass** (gồm `committed Tokens.swift is up to date` và `CLI --check`) → `Tokens.swift` 229 lá khớp `tokens.json`.

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112d3/ipad-run.log`, `.xcresult` và 26 ảnh cùng thư mục; `-only-testing`: `DesignSystemTests`, `LessonPlayerTests`, `SK112QuizIPadUITests`, `SK084ExplorerHintUITests`, `IPadLayoutUITests`):

```
	 Executed 4 tests, with 1 failure (0 unexpected) in 269.595 (269.600) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 57.931 (57.935) seconds
	 Executed 2 tests, with 1 failure (0 unexpected) in 71.035 (71.038) seconds
	 Executed 8 tests, with 2 failures (0 unexpected) in 398.561 (398.578) seconds
✘ Test run with 67 tests failed after 0.509 seconds with 1 issue.
✔ Test run with 267 tests passed after 6.742 seconds.
Failing tests:
	IPadLayoutUITests.testScreensAndScreenshots()
	SK112QuizIPadUITests.testDiscovererQuizBothWays()
	TokensExportTests.everyLeafHasAConstant()
** TEST FAILED **
```

- `LessonPlayerTests` **267 pass** (264 → 267: `IPadChoiceGridTests` viết lại theo T18, thêm `explorerTwoPicturesAsAPair`, `explorerFourSquares`, `discovererFewChoicesInOneColumn`) → **lưới T18 đúng token ở cả hai chiều**.
- `DesignSystemTests` **66/67**, đỏ duy nhất `TokensExportTests.everyLeafHasAConstant` (số lá 218 cũ → T23).
- `IPadLayoutUITests` **3/4**: `testHomeTouchTargetsBothWays`, `testRotationKeepsTheLearnPage`, `testRotationKeepsTheQuizState` (81,7 s, **T13 vẫn đạt**: `lesson.progress` đọc "Câu 3 trên 6" qua 4 lần xoay, hai lựa chọn `multi_choice` giữ nguyên) xanh; `testScreensAndScreenshots` đỏ vì số ô quiz cũ → T24.
- `SK084ExplorerHintUITests` trên iPad **2/2 pass** (19,9 s và 38,0 s; `testReduceMotionStillHints` vẫn `slack: 0`) → T14 giữ nguyên sau khi đổi lưới.
- `SK112QuizIPadUITests` **1/2**: `testExplorerQuizBothWays` **pass 65,2 s — lần đầu chạy hết cả hai chiều** (Khởi động, Đúng/Sai trong Quiz, `order_sequence`, mũi tên 220, nhãn "Next question", khẳng định T21 "không thẻ nào cao hơn ô"); `testDiscovererQuizBothWays` đỏ ở 5,8 s tại khẳng định đầu (T25) nên phần Discoverer sau Khởi động **không chạy**.

Lượt iPhone 16 `3E0435D8` (log `…/scratchpad/sk112d3/iphone-run.log`, 26 ảnh `…/sk112d3/iphone/`):

```
	 Executed 9 tests, with 1 test skipped and 0 failures (0 unexpected) in 824.578 (824.586) seconds
	 Executed 2 tests, with 1 failure (0 unexpected) in 64.895 (64.898) seconds
	 Executed 11 tests, with 1 test skipped and 1 failure (0 unexpected) in 889.473 (889.489) seconds
Failing tests:
	SK084ExplorerHintUITests.testSingleChoiceAndTrueFalseLadder()
** TEST FAILED **
```

- `LessonUITests` **8 pass, 1 skip** (`testGoldenPathWithSystemReduceMotion`, skip có sẵn), gồm `testAccessibilityAudit` và `testEveryButtonIsAtLeast56ptAndLabelled` → nhãn mũi tên mới ("Next question") không làm hỏng nhãn hay vùng chạm trên iPhone.
- `SK084ExplorerHintUITests` **1/2**: `testReduceMotionStillHints` pass (19,1 s, `assertAboveTheBar` `slack: 0` → mỏ neo mới vẫn cuộn thẻ đúng lên trên thanh khi Giảm chuyển động); `testSingleChoiceAndTrueFalseLadder` **đỏ** → T22.
- Hai máy đã tắt (`simctl list devices booted` trống). VOLUME_DOWN ×20: phiên tester **không có** tool `mcp__Claude_Code_iOS_Simulator__control`; không mở app tay, mọi lượt chạy qua `SKApp.make()` (SK-113) nên đã tắt tiếng.

### Từng điểm của D2

- **T18 cỡ ô theo số lựa chọn: ĐẠT** (đo được trong lượt, in trong log):
  - Explorer 2 lựa chọn `pair`: dọc `(60, 593.5, 340 × 210)` và `(420, 593.5, 340 × 210)` → khe 20, hàng rộng 700, tâm 410 = tâm vùng; ngang `(442, 349.5)` và `(802, 349.5)` cùng 340 × 210, tâm 811 = tâm vùng nội dung.
  - Explorer 3 lựa chọn và Discoverer 2–3 lựa chọn `column` dọc: thẻ `424 × 184`, cùng `minX` 198, hai khe đúng **20**, tâm 410, cột cao 592 (`(198, 363.5)`, `(198, 567.5)`, `(198, 771.5)`).
  - Discoverer ≥ 4 lựa chọn `tall`: dọc `(32, 531, 177 × 250)`, ngang `(436, 257.5, 166 × 230)` (bốn lần đo ở `testRotationKeepsTheQuizState`, `multi_choice` giữ lựa chọn qua xoay).
  - **Ảnh phủ ô (`fill`)**: ảnh `…/sk112d3/ipad/sk084-01-idle.png` (Explorer 3 lựa chọn: vịt, sen, nón lá phủ kín ô ảnh 400 × 160, hết nửa thẻ giấy trống của vòng trước) và `…/ipad-air-11-inch-m3-ipad-08-warmup-right-portrait.png` (Discoverer: hộp, đồng hồ, bóng; tên "ball" chồng góc dưới trái ảnh; triện ĐÚNG).
  - Vùng chạm: thẻ thấp nhất 148 (ngang) / 184 (dọc) ≥ 72.
- **Ba điều kiện:** (1) dòng `lesson.multi.instruction` — **chưa kiểm trên máy** (test Discoverer dừng trước); chuỗi có đủ `en` "Choose all the right answers." và `vi` "Chọn tất cả đáp án đúng.", đặt trong vùng lời, dùng `Typography.body` + `Role.textSecondary` (không hard-code màu). (2) **ĐẠT**: thẻ đúng Explorer vẫn đóng triện lá tre trên iPad, không có tờ "Great!", chỉ mũi tên 220 góc dưới phải (`…/sk112d3/ipad/sk112d-x-right-portrait.png`; code `ExplorerParts.swift:210` `Seal(icon: .check…)` khi `look == .right`). (3) **ĐẠT phần Explorer** (`next.label == "Next question"` xanh ở cả dọc và ngang); **chưa kiểm** nhãn "Check" của `multi_choice` và "Next question" của phiếu kết quả Discoverer.
- **T21 mỏ neo ra ngoài nút: ĐẠT trên iPad, KHÔNG ĐẠT trên iPhone.** iPad: khẳng định mới "no card taller than its cell" xanh cho mọi thẻ Explorer (trước D2 thẻ đúng cao hơn ô 28). iPhone: xem T22.
- **Token mới: ĐẠT.** `npm test` 10/10, 229 lá = 229 hằng, `Tokens.Layout.Ipad.Grid.ChoicePicture` có đủ 13 lá; mô tả `zoom_card_width` đã sửa theo T9a. Chỉ số đếm trong `TokensExportTests` còn cũ (T23).
- **T4 (canvas lặp tiêu đề): ĐẠT, đóng.** `canvas.json` 107 board, `order` khớp `boards`, không board nào trỏ tới file thiếu, **không tiêu đề nào lặp hậu tố**; chép `canvas_update.py` + `canvas.json` ra scratchpad chạy **hai lần liên tiếp** cho kết quả byte-giống nhau và **giống hệt** `canvas.json` trong repo → script idempotent và file trong repo đúng là kết quả của script.

### Lỗi mới

- **T22 → ios-dev (lỗi, chặn D2): trên iPhone, sau khi bé chạm sai thẻ Đúng/Sai (Khởi động Explorer), app bận 12,5 giây rồi mới hiện gợi ý bậc 2.** Tái hiện: iPhone 16, `TestContent/explorer/fixture-explorer-ios`, Khởi động câu 2 (Đúng/Sai), chạm mặt sai; `ScienceKidsUITests/SK084ExplorerHintUITests/testSingleChoiceAndTrueFalseLadder`, `SK084ExplorerHintUITests.swift:106`: `XCTAssertTrue failed - true / false wrong once → bậc 2; hint=strong`. Mong đợi: gợi ý lên bậc 2 trong vài trăm ms như trước D2. Thực tế: `wait(timeout: 10)` hết giờ; thông báo lỗi (đọc ngay sau đó) lại thấy `hint=strong`, tức app **có** lên bậc 2 nhưng muộn. Bằng chứng là khoảng lặng trong log: lượt này `t = 32.29s Find the "lesson.explorer.hint"` rồi **t = 44.78s** mới có truy vấn kế (XCUITest chờ app rảnh trước mỗi truy vấn) — lượt iPhone trước D2 cùng chỗ (`…/scratchpad/sk112d2/iphone-run.log`) poll đều 0,3 s một lần và đạt bậc 2 ở t ≈ 32,2 s, tức **1,2 s**. Nghi nguyên nhân: T21 (`ExplorerQuestionStep.swift:558-600`) — `RightAnswerMark` nay ghi `rightAnswerLocalBottom` qua `onGeometryChange(… .named(RightAnswerAnchor.space))`, `RightAnswerAnchor` lấy số đó làm `padding(.top:)` cho mỏ neo trong `.background` của khối đáp án, rồi `scrollTo(rightAnswerAnchor, anchor: .bottom)` cuộn tới mỏ neo đó: mỗi lần cuộn lại đổi hình học → đổi state → đổi mỏ neo, nên SwiftUI chạy vòng cho tới khi tắt dần. Khớp với hai dấu hiệu: (a) nhánh Giảm chuyển động (không animation) **không** gặp (`testReduceMotionStillHints` xanh, `slack: 0`); (b) iPad **không** gặp (nhánh iPad không cuộn tới mỏ neo). Đề nghị: đo mỏ neo một lần (hoặc giữ `.background` trên thẻ nhưng bỏ nó khỏi cây accessibility bằng `accessibilityElement(children: .contain)` ở nút) rồi chạy lại `SK084ExplorerHintUITests` trên iPhone.
- **T23 → ios-dev (lỗi của test, tester đã sửa, CHƯA chạy lại): `TokensExportTests` còn đếm 218 lá.** `Packages/SKKit/Tests/DesignSystemTests/TokensExportTests.swift:205`: `Expectation failed: (leaves.count → 229) == 218`. App đúng: `npm test` của design-tokens 10/10, `Tokens.swift` đã sinh lại 229 lá = 229 hằng (T18 bỏ 2 lá, thêm 13). Đã đổi `#expect(leaves.count == 229)` kèm lý do.
- **T24 → ios-dev (lỗi của test, tester đã sửa, CHƯA chạy lại): `IPadLayoutUITests` còn mong ô quiz 232 × 200.** `IPadLayoutUITests.swift:256`: `XCTAssertEqualWithAccuracy failed: ("184.0") is not equal to ("200.0") +/- ("1.0") - quiz cell (198.0, 342.5, 424.0, 184.0)`. App đúng: câu quiz đầu có 3 lựa chọn ảnh → theo T18 là cột thẻ 5:2 `424 × 184`, tâm 198 + 212 = 410 = tâm màn 820. Đã đổi kỳ vọng sang `424 × 184` dọc / `334 × 148` ngang (số ngang lấy từ token và `IPadChoiceGridTests`, **chưa đo trên máy**).
- **T25 → ios-dev, pm (lỗi của test, tester đã sửa, CHƯA chạy lại): `checkQuestion` so khe cột theo thứ tự nội dung, mà lựa chọn bị xáo.** `SK112QuizIPadUITests.swift:53` (qua `checkQuestion`): `XCTAssertEqualWithAccuracy failed: ("-592.0") is not equal to ("20.0") +/- ("1.5") - portrait: the column's gap [(198.0, 567.5, 424.0, 184.0), (198.0, 771.5, 424.0, 184.0), (198.0, 363.5, 424.0, 184.0)]`. App đúng: ba thẻ cùng `minX` 198, cùng 424 × 184; sắp theo y (363,5 → 567,5 → 771,5) thì hai khe đúng **20** và cột cao 592 như `column_portrait`. Lỗi ở test: `LessonSession.swift:469` xáo lựa chọn mỗi lượt (`SeededOrder.shuffled`), nên mảng `answers` là thứ tự nội dung chứ không phải thứ tự trên màn; khẳng định kiểu hàng trước đây không quan tâm thứ tự nên không lộ. Đã đổi: sắp thẻ theo `minY` trước khi so khe. **Hệ quả**: cả nhánh Discoverer của `SK112QuizIPadUITests` (điền từ, `multi_choice` + dòng luật + nhãn "Check", Đúng/Sai, phiếu kết quả) vẫn **chưa từng chạy hết** — chạy đầu lượt D3.
- **T26 → ios-dev (góp ý): `lesson.multi.done` ("Xong, kiểm tra" / "Done, check") thành chuỗi chết.** Không còn chỗ dùng trong `apps/ios` sau khi nút Kiểm tra đổi sang `lesson.check`; bỏ khỏi `Localizable.xcstrings` hoặc ghi lý do giữ.

### So ảnh với artboard

Ảnh app: `…/scratchpad/sk112d3/ipad/` (10 ảnh `IPadLayoutUITests` + 8 `sk084-*` + 8 `sk112d-x-*`), iPhone `…/sk112d3/iphone/`. Artboard designer: `…/scratchpad/t18/png/`.
- Khởi động Explorer 2 lựa chọn (`sk112d-x-warmup-portrait`) ↔ `iPad-Quiz-Portrait-0.png`: hai thẻ 340 × 210 một hàng, khe 20, canh giữa vùng — **khớp**. Thẻ trong app nằm thấp hơn artboard ~70 pt (artboard canh giữa khoảng giữa bóng nói và khoang đáy) nhưng vẫn trong vùng nội dung; không chặn.
- Khởi động Explorer 3 lựa chọn (`sk084-01-idle`) ↔ `iPad-Warmup-Portrait-0.png`: một cột ba thẻ 5:2, ảnh phủ ô, canh giữa — **khớp**, hết lệch T18.
- Khởi động Discoverer (`ipad-08-warmup-right-portrait`) ↔ `iPad-Warmup-Portrait-1.png`: cột ba thẻ 424 × 184, tên chồng góc dưới trái ảnh, phiếu kết quả trong khoang đáy — **khớp** (artboard vẽ Khởi động Discoverer là điền từ, app bài mẫu là chọn ảnh; khác nội dung, không khác bố cục).
- `multi_choice` Discoverer ↔ `iPad-Quiz-Portrait-8.png`: **chưa có ảnh app** ở lượt này (test dừng trước), chỉ có số đo ô 177 × 250 / 166 × 230 từ `testRotationKeepsTheQuizState` — khớp ô `tall` của artboard. Dòng luật dưới bóng nói chưa nhìn được.
- Còn lệch cũ đã ghi, không đổi: ô bước trên app không có nhãn, còn artboard có (T2a).

### Chưa kiểm

- **Nhánh Discoverer của `SK112QuizIPadUITests` vẫn chưa chạy hết** (lần thứ ba): điền từ, `multi_choice` (dòng luật, nhãn "Check", nút 360), Đúng/Sai Discoverer, phiếu kết quả + nhãn "Câu tiếp" của Discoverer, cả hai chiều.
- Ba sửa test T23, T24, T25 chưa chạy lại; trong T24 số ngang (334 × 148) chưa đo trên máy.
- Cột thẻ 5:2 ở **ngang** (334 × 148, cao 484) chưa đo trên máy; `picture_bar_chart`, lựa chọn chỉ có chữ, `arrange_board` trong Quiz trên iPad (bài mẫu không có).
- Dynamic Type lớn, VoiceOver thật trên iPad, Split View 1/2 và 1/3, iPad 13 inch, Giảm chuyển động của nhánh iPad Quiz (test chạy `-SKReduceMotion YES` nên đã có một phần).
- Âm lượng simulator: không bấm được VOLUME_DOWN (phiên tester không có tool simulator); các lượt đều chạy qua `SKApp.make()` nên đã tắt tiếng.


## ios-dev D2 vòng 2 (01/12)

Chỉ code + `xcodebuild build-for-testing -destination 'generic/platform=iOS Simulator'` (derivedData riêng trong scratchpad): **build qua, exit 0**. Không boot simulator, không chạy test, không commit. Giữ nguyên các sửa test T23, T24, T25 của tester.

**T22: nguyên nhân.** Không phải vòng lặp hình học thuần mà là ghi `@State` mỗi khung hình. Trong D2, `RightAnswerMark` đo `maxY` của thẻ đúng trong không gian `lesson.explorer.answers` và ghi vào `@State rightAnswerLocalBottom`, mà `body` của bước đọc state này (truyền vào `RightAnswerAnchor`). Modifier đó nằm **sau** `.choiceHint`, và ở bậc 2 nhịp nảy là `keyframeAnimator` + `scaleEffect`, chạy lại nội dung **mỗi khung hình**; độ nhấc `offset` cũng có hoạt ảnh. `scaleEffect`/`offset` làm khung đo thay đổi, nên mỗi khung hình của độ nhấc và của ba nhịp nảy (lặp mỗi 4 s) đều: ghi state → tính lại cả `body` của bước → dàn lại nội dung ScrollView (mỏ neo đổi `padding`) → đo lại. Luồng chính không lúc nào rảnh, XCUITest phải chờ ~12,5 s mới đọc được đầu dò. Khớp với cả hai dấu hiệu tester ghi: Giảm chuyển động không có `scaleEffect` nên xanh; iPad thì nhánh vùng không gắn `showStrong` nên bậc 2 không bao giờ hiện, không có nảy (xem phát hiện thêm bên dưới). Trước D2, mỏ neo là `.background` của thẻ, không có state nào được `body` đọc (`rightAnswerBottom` chỉ đọc trong task), nên không gặp lỗi này.

**Cách sửa** (`apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerQuestionStep.swift`):
- Bỏ `rightAnswerLocalBottom` và `RightAnswerAnchor`.
- `RightAnswerMark(isRight:scrolls:bottom:)`: `scrolls = metrics.ipadZones == nil`. Ở chỗ có cuộn (iPhone, khung giấy Split View) dùng lại đúng mỏ neo trước D2 (`.background(alignment: .bottom)` cao 28, `offset 28`, `.id(rightAnswerAnchor)`) cùng phép đo `.global` → iPhone hành xử như SK-084 trước D2. Ở vùng iPad thì không có mỏ neo và không đo gì, vì nhánh iPad không bao giờ cuộn tới mỏ neo (không có gì che đáp án) → khung thẻ đúng bằng ô (T21).
- Lý do giữ mỏ neo cũ trên iPhone: đây là cách duy nhất không cần state đọc trong `body`. Hệ quả đã biết (có từ trước D2): trên iPhone, khung accessibility của thẻ đúng dài thêm 28 pt xuống dưới. Không có test iPhone nào kiểm điều này, và T21 chỉ yêu cầu cho iPad.

**Phát hiện thêm (sửa luôn, nhờ tester kiểm):** nhánh `ipadBody` (từ SK-112 D, trước D2) không có task nào bật `strongReady`, nên `shownHint` ở bậc 2 luôn là `.off`. Kết quả là trên iPad thẻ đúng không nhấc, không nảy, và với Giảm chuyển động thì không có bàn tay đứng yên (ảnh `…/sk112d3/ipad/sk084-12-rm-strong.png`: thẻ vịt vàng nhưng không có tay). Test SK-084 vẫn xanh vì đầu dò đọc `hintLevel` chứ không đọc `shownHint`. Đã thêm `.task(id: hintLevel == .strong) { strongReady = hintLevel == .strong }` vào `ipadBody`: iPad bật bậc 2 ngay, không có đổi cỡ Đúng/Sai hay cuộn để chờ.

**T26:** đã xoá `lesson.multi.done` khỏi `apps/ios/ScienceKids/Resources/Localizable.xcstrings`; grep toàn `apps/ios` không còn chỗ dùng. File vẫn là JSON hợp lệ.

**File đổi:** `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerQuestionStep.swift`, `apps/ios/ScienceKids/Resources/Localizable.xcstrings`.

**Lệnh test đề nghị** (mỗi máy một lượt, iPad xong mới bật iPhone; sau khi boot thì VOLUME_DOWN ×20):
- iPad (thứ tự `-only-testing`): `ScienceKidsUITests/SK112QuizIPadUITests` trước (nhánh Discoverer chưa từng chạy hết, và T25), rồi `ScienceKidsUITests/IPadLayoutUITests` (T24), `SKKit` `DesignSystemTests` (T23), `LessonPlayerTests`. Nên chạy thêm `ScienceKidsUITests/SK084ExplorerHintUITests` trên iPad, vì bậc 2 nay hiện thật (nhấc + nảy). Cần kiểm bằng ảnh: tay đứng yên ở `sk084-12-rm-strong`, và khẳng định T21 "no card taller than its cell" vẫn xanh khi thẻ đúng đang nhấc.
- iPhone 16: `ScienceKidsUITests/SK084ExplorerHintUITests` (T22: bậc 2 ~1 s như trước D2), `ScienceKidsUITests/SK084OrderHintUITests`, `ScienceKidsUITests/LessonUITests`.

**Chưa chắc:** chưa đo trên máy. Nguyên nhân T22 suy từ code và hai dấu hiệu của tester, chưa có profile. Nếu iPhone vẫn chậm thì nghi phạm kế là phép đo `.global` của `rightAnswerBottom` trong lúc cuộn (có từ trước D2, nên ít khả năng).

## Kết quả tester D2 vòng 2 (01/12)

**D2: CHƯA ĐẠT — một lỗi chặn mới trên iPad (T27), không commit.** T22 đã **hết trên iPhone** (`testSingleChoiceAndTrueFalseLadder` 37,98 s, đúng bằng 37,87 s của lượt trước D2) nhưng **chuyển sang iPad**: trên iPad, sau khi bé chạm sai thẻ ở Khởi động Explorer, app không rảnh **974 giây** rồi mới trả lời được — chính đường bậc 2 mà `strongReady` của vòng 2 vừa bật lên cho iPad. T18, T21, T23, T24, T25, T26 và ba điều kiện (lần đầu chạy hết nhánh Discoverer) đều đạt; `npm test` 10/10; `LessonPlayerTests` 267 và `DesignSystemTests` 67 xanh; `SK112QuizIPadUITests` 2/2 và `IPadLayoutUITests` 4/4 xanh. Lượt iPhone còn một đỏ nữa, `LessonUITests/testAccessibilityAudit` (audit hết giờ sau 1952 s), chưa tách được khỏi tình trạng máy (xem "Môi trường").

### Lượt test (mỗi máy một lượt, không chạy lại; iPad xong mới bật iPhone; không `content-cli`)

`cd packages/design-tokens && npm test`: **10/10 pass** (gồm `committed Tokens.swift is up to date` và `CLI --check`) → `Tokens.swift` 229 lá khớp `tokens.json`.

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112d4/ipad-run.log`, `.xcresult` + 24 ảnh ở `…/sk112d4/ipad/`; `-only-testing` theo thứ tự ios-dev đề nghị: `SK112QuizIPadUITests`, `IPadLayoutUITests`, `DesignSystemTests`, `LessonPlayerTests`, `SK084ExplorerHintUITests`):

```
	 Executed 4 tests, with 0 failures (0 unexpected) in 3746.482 (3746.485) seconds
	 Executed 2 tests, with 1 failure (0 unexpected) in 1010.112 (1010.113) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 818.788 (818.792) seconds
	 Executed 8 tests, with 1 failure (0 unexpected) in 5575.382 (5575.393) seconds
✔ Test run with 67 tests passed after 0.443 seconds.
✔ Test run with 267 tests passed after 5.968 seconds.
Failing tests:
	SK084ExplorerHintUITests.testSingleChoiceAndTrueFalseLadder()
** TEST FAILED **
```

- `DesignSystemTests` **67/67 pass** → **T23 đóng** (229 lá).
- `LessonPlayerTests` **267/267 pass** (lưới T18 đúng token ở cả hai chiều).
- `SK112QuizIPadUITests` **2/2 pass**: `testDiscovererQuizBothWays` 751,9 s — **lần đầu chạy hết nhánh Discoverer** (điền từ, `multi_choice` + dòng luật + nhãn "Check", Đúng/Sai, phiếu kết quả, cả dọc lẫn ngang) → **T25 đóng**; `testExplorerQuizBothWays` 66,9 s.
- `IPadLayoutUITests` **4/4 pass** (`testHomeTouchTargetsBothWays`, `testRotationKeepsTheLearnPage`, `testRotationKeepsTheQuizState`, `testScreensAndScreenshots`) → **T24 đóng** (ô quiz 424 × 184 dọc, 334 × 148 ngang đo được).
- `SK084ExplorerHintUITests` trên iPad **1/2**: `testReduceMotionStillHints` pass 19,4 s; `testSingleChoiceAndTrueFalseLadder` **đỏ** sau 990,7 s → **T27**.

Lượt iPhone 16 `3E0435D8` (log `…/scratchpad/sk112d4/iphone-run.log`, `.xcresult` cùng thư mục):

```
	 Executed 9 tests, with 2 tests skipped and 1 failure (1 unexpected) in 3952.698 (3952.705) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 56.898 (56.899) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 88.480 (88.482) seconds
	 Executed 13 tests, with 2 tests skipped and 1 failure (1 unexpected) in 4098.076 (4098.087) seconds
Failing tests:
	LessonUITests.testAccessibilityAudit()
** TEST FAILED **
```

- `SK084ExplorerHintUITests` **2/2 pass**: `testSingleChoiceAndTrueFalseLadder` **37,98 s** (trước D2: 37,87 s; vòng D2 trước: đỏ 45,8 s với khoảng lặng 12,5 s) → **T22 đóng trên iPhone**; `testReduceMotionStillHints` 18,9 s.
- `SK084OrderHintUITests` **2/2 pass** (44,6 s và 43,9 s).
- `LessonUITests` **6 pass, 2 skip, 1 fail**. Pass: `testCloseButtonKeepsTheAttempt`, `testCutOffAtQuestion3ResumesThere`, `testEveryButtonIsAtLeast56ptAndLabelled` (103,3 s — nhãn mũi tên mới không làm hỏng nhãn hay vùng chạm), `testFillBlankWrongTwice`, `testFourOfSixOneStar`, `testGoldenPathAllRight`. Skip: `testGoldenPathWithSystemReduceMotion` (skip có sẵn) và `testScreenshots` (**lỗi của tester**: quên đặt `SK_SCREENSHOT_DIR`, nên lượt này không có ảnh iPhone). Fail: `testAccessibilityAudit` → T28.
- Hai máy đã tắt (`simctl list devices booted` trống). VOLUME_DOWN ×20: phiên tester **không có** tool `mcp__Claude_Code_iOS_Simulator__control`; không mở app tay, mọi lượt chạy qua `SKApp.make()` (SK-113) nên đã tắt tiếng.

### Môi trường (đọc trước khi tin vào các con số thời gian)

Máy Mac trong lượt này **đang tráo bộ nhớ cạn kiệt**: `vm.swapusage total = 16384.00M used = 16018.06M free = 365.94M`, load average 4–7, có lúc `fseventsd` 105 % và `softwareupdated` 51 %. Vì vậy mọi thời lượng dưới đây lớn hơn bình thường 5–10 lần (`IPadLayoutUITests` 3746 s so với 292–398 s các lượt trước; `LessonUITests/testCutOffAtQuestion3ResumesThere` 1098 s so với 95 s). **Không dùng các số này để so hiệu năng**, trừ hai chỗ sau, nơi hai test chạy liền nhau trên cùng máy, cùng phút, một nhanh một đứng:
- iPad 23:53:22 → `testReduceMotionStillHints` **19,4 s** (bình thường), ngay sau đó `testSingleChoiceAndTrueFalseLadder` đứng **974 s** ở một chỗ duy nhất (T27).
- iPhone cùng bài, cùng đường code, nhưng có hoạt ảnh: **37,98 s** (bình thường).

### Từng điểm của D2

- **T18 (cỡ ô theo số lựa chọn, ảnh phủ ô): ĐẠT, nay đo đủ cả bốn dạng và cả hai chiều** (số in trong log, `SK-112 D …`):
  - Discoverer 3 lựa chọn, cột 5:2 — dọc `(198, 363.5)`, `(198, 567.5)`, `(198, 771.5)` đều `424 × 184`, khe 20, cột cao 592, tâm 410; **ngang** `(625, 140)`, `(625, 308)`, `(625, 476)` đều `334 × 148`, khe 20, cột cao 484, tâm 792 = tâm vùng nội dung → **hết "chưa đo" của vòng trước**.
  - Discoverer 4 lựa chọn `tall`: dọc `(32|225|418|611, 531, 177 × 250)` khe 16, hàng 32…788 = trọn vùng 756; ngang `(436|618|800|982, 257.5, 166 × 230)`.
  - Explorer 2 lựa chọn `pair`: dọc `(60, 593.5)` và `(420, 593.5)` `340 × 210`; ngang `(442, 349.5)` và `(802, 349.5)`.
  - Explorer 3 lựa chọn cột: ảnh `…/sk112d4/ipad/sk084-01-idle.png`, ảnh phủ kín ô 400 × 160.
  - Vùng chạm nhỏ nhất 148 (cột ngang) ≥ 72.
- **Ba điều kiện: ĐẠT cả ba** (lần đầu kiểm được hai điều kiện Discoverer trên máy):
  1. Dòng luật `multi_choice`: `A2Lesson.element(app, "lesson.multi.instruction").label == "Choose all the right answers."` và `assertInLead` xanh ở **cả dọc lẫn ngang**; nhìn thấy trong ảnh `sk112d-d-multi-portrait.png` / `-landscape.png`. Chuỗi có đủ `en` + `vi`, dùng `Typography.body` + `Role.textSecondary` (không hard-code màu). Một lệch nhỏ về chỗ đặt: T29.
  2. Thẻ đúng Explorer vẫn đóng triện lá tre, chỉ mũi tên 220 (`sk112d-x-right-*`).
  3. Nhãn VoiceOver: mũi tên Kiểm tra của `multi_choice` đọc **"Check"**, mũi tên phiếu kết quả Discoverer và mũi tên Explorer đọc **"Next question"** — ba khẳng định mới trong `SK112QuizIPadUITests` đều xanh ở hai chiều.
- **T21: ĐẠT trên iPad, iPhone không đổi.** Khẳng định "no card taller than its cell" xanh ở mọi thẻ Explorer trong `testExplorerQuizBothWays`. Nhưng lượt này **chưa chứng minh được "vẫn xanh khi thẻ đúng đang nhấc"** như ios-dev nhờ: test nhấc thẻ (`testSingleChoiceAndTrueFalseLadder`) chết ở T27 trước khi đo.
- **T22: ĐẠT trên iPhone, hỏng sang iPad.** Xem T27.
- **T23, T24, T25: ĐẠT** (ba sửa test của tester chạy lại, xanh; nhánh Discoverer chạy hết).
- **T26: ĐẠT.** `grep -rn "lesson.multi.done" apps/ios` không còn kết quả; `Localizable.xcstrings` parse được, 420 khoá, `lesson.multi.instruction` và `lesson.quiz.next_question` đều có đủ `en` + `vi`.
- **`strongReady` cho iPad (phát hiện thêm của ios-dev): ĐẠT phần nhìn thấy.** Ảnh `…/sk112d4/ipad/sk084-12-rm-strong.png`: ở Giảm chuyển động, **bàn tay đứng yên đã hiện** trên thẻ con vịt (vòng trước không có tay). Đổi lại, nhánh có hoạt ảnh của cùng chỗ này là T27.

### Lỗi mới

- **T27 → ios-dev (lỗi, CHẶN D2): trên iPad, sau khi bé chạm sai ở Khởi động Explorer, app đứng ~16 phút rồi mới nhận chạm tiếp.** Tái hiện: iPad Air 11-inch M3, `TestContent/explorer/fixture-explorer-ios`, Khởi động câu 1 (3 lựa chọn ảnh), chạm thẻ sai `w1_lotus` lần 2 để lên gợi ý bậc 2 (thẻ đúng nhấc + nảy). Test `ScienceKidsUITests/SK084ExplorerHintUITests/testSingleChoiceAndTrueFalseLadder`, `SK084ExplorerHintUITests.swift:66`: `XCTAssertTrue failed - the feedback of the wrong card: A lotus is a flower, not an animal.; heard [… "en:A lotus is a flower, not an animal."]` — nghĩa là app **có** làm đúng, chỉ là quá muộn. Mong đợi: như iPhone cùng bài, cùng hoạt ảnh (lượt iPhone của chính lượt này: cả test 37,98 s). Thực tế: **974 giây không rảnh**, log `…/sk112d4/ipad-run.log` dòng 3488–3492 nguyên văn:
  ```
      t =    15.00s     Synthesize event
      t =    15.28s     Wait for vn.sciencekids.app to idle
      t =    15.29s Find the "debug.audio" Any
      t =    15.57s Find the "debug.audio" Any
      t =   989.75s Find the "debug.audio" Any
  ```
  (XCUITest chờ app rảnh trước mỗi truy vấn; từ t = 15,57 s tới t = 989,75 s không có truy vấn nào.) Cùng kiểu với T22 nhưng ở nhánh iPad và nặng hơn 80 lần. Ba dấu hiệu chỉ về `.task(id: hintLevel == .strong) { strongReady = … }` mới thêm vào `ipadBody` (`ExplorerQuestionStep.swift:227`): (a) trước vòng 2, iPad **không bao giờ** lên bậc 2 nên không gặp; (b) nhánh Giảm chuyển động (không `scaleEffect`) chạy ngay trước đó vẫn 19,4 s; (c) iPhone cùng đường code, có hoạt ảnh, 38 s — khác nhau đúng ở `ipadBody` (`IPadZonesStack` + `AnyLayout` + ghi `strongReady` trong `body`). Đề nghị: bật bậc 2 trên iPad mà không ghi state được `body` đọc (ví dụ tính `shownHint` thẳng từ `hintLevel` khi `ipadZones != nil`, hoặc đặt `strongReady` trong cùng `task` đã có của nhánh phone chứ không thêm `task` thứ hai), rồi chạy lại `SK084ExplorerHintUITests` trên iPad.
- **T28 → ios-dev (lỗi, chưa chắc nguyên nhân): `LessonUITests/testAccessibilityAudit` đỏ trên iPhone, audit hết giờ.** `LessonUITests.swift:327`: `failed: caught error: "Error Domain=com.apple.dt.XCTest.XCTFuture Code=1000 "Timed out while running accessibility audit with config: <XCAXAuditConfiguration: 0x…>"`, sau **1952 s** (lượt D2 trước: pass 157 s). Lượt này máy tráo bộ nhớ cạn (xem "Môi trường") và test đứng ở `lesson.play.zoom.sort.tray_*` (màn phóng to Chơi, ngoài phạm vi D2), nên **chưa tách được** lỗi app với lỗi máy. Đề nghị: ios-dev chạy riêng `-only-testing:ScienceKidsUITests/LessonUITests/testAccessibilityAudit` một lượt trên máy rảnh trước khi đóng D2; nếu xanh thì ghi là nhiễu môi trường.
- **T29 → ios-dev (góp ý): dòng luật `multi_choice` không thẳng hàng với bóng nói.** Ảnh `…/sk112d4/ipad/sk112d-d-multi-portrait.png`: bóng nói bắt đầu ở x ≈ 255 (chừa chỗ linh vật), còn dòng "Choose all the right answers." bắt đầu ở x ≈ 60, tức nằm **dưới linh vật** chứ không dưới bóng nói như artboard `iPad-Quiz-Portrait-8`. Ngang cũng vậy. Không chặn; nếu cố ý thì ghi lý do.
- **T30 → ios-dev, designer (góp ý): thẻ Đúng/Sai Discoverer trên iPad cao 210, artboard 120.** Đo trong log: dọc `(32, 760, 372 × 210)` và `(416, 760, 372 × 210)`; ngang `(436, 456, 350 × 210)` và `(798, 456, 350 × 210)`. `gen_d.py:131` `hh = 150 if E else 120`. Không tràn vùng nội dung nên không chặn, nhưng hoặc app sửa theo artboard hoặc artboard sửa theo app (như T14 đã làm cho Explorer 150).
- **T31 → ios-dev (góp ý, chưa chắc): hai ảnh của `multi_choice` không phủ ô ở khung hình đầu.** `sk112d-d-multi-portrait.png` (chụp ngay khi mở câu): hai thẻ đầu để ảnh nhỏ giữa ô giấy, hai thẻ sau phủ kín; ảnh ngang của cùng câu (`-landscape.png`, chụp sau) thì **cả bốn đều phủ kín**. Nhiều khả năng là ảnh chưa giải mã xong ở khung đầu nên `ContentPicture` dựng theo cỡ tạm; đề nghị ios-dev xem có cần giữ chỗ đúng tỉ lệ ô trong lúc ảnh đang tải (bé sẽ thấy ảnh "nhảy" một nhịp).

### So ảnh với artboard

Ảnh app: `…/scratchpad/sk112d4/ipad/` (18 ảnh `sk112d-{d,x}-*` của `SK112QuizIPadUITests`, 4 ảnh `sk084-*`, 1 bản ghi màn hình của lượt đỏ). Artboard: `…/scratchpad/t18/png/`. (Thiếu 10 ảnh `IPadLayoutUITests` và toàn bộ ảnh iPhone vì tester quên `SK_SCREENSHOT_DIR`.)
- `multi_choice` Discoverer (`sk112d-d-multi-portrait/-landscape`) ↔ `iPad-Quiz-Portrait-8`: ô `tall` 177 × 250 / 166 × 230 một hàng, ô đánh dấu góc trên phải, nút mũi tên 360 trong khoang đáy, dòng luật dưới bóng nói — **khớp**, trừ chỗ đặt dòng luật (T29).
- Phiếu kết quả Discoverer (`sk112d-d-result-portrait`) ↔ `iPad-QuizResult-Portrait-0`: cột ba thẻ 424 × 184, tên "ball" chồng góc dưới trái ảnh, triện lá tre, mẩu RIGHT + lời giải thích + loa + mũi tên 300 trong khoang 140 — **khớp**.
- Sai lần 1 (`sk112d-d-retry-*`) ↔ `iPad-QuizResult-*-1`: mẩu giấy gập trong khoang, **không** nút "Thử lại" — khớp chốt pm.
- Điền từ (`sk112d-d-fill-portrait`) ↔ `iPad-Quiz-Portrait-12`: câu có ô trống + ba thẻ từ trong vùng nội dung — **khớp bố cục**; thẻ từ 242,5 × 150, khe 12.
- Khởi động Explorer 2 lựa chọn, 3 lựa chọn, Đúng/Sai, `order_sequence`: như vòng trước, **khớp**.
- Lệch cũ không đổi: ô bước trên app không có nhãn, artboard có (T2a).

### Chưa kiểm

- **T21 khi thẻ đúng đang nhấc** (test chết ở T27 trước khi đo) và mọi thứ sau chỗ đứng của `testSingleChoiceAndTrueFalseLadder` trên iPad (bậc 2 Đúng/Sai, ảnh `sk084-04-tf-strong`).
- Ảnh `IPadLayoutUITests` và ảnh iPhone của lượt này (thiếu `SK_SCREENSHOT_DIR`); `LessonUITests/testScreenshots` vì vậy bị skip.
- `testAccessibilityAudit` trên máy rảnh (T28). Hiệu năng thật của mọi test trong lượt này (máy tráo bộ nhớ cạn).
- `picture_bar_chart`, lựa chọn chỉ có chữ, `arrange_board` trong Quiz trên iPad (bài mẫu không có); Dynamic Type lớn; VoiceOver thật; Split View 1/2 và 1/3; iPad 13 inch.
- Âm lượng simulator: không bấm được VOLUME_DOWN (phiên tester không có tool simulator); các lượt chạy qua `SKApp.make()` nên đã tắt tiếng.

## ios-dev D2 vòng 3 (02/12)

Chỉ sửa code và chạy `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath <scratchpad>/sk112d5-dd`, kết quả `** TEST BUILD SUCCEEDED **`, exit 0 (log `…/scratchpad/sk112d5-build.log`). Không boot simulator, không chạy test, không commit.

**T27: đọc lại log thì chỗ đứng không phải bậc 2.** `SK084ExplorerHintUITests.swift:66` là `waitHeard(feedback)` của khối **bậc 1**, tức sau lần chạm sai **thứ nhất** (`w1_lotus` = `wrong[0]`), không phải lần thứ hai. Log `sk112d4/ipad-run.log`: `t = 14.96s Tap "lesson.choice.w1_lotus"` là lần chạm đầu tiên sau `sk084-01-idle`. Lúc này `hintLevel` mới là `off`: đang đọc tên nên `naming != nil`, và `soft` chỉ đến sau khi đọc xong lời. Vì vậy `.task(id: hintLevel == .strong)` của vòng 2 vẫn giữ id `false` như lúc mở màn, chưa chạy lại lần nào, nên không thể là nguyên nhân. Có thêm ba dấu hiệu:
- Trên iPad, đoạn từ lúc chạm sai lần 1 đến khi hết lời là cùng một đường code ở D2 vòng 1 và vòng 2, chỉ khác là vòng 2 **bỏ** mỏ neo và phép đo của `RightAnswerMark` (không thêm gì). Vòng 1 chạy đúng test này trên iPad thì xanh, hết 38,0 s (`sk112d3`).
- Trong đoạn này tôi không tìm thấy state nào được ghi theo khung hình hay theo hình học. Phép đo duy nhất là `onGeometryChange(size)` của `ContentPicture`, mà `size` không đổi khi có `scaleEffect` hay `offset`; bậc 1 còn chưa bắt đầu.
- Sau 974 s, thông báo lỗi đọc được `heard` dừng ở "A lotus is a flower, not an animal.", chưa có câu gợi ý đọc tiếp sau đó. Như vậy cả chuỗi audio (chạy trên main actor) cũng đứng yên suốt 16 phút: luồng chính bị chặn hẳn, không phải đang bận chạy hoạt ảnh. Cùng lượt đó máy đang tráo bộ nhớ gần hết (swap trống 365 MB) và các test khác chậm 5–10 lần. Tôi nghi máy hơn là app, nhưng **chưa chứng minh được**: không có profile.

**Vẫn sửa để bỏ hẳn nghi phạm**, theo yêu cầu bật bậc 2 trên iPad mà không ghi state nào:
- Bỏ `.task(id: hintLevel == .strong) { strongReady = … }` khỏi `ipadBody`.
- `shownHint` khi có `metrics.ipadZones` trả thẳng `hintLevel`: không đợi, không ghi `@State`. iPhone và khung giấy Split View giữ nguyên `strongReady` trong `showStrong`, đã xanh 37,98 s ở vòng 2.
- Kết quả: trên đường iPad không còn state nào bị ghi theo khung hình hay hình học. Nhấc và nảy chỉ là `offset` và `scaleEffect` trong `ChoiceHintModifier`, không đổi khung bố cục, nên T21 ("no card taller than its cell") vẫn đúng khi thẻ đang nhấc. Giảm chuyển động: tay đứng yên hiện ngay ở bậc 2 như ảnh `sk084-12-rm-strong` vòng 2.

**T28: không thấy gì mới trong D/D2 động tới màn phóng to Chơi.** Diff chưa commit (D2) không đụng file Chơi nào. Phần token chỉ thêm `Ipad.Grid.ChoicePicture.*` và bỏ hai lá `choicePicture*`, không có lá nào dùng ở Chơi. Phần Chơi của SK-112 C (`831b925`) đã có từ trước, và `testAccessibilityAudit` iPhone vẫn xanh 157 s ở D2 vòng 1, sau C. → **Nghi do máy cạn bộ nhớ.** Đề nghị chạy riêng test này một lượt trên máy rảnh.

**T29: không đổi; đề nghị tester xem lại.** Artboard `iPad-Quiz-Portrait.dc.html` (biến thể `k8`) đặt `<p>Chọn tất cả đáp án đúng.</p>` làm **anh em** của hàng linh vật + bóng nói, trong `section` cột, nên dòng bắt đầu ở mép vùng lời x = 32. Ảnh `t18/png/iPad-Quiz-Portrait-8.png` cũng cho thấy dòng nằm **dưới linh vật**, không dưới bóng nói. App đang khớp artboard (x ≈ 31 pt trong `sk112d-d-multi-portrait.png`). Ở chiều ngang, artboard và app đều đặt dòng ở mép trái cột lời, dưới bóng nói, vì linh vật nằm trên bóng nói. Muốn dời vào dưới bóng nói thì designer phải sửa artboard trước (→ designer). Lệch nhỏ còn lại: artboard dùng 15/**600**, app dùng `Typography.body` (15, đậm thường). Không có token 15/600 riêng, nên tôi giữ nguyên (→ designer: muốn đậm thì thêm token).

**T30 (ý kiến):** app 210 là cỡ T14 của Đúng/Sai trên iPad. Nên giữ chung một cỡ cho Explorer và Discoverer, và để artboard Discoverer theo app như T14 đã làm (`gen_d.py:131` `hh = 120`). Không sửa app. → designer.

**T31 (ý kiến, chưa chắc):** ảnh `multi-portrait` có hai ảnh ngang (đảo, ruộng) hiện nguyên trong ô `tall` 153 × 226. Đây có lẽ đúng là luật `PictureFit` của SK-043 (ảnh 16:9 trong ô cao 0,68 lệch khoảng 2,6 lần, vượt ngưỡng 2,2 nên hiện nguyên) chứ không phải ảnh tải chậm. Ảnh ngang của cùng câu phủ kín cả bốn ô thì chưa giải thích được, cần nhìn lại ảnh. Nếu muốn ô `tall` luôn phủ kín thì phải đổi ngưỡng hoặc cỡ ô: việc của designer/pm, không sửa ở vòng này.

**File đổi:** `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerQuestionStep.swift`.

**Lệnh test đề nghị** (máy rảnh: kiểm `sysctl vm.swapusage` trước; mỗi máy một lượt; sau khi boot thì VOLUME_DOWN ×20):
- iPad: `-only-testing:ScienceKidsUITests/SK084ExplorerHintUITests -only-testing:ScienceKidsUITests/SK112QuizIPadUITests`
- iPhone 16: `-only-testing:ScienceKidsUITests/SK084ExplorerHintUITests -only-testing:ScienceKidsUITests/LessonUITests/testAccessibilityAudit -only-testing:ScienceKidsUITests/LessonUITests/testScreenshots` (nhớ `SK_SCREENSHOT_DIR`).

## Kết quả tester D2 vòng 3 (02/12)

**D2: ĐẠT — mọi bộ xanh trên cả hai máy, không đỏ nào. T27 hết (iPad 38,4 s thay vì 990,7 s), T28 hết (audit 154,5 s pass).** Lượt này máy rảnh hơn vòng 2 nên thời lượng về đúng khoảng bình thường, qua đó cũng chứng minh T28 là nhiễu môi trường. Đã sửa bảng Phân việc dòng D và commit một lần.

### Bộ nhớ trước khi chạy (đo theo yêu cầu, 02:00)

- `sysctl vm.swapusage`: `total = 17408.00M  used = 15897.94M  free = 1510.06M` (vòng 2: free 365,94M → lần này rộng gấp 4).
- `memory_pressure`: `System-wide memory free percentage: 52%`; `top -l 1`: `PhysMem: 15G used (4568M wired, 2816M compressor), 232M unused`, Load Avg 5,20.
- Tiến trình nặng đều **không phải của tester**: `WindowServer` 9529M, `Code Helper (Renderer)` 2568M, `Code Helper (Plugin)` 1935M, ba `Google Chrome Helper` 1840/1507/1233M, `Claude Helper` 1534M. `xcrun simctl list devices booted` **trống**, không có `xcodebuild`/`XCTest` nào đang chạy → không có gì của tester để đóng, không kill tiến trình của Duy.
- Trước lượt iPhone: `used = 15407.06M  free = 976.94M`; sau cùng `used = 15381.44M  free = 1002.56M`.

### Lượt test (mỗi máy một lượt, không chạy lại; iPad xong mới bật iPhone; không `content-cli`)

Không build lại từ đầu: dùng `-derivedDataPath …/scratchpad/sk112d5-dd` (bản `build-for-testing` của ios-dev lúc 01:59), đã kiểm `find apps/ios packages/design-tokens -newer <xctestrun>` **trống** trước khi chạy, nên bản chạy đúng là mã nguồn hiện tại.

`cd packages/design-tokens && npm test`: **10/10 pass** (gồm `CLI --check` trên file thật).

Lượt iPad (iPad Air 11-inch M3 `9AE0EA6E`, log `…/scratchpad/sk112d6/ipad-run.log`, `.xcresult` cùng thư mục; `-only-testing`: `SK084ExplorerHintUITests`, `SK112QuizIPadUITests`, `LessonPlayerTests`):

```
	 Executed 2 tests, with 0 failures (0 unexpected) in 78.078 (78.081) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 169.908 (169.913) seconds
	 Executed 4 tests, with 0 failures (0 unexpected) in 247.987 (247.995) seconds
	 Executed 4 tests, with 0 failures (0 unexpected) in 247.987 (247.997) seconds
	 Executed 0 tests, with 0 failures (0 unexpected) in 0.000 (0.001) seconds
✔ Test run with 267 tests passed after 6.158 seconds.
** TEST SUCCEEDED **
```

- `SK084ExplorerHintUITests` **2/2**: `testReduceMotionStillHints` 39,6 s; `testSingleChoiceAndTrueFalseLadder` **38,4 s pass** (vòng 2: đỏ 990,7 s) → **T27 đóng**.
- `SK112QuizIPadUITests` **2/2**: `testDiscovererQuizBothWays` 105,7 s (vòng 2: 751,9 s trên máy cạn bộ nhớ), `testExplorerQuizBothWays` 64,3 s.
- `LessonPlayerTests` (swift-testing) **267/267 pass** sau 6,16 s → lưới T18 vẫn đúng token sau khi `ExplorerQuestionStep` đổi.
- Số đo lưới in trong log giống hệt vòng 2, không trôi: cột dọc `(198, 363.5|567.5|771.5, 424 × 184)`, cột ngang `(625, 140|308|476, 334 × 148)`, `tall` dọc `(32|225|418|611, 531, 177 × 250)` và ngang `(436|618|800|982, 257.5, 166 × 230)`, `pair` `340 × 210`, Đúng/Sai Discoverer `372 × 210` dọc / `350 × 210` ngang (T30 chưa đổi, đúng ý kiến ios-dev).

Lượt iPhone 16 `3E0435D8` (log `…/scratchpad/sk112d6/iphone-run.log`, `.xcresult` cùng thư mục):

```
	 Executed 2 tests, with 1 test skipped and 0 failures (0 unexpected) in 154.627 (154.628) seconds
	 Executed 2 tests, with 0 failures (0 unexpected) in 57.255 (57.256) seconds
	 Executed 4 tests, with 1 test skipped and 0 failures (0 unexpected) in 211.882 (211.885) seconds
** TEST SUCCEEDED **
```

- `LessonUITests/testAccessibilityAudit` **pass 154,5 s** → **T28 đóng** (xem dưới). `LessonUITests/testScreenshots` **skip** — lỗi của tester lần thứ hai, xem "Chưa kiểm".
- `SK084ExplorerHintUITests` **2/2**: `testSingleChoiceAndTrueFalseLadder` **38,2 s** (vòng 2: 37,98 s; trước D2: 37,87 s) → sửa vòng 3 không đụng gì tới iPhone; `testReduceMotionStillHints` 19,1 s.
- Hai máy đã tắt (`simctl list devices booted` trống). VOLUME_DOWN ×20: phiên tester **không có** tool `mcp__Claude_Code_iOS_Simulator__control`; không mở app tay, mọi lượt chạy qua `SKApp.make()` (SK-113) nên đã tắt tiếng.

### T27 — đóng

Chỗ đứng cũ nay chạy thẳng. Log vòng 3 `…/sk112d6/ipad-run.log:2590-2600` ngay sau cú chạm sai đầu tiên:

```
    t =    15.73s Tap "lesson.choice.w1_lotus" Button
    t =    16.06s     Wait for vn.sciencekids.app to idle
    t =    16.06s Find the "debug.audio" Any
    t =    16.33s Find the "debug.audio" Any
    t =    16.62s Find the "debug.audio" Any
```

Vòng 2 cùng chỗ: `t = 15.57s` rồi `t = 989.75s`. Nay nhịp poll đều 0,27–0,29 s, app rảnh liên tục, cả test hết 38,4 s. Ghi nhận ios-dev đọc lại log đúng: chỗ đứng ở **bậc 1**, không phải bậc 2, nên `.task(id:)` của vòng 2 chưa chạy lần nào — nguyên nhân thật nhiều khả năng là máy cạn bộ nhớ ở vòng 2, nhưng sửa vòng 3 (bỏ hẳn `@State` trên đường iPad, `shownHint` trả thẳng `hintLevel` khi `ipadZones != nil`) vẫn là đúng hướng và không làm hỏng gì: iPad 38,4 s, iPhone 38,2 s, Giảm chuyển động 39,6 s / 19,1 s.

### T28 — đóng, là nhiễu môi trường (có bằng chứng)

`LessonUITests/testAccessibilityAudit` **pass 154,5 s** trên iPhone 16, cùng bản mã nguồn đã đỏ ở vòng 2. Ba số để đối chiếu: D2 vòng 1 pass **157 s** (swap còn rộng), D2 vòng 2 **hết giờ sau 1952 s** (swap free 365,94M, mọi test chậm 5–10 lần), vòng 3 pass **154,5 s** (swap free 1510M lúc bắt đầu). Thời lượng vòng 1 và vòng 3 lệch nhau 2,5 s trong khi vòng 2 lệch 12 lần, và lần đỏ duy nhất rơi đúng vào lượt máy tráo bộ nhớ cạn — audit không hỏng theo mã nguồn, nó hết giờ vì máy. Không có thay đổi nào của D/D2 đụng tới màn phóng to Chơi (chỗ audit đứng ở vòng 2); `git diff` của lượt này không chạm file Chơi nào.

### T21 lúc thẻ nhấc

- Khẳng định "no card taller than its cell" trong `testExplorerQuizBothWays` **xanh** ở cả hai chiều (thẻ đứng yên).
- Lúc thẻ **đang nhấc** thì không có khẳng định số: `SK084ExplorerHintUITests` chỉ có `assertAboveTheBar` (`SK084ExplorerHintUITests.swift:153`) và nó chỉ đo thẻ Đúng/Sai. Kiểm bằng ảnh thay thế: lần đầu chụp được bậc 2 trên iPad (vòng 2 chết trước đó). Ảnh `sk084-03-strong` (xuất từ `…/sk112d6/ipad.xcresult`, `ipad-att/A0CC5458-….png`): thẻ đúng (con vịt) nhấc và viền vàng, **nằm trọn trong ô của nó**, hai thẻ xám bên dưới không bị đẩy — mép thẻ đo trên ảnh ≈ 448 pt bề rộng so với ô 424, đúng bằng `scaleEffect` của nhịp nảy (≈ 1,05), là hoạt ảnh vẽ, không phải khung bố cục. Ba thẻ vẫn ở `y` 363,5 / 567,5 / 771,5 như log. Ảnh `sk084-04-tf-strong` (`ipad-att/89E3BCE6-….png`, cũng lần đầu chụp được): thẻ Đúng/Sai đúng được tô vàng, ảnh con trâu phủ kín khung, không thẻ nào tràn.
- → T21 **đạt** ở mức kiểm được; "số đo lúc nhấc" vẫn chưa có khẳng định tự động (xem "Chưa kiểm").

### Từng điểm còn lại của D2

- **T18, ba điều kiện, T22, T23, T24, T25, T26:** giữ nguyên kết quả ĐẠT của vòng 2, lượt này chạy lại toàn bộ `SK112QuizIPadUITests` (2/2) và `LessonPlayerTests` (267) nên vẫn xanh.
- **Token:** `npm test` 10/10, `Tokens.swift` 229 lá khớp `tokens.json`.
- **T29, T30, T31:** nhận ý kiến ios-dev, chuyển designer, **không chặn D2**; T29 app đang khớp artboard nên tester rút lại, T30 và T31 để designer chốt.
- **Rà diff vòng 3** (`ExplorerQuestionStep.swift`): chỉ hai chỗ — `shownHint` rẽ nhánh theo `metrics.ipadZones`, và chú thích. Không hard-code màu, không chuỗi mới, không secret, không đụng offline. `git status` vùng commit không có `Local.xcconfig` hay `.env`.

### Chưa kiểm

- **Ảnh iPhone lại thiếu**: `LessonUITests/testScreenshots` skip vì `SK_SCREENSHOT_DIR` không tới được runner, dù lượt này đã truyền `TEST_RUNNER_SK_SCREENSHOT_DIR` và `TEST_RUNNER_SK_SHOT_DIR` trên dòng lệnh `xcodebuild test` (log `…/sk112d6/iphone-run.log:1981`). Cùng lý do, iPad không ghi file `SK_SHOT_DIR`; ảnh iPad lượt này lấy bằng `xcrun xcresulttool export attachments` từ `.xcresult`. Lỗi của tester, không phải của app; theo luật một lượt thì **không chạy lại**. Lần sau: dùng test plan hoặc `--test-iterations`-free scheme có sẵn biến, hoặc xuất thẳng từ `.xcresult`.
- Khẳng định số cho T21 lúc thẻ đang nhấc (cần ios-dev thêm phép đo vào `SK084ExplorerHintUITests` nếu muốn khoá lại).
- `picture_bar_chart`, lựa chọn chỉ có chữ, `arrange_board` trong Quiz trên iPad (bài mẫu không có); Dynamic Type lớn; VoiceOver thật; Split View 1/2 và 1/3; iPad 13 inch.
- Âm lượng simulator: không bấm được VOLUME_DOWN (phiên tester không có tool simulator); các lượt chạy qua `SKApp.make()` nên đã tắt tiếng.

## Kết quả designer T30, T31 (02/12)

Chỉ sửa `design/play-ui/ipad-gen/gen_d.py` rồi chạy lại `python3 gen_d.py` (không sửa tay `.dc.html`; không cần `canvas_update.py` vì board không đổi). Không build, không simulator, không commit.

### T30 · Đúng/Sai Discoverer trên iPad: artboard theo app
- `fmt_tf` (Discoverer): thẻ **210** (= `metrics.illustration(DiscovererMetrics.trueFalseHeight 150)`), ngón tay **120** (`illustration(86)`) ở trên, **một chữ** theo ngôn ngữ câu ("True"/"False", `Typography.title` Phudu 21/900) ở dưới, khe 6, đệm 8; khe hai thẻ **12** (`Space.s12`), nên thẻ rộng **372 dọc / 350 ngang**, đúng số tester đo (`372 × 210`, `350 × 210`). Bỏ kiểu cũ ngón tay trái + hai dòng "True / Đúng" bên phải (app không có).
- Explorer giữ nguyên: thẻ 150, ngón tay 104, không chữ, khe 20 (T14, `IPadQuizMetrics.trueFalseHeight`).
- Đính chính nhỏ ý ios-dev dòng 855: app **không** dùng chung một cỡ cho hai nhóm tuổi — Explorer iPad 150 (T14), Discoverer iPad 210 (`illustration`, chưa có nhánh iPad riêng). Designer chấp nhận lệch này: thẻ Discoverer có chữ dưới ngón tay nên cần cao hơn; ảnh câu hỏi `flex: 1` co lại, vẫn vừa vùng nội dung ở cả hai chiều (đã chụp bản xem trước bằng Chrome headless, giảm chuyển động: dọc ảnh ~440, hai thẻ nằm trọn trên khoang đáy; ngang ảnh co còn ~290).
- File sinh lại: `design/play-ui/project/iPad-Quiz-Portrait.dc.html`, `iPad-Quiz-Landscape.dc.html` (mỗi file một khối Đúng/Sai Discoverer đổi, khối khác giữ nguyên byte).

### T31 · Ảnh `multi_choice` trong ô `tall`: giữ luật `PictureFit`, không đổi ngưỡng, không đổi cỡ ô
Quyết định (designer, tự quyết theo chế độ tự chạy):
- **Giữ `PictureFit.maxCropRatio` 2,2** và ô `tall` 177 × 250 dọc / 166 × 230 ngang (tỉ lệ ~0,71).
- Lý do: ô `tall` là chỗ của khung nội dung `choice_4` Discoverer/Scientist = **4:5** (`tools/content-cli/image-slots.json`). Ảnh nội dung thật đã crop 4:5 lệch ô `tall` chỉ 0,8 / 0,71 ≈ **1,13** → luôn phủ kín (cắt ~12%). Hai ảnh đảo, ruộng trong fixture là ảnh **16:9** chưa crop theo khung: lệch ≈ 2,5 > 2,2 nên app hiện nguyên ảnh, đúng luật SK-043 (ảnh sai hướng thì hiện cả ảnh chứ không cắt mất chủ thể). Trên iPhone cùng ảnh trong ô 4:5 cũng lệch 2,2 trở lên, nên đây là lỗi crop của fixture, không phải của bố cục iPad. Nới ngưỡng (vd 2,6) sẽ làm mọi ảnh ngang lọt khung bị cắt mất hai phần ba ở cả iPhone; đổi ô `tall` sang vuông thì 4 ô không còn vừa một hàng 756 dọc.
- Nội dung thật đã được `images fetch`/`build` cảnh báo khi lệch khung quá 2,2, nên bé không gặp trường hợp này ở gói thật.
- → ios-dev (đề xuất, vùng `apps/ios`): crop hai ảnh 16:9 của fixture `multi_choice` về 4:5 nếu muốn ảnh chụp test khớp artboard. Việc "ảnh ngang (landscape) cùng câu lại phủ kín cả bốn" chưa giải thích được bằng luật này (16:9 trong 166 × 230 cũng lệch 2,5): nhờ tester mở lại `sk112d-d-multi-landscape.png` xem có đúng cùng câu, cùng ảnh không; nếu đúng thì là lỗi `ContentPicture` (đo ô trước khi ảnh có cỡ thật), chuyển ios-dev.

## Kết quả ios-dev mục A (02/12)

Chưa commit. Lượt này chỉ code + `xcodegen generate` + `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath …/scratchpad/sk112a-dd`: `** TEST BUILD SUCCEEDED **`, exit 0, không cảnh báo ở file đã sửa (log `…/scratchpad/sk112a-build2.log`). Swap trước build: free 1438M, sau 1167M. **Chưa chạy test nào, chưa boot simulator, chưa có ảnh** (tester chạy). Làm trọn cả bốn màn của A: Trang chủ, Chủ đề, Chào mừng, Hồ sơ của bé; iPhone giữ nguyên (nhánh `ipadZones == nil` là code cũ).

### Kiến trúc (theo cách B/C/D)
- Mỗi màn rẽ nhánh `if let zones = metrics.ipadZones { ipadBody } else { phoneBody }`; ngang/dọc dùng `LayoutMetrics.ipadZones` (ngang khi rộng > cao và ≥ 700, Split View 1/2 dưới 700 là dọc, compact là phone). Lề/khe lấy `Tokens.Layout.Ipad.*`; số đo canvas không có token để ở `ScreenMetrics` mục "iPad own layouts" (nguồn `ipad-gen/gen_a.py`).
- `LayoutMetrics.homeSidebarWidth` đổi nghĩa: `layout.ipad.sidebar_width` (300) chỉ khi iPad ngang, còn lại `nil` (thay layout A SK-013 340 + cột 600). `LayoutMetricsTests` sửa dòng cũ + thêm `homeSidebar` (4 cỡ).
- `JourneyMap(segments:)` + `JourneyMapEntry.entries(_:only:)`: vẽ một phần các chặng (cờ đích chỉ sau chặng cuối) để bản đồ ngang chia hai cột. Bỏ `JourneySegmentList` (danh sách chặng trên thanh bên 340 cũ; artboard mới không có).

### Từng màn
- **Trang chủ** (`HomeScreen.swift`, `IPadHome`): ngang = thanh bên 300 (chào + avatar 64, chip chuỗi ngày và sao 56, 4 mục điều hướng ≥ 58, "Cài đặt" ở đáy, id `home.settings`) | cột nội dung (lề trái 36, phải 32): thẻ Học tiếp ngang hết cột, hàng "Hành trình Year 3 · n chủ đề … [Explorer Discoverer Scientist]", bản đồ chia hai cột chặng (nửa đầu trái, khe 40). Dọc = thanh đầu (avatar 64, chip, cài đặt), Học tiếp, hàng tiêu đề + chip nhóm, bản đồ một cột, dải tab 600 canh giữa ở đáy. Thẻ Học tiếp iPad (`ContinueCard(wide:)`): đĩa chủ đề 150 trái, chữ giữa, nút play phải, lớp vàng hoè (`shadow.offset_accent`). Tab Thẻ/Huy hiệu/Từ vựng vẫn là cột compact ≤ 600 trong vùng nội dung (mục E).
- **Chủ đề** (`TopicScreen.swift`, `ipadBody` + `IPadLessonGrid`): header ngang hết màn; ngang = cột lời `ipadLeadWidth` (372 ở 1180: bìa 372 × 230, tiến độ, phiếu câu hỏi lớn, chip Từ vựng; cuộn riêng) | lưới bài 3 cột ô 220, khe 26 × 20; dọc = bìa 300 × 210 cạnh tiến độ/câu hỏi/chip, dưới là lưới 3 cột ô 236 (khe 24, vừa đúng 756). Thẻ bài (`OpenLessonRow(cardWidth:)`, `ComingSoonLessonRow(cardWidth:)`): ảnh 0,66 bề ngang trên, "Bài n · …" (sao khi xong), tên; bài kế nổi −6 trên lớp vàng hoè + nhãn cắt "Học tiếp"/"Đang học" trên ảnh; bài xong có triện lá tre góc ảnh; bài chưa viết là giấy lõm có số. Id giữ nguyên (`topic.lesson.N`, `topic.lesson.soon.N`, `topic.title`, `topic.progress`, `header.back`). Vùng có id `ipad.zone.lead` rồi `ipad.zone.content` (VoiceOver đọc chủ đề trước bài).
- **Chào mừng** (`WelcomeScreen.swift`): ngang = cảnh giấy 560 + câu chào bên trái, khe 48, tên app + câu hỏi chế độ + 3 thẻ bên phải; dọc = một cột ≤ 560 giữa màn, cảnh 600. "Tiếp" 360 góc dưới phải.
- **Hồ sơ của bé** (`ProfileSetupScreen.swift`): header ngang hết; ngang = cột 400 (linh vật 150, ghi chú riêng tư) | form ≤ 620 (tên, avatar 6 ô một hàng, lớp + thẻ thế giới, giọng đọc), khe 56; dọc = một cột 640 giữa màn (linh vật 110 + ghi chú riêng tư trên form). "Bắt đầu hành trình" 360 ở mép phải form.

### Lệch artboard (có lý do)
- Thẻ Học tiếp: đĩa chủ đề 150 thay ảnh 195 × 150 (gói không có ảnh chủ đề); nút là đĩa play như iPhone, không phải nút chữ 200 (không thêm chuỗi, giữ một kiểu nút "vào bài" toàn app).
- Thanh bên ngang không có tiêu đề hành trình + chip nhóm (artboard không có; app cần chip nhóm SK-030): chuyển lên hàng tiêu đề trong cột nội dung, cả dọc lẫn ngang.
- Bản đồ dọc vẫn tối đa 600 (`JourneyMapGeometry.maxWidth`, chữ trạm tối đa 300) canh giữa vùng 756; ngang mỗi cột ~386. Đổi trần 600 cần designer sửa spec bản đồ (SK-034), không làm ở A.
- Chủ đề: không có linh vật + bóng nói "Bài tiếp: …" ở đáy cột (cần chuỗi + giọng mới → content-editor nếu muốn); bìa là ảnh bài đầu tiên có ảnh, không có thì đĩa chủ đề. Thẻ bài kế không có đĩa play/nhịp lặp (artboard không có).
- Chào mừng: giữ phần chọn chế độ ngôn ngữ của app (artboard chỉ có "Bắt đầu" + "Đăng nhập", app chưa có đăng nhập ở màn này).
- Hồ sơ: cột lời không có tiêu đề "Bé tên gì nhỉ?" + câu giải thích (chưa có chuỗi; tiêu đề màn ở header). Ô lớp và giọng giữ chip như iPhone, không phải dải lõm.

### Test
- Unit: `DesignSystemTests/LayoutMetricsTests` (sửa `ticketWidths`, thêm `homeSidebar`).
- UI mới `ScienceKidsUITests/SK112HomeIPadUITests/testOnboardingHomeTopicBothWays` (bỏ qua trên iPhone): Chào mừng → Hồ sơ → Trang chủ → Chủ đề, mỗi màn dọc rồi ngang, đo khung chính: nút Tiếp/Bắt đầu 360 ở lề phải; thẻ chế độ bên phải cảnh (ngang) hoặc cột ≤ 560 giữa màn (dọc); ô tên ≤ 620 bên phải cột 400 (ngang) / ≤ 640 giữa màn (dọc), 6 avatar một hàng; tab trên thanh bên ≤ 300 (ngang) / dải 600 giữa đáy (dọc), Học tiếp hết cột; thẻ bài 220 / 236, 3 cột, bên phải cột lời (ngang) / bắt đầu ở lề 32 (dọc). In số đo ra log (`SK-112 A …`), ảnh đính vào `.xcresult` tên `sk112a-<màn>-<chiều>` (không phụ thuộc `SK_SCREENSHOT_DIR`).
- Sửa `IPadLayoutUITests/testScreensAndScreenshots`: bỏ kiểm thanh bên 340 + `home.sidebar.segment.1`; iPad dọc kiểm dải tab ở đáy trong 600; Chủ đề iPad không còn `checkPaperFrame`.

### Cho tester (mỗi máy một lượt, đo `sysctl vm.swapusage` trước, VOLUME_DOWN ×20 sau khi boot)
Dùng bản đã build, không build lại (`find apps/ios -newer <xctestrun>` phải trống):
```
cd apps/ios
XR=/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk112a-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun
# iPad Air 11-inch (M3)
xcodebuild test-without-building -xctestrun $XR -destination 'platform=iOS Simulator,id=9AE0EA6E-068C-40C2-A486-B2E8B0C95E5F' \
  -only-testing:ScienceKidsUITests/SK112HomeIPadUITests \
  -only-testing:ScienceKidsUITests/IPadLayoutUITests/testScreensAndScreenshots \
  -only-testing:ScienceKidsUITests/IPadLayoutUITests/testHomeTouchTargetsBothWays \
  -only-testing:DesignSystemTests/LayoutMetricsTests
# iPhone 16 (không dùng iPhone 16 Pro)
xcodebuild test-without-building -xctestrun $XR -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -only-testing:ScienceKidsUITests/OnboardingUITests \
  -only-testing:ScienceKidsUITests/IPadLayoutUITests/testHomeTouchTargetsBothWays \
  -only-testing:ScienceKidsUITests/SK101ScientistUITests \
  -only-testing:ScienceKidsUITests/SK080ArrangeUITests \
  -only-testing:ContentModelTests/ScientistBlocksTests
```
(Lượt iPhone gồm cả nợ SK-101: fixture, nhãn thẻ Ráp hình, ý chính Tổng kết.) Ảnh: `xcrun xcresulttool export attachments --path <xcresult> --output-path <dir>`.

### Chưa kiểm / còn mở
- Chưa chạy lần nào: mọi số đo trong `SK112HomeIPadUITests` là theo code + artboard, có thể lệch vài pt (ví dụ `home.start_lesson` mép phải = cửa sổ − 32 − 20).
- Hồ sơ có bàn phím mở khi xoay: test chạm avatar để đóng bàn phím trước khi xoay; xoay khi bàn phím đang mở chưa kiểm.
- Dynamic Type lớn (thanh bên cuộn được; thẻ bài cao theo chữ nên hàng lưới có thể lệch), VoiceOver thật, Split View 1/2 và 1/3, iPad 13 inch, Explorer (Trang chủ, Chủ đề Explorer dùng cùng bố cục, chỉ khác vùng chạm/bo góc theo `ageGroup`).
- Mục E (Bộ sưu tập, Bố mẹ, Cài đặt, Nguồn hình) chưa làm: các tab Thẻ/Huy hiệu/Từ vựng vẫn là cột ≤ 600 trong vùng nội dung Trang chủ.

## Tester mục A (02/12) — KHÔNG ĐẠT, chưa commit

Một lượt mỗi máy, `test-without-building` trên bản `sk112a-dd` (`find apps/ios -newer <xctestrun>` trống → đúng bản ios-dev build). Simulator đã `shutdown all` sau khi xong. Tắt tiếng bằng cờ SK-113 (`SKApp.make()`); không chạy content-cli.

| Lượt | Máy | Kết quả | Log |
| --- | --- | --- | --- |
| iPad | iPad Air 11-inch M3 `9AE0EA6E` | UI **2/3** (`testHomeTouchTargetsBothWays` ✔ 35,5s, `testScreensAndScreenshots` ✔ 133,0s, `SK112HomeIPadUITests` ✘), unit `LayoutMetricsTests` **15/15 ✔** | `…/scratchpad/sk112a-ipad.log`, `sk112a-ipad.xcresult` |
| iPhone | iPhone 16 `3E0435D8` | UI **18/19** (1 skip): `OnboardingUITests` 9 ✔ / 1 skip / **1 ✘**, `IPadLayoutUITests/testHomeTouchTargetsBothWays` ✔, `SK080ArrangeUITests` 4/4 ✔, `SK101ScientistUITests` 3/3 ✔; unit `ScientistBlocksTests` **6/6 ✔** | `…/scratchpad/sk112a-iphone.log`, `sk112a-iphone.xcresult` |

Swap: trước lượt iPad free 1401M, trước lượt iPhone free 1541M, sau cùng free 1383M.

**Đạt:** chạm ≥ 48 trên iPad dọc + ngang (`testHomeTouchTargetsBothWays` xanh cả hai máy); iPhone không đổi bố cục (OnboardingUITests còn lại, SK080, SK101 xanh); nợ SK-101 (a) fixture — `ScientistBlocksTests` 6/6, ảnh `sk101-22-experiment-explain` đúng dầu ăn/táo, không còn "peanut"; (b) nhãn dài — `sk101-35-sample-play` hiện đủ "Light packed in a small patch" (3 dòng, không cắt), `sk101-38-sample-recap` ba ý chính đủ chữ, không cắt dòng 4.

### Lỗi (→ ios-dev)

**A-1 · lỗi chặn · Hồ sơ của bé iPad dọc: cột rộng 654 > 640, nút "Bắt đầu hành trình" lệch mép cột 7pt**
Tái hiện: iPad Air 11 dọc (820 × 1180) → Chào mừng → chọn Song ngữ → Tiếp → nhập tên, chọn avatar, chọn lớp 3 → đo `profile.name`.
Mong đợi: ô tên ≤ 640 (`Tokens.Layout.Ipad.readingMaxWidth`, designer quyết định 10) và `profile.start.maxX == profile.name.maxX`.
Thực tế: `name (83.0, 291.0, 654.0, 70.0)` → rộng 654; `start (370.0, 1062.0, 360.0, 65.0)` → maxX 730 so với 737 của cột.
Log: `apps/ios/ScienceKidsUITests/SK112HomeIPadUITests.swift:71` — `XCTAssertLessThanOrEqual failed: ("654.0") is greater than ("641.0")`.
Nguyên nhân nghi: ở `apps/ios/ScienceKids/Onboarding/ProfileSetupScreen.swift:93` cột dọc dùng `.frame(maxWidth: Tokens.Layout.Ipad.readingMaxWidth)` nhưng một con của `form` có bề ngang tối thiểu 654 nên `maxWidth` không ép được (ứng viên: hàng 6 avatar một hàng `ProfileSetupScreen.swift:206`, hoặc hàng chip lớp/thẻ thế giới). Thanh `startBar` thì bị ép đúng 640 + 2 × lề (`ProfileSetupScreen.swift:131`) nên hai mép lệch nhau. Không sửa code sản phẩm để test xanh.
Hệ quả phụ: test dừng ở bước Hồ sơ nên **Trang chủ và Chủ đề iPad (dọc + ngang) chưa được đo lần nào** — phần còn lại của mục A coi như chưa kiểm.

**A-2 · lỗi · `OnboardingUITests/testStartNeedsNameAvatarAndGrade` đỏ vì mong đợi cũ của SK-101**
Tái hiện: iPhone 16 → Chào mừng → Tiếp → tên "An", avatar cá, chọn lớp 5 → đọc nhãn `profile.world`.
Mong đợi (test): nhãn chứa "Discoverer" (Scientist chưa có bài → "học thử Discoverer").
Thực tế: nhãn là `Scientist, 9–11 tuổi · Year 5–6, Thế giới học của bé`.
`apps/ios/ScienceKidsUITests/OnboardingUITests.swift:199`. App đúng: SK-101 đã đưa bài Scientist vào gói nên `model.worldsWithLessons` có `scientist`, dòng "học thử" tắt theo `ProfileSetupScreen.swift:334`. Đây là mong đợi test cũ, do commit `7026a85` (SK-100/101) để lại, không phải lỗi của diff mục A — nhưng vẫn làm bộ test đỏ nên chưa đóng được ticket. Đề xuất: ios-dev sửa hai dòng `OnboardingUITests.swift:198-199` thành "Scientist có bài, không còn dòng học thử" (tester không sửa file trong `apps/ios`).

### Góp ý
- Thẻ Ráp hình: khi tên 3 dòng, ảnh co mạnh nên trong cùng một hàng các ô có ảnh to nhỏ khác nhau rõ (`sk101-35-sample-play`: "Summer" ảnh lớn, "Light packed in a small patch" ảnh nhỏ). Đúng như ios-dev ghi ở SK-101 (b); nếu designer muốn đều thì phải cho ô cao hơn.
- `sk101-22-experiment-explain`: hai lựa chọn "The oil spot" / "The apple spot" hiện cùng một hình vuông bo góc trống như nhau — nhờ ios-dev xác nhận đây là tranh "vệt trên giấy" hay là ảnh `Material-oil` / `Material-apple` không nạp được.


## ios-dev mục A vòng 2 (02/12)

Chưa commit, chưa chạy test, chưa boot simulator. `xcodegen generate` + `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath …/scratchpad/sk112a2-dd`: `** TEST BUILD SUCCEEDED **`, exit 0, không lỗi (log `…/scratchpad/sk112a2-build.log`).

### A-1 · Hồ sơ iPad dọc 654 > 640
- Rà mọi con của form (`ProfileSetupScreen.swift:105-111`): ô tên (`frame(minHeight: 56)`, không bề rộng cứng), lưới 6 avatar (`LazyVGrid` 6 cột `.flexible()`, ô 50 + chữ co `minimumScaleFactor`: tối thiểu ~6 × 50 + 5 × 10 + 5 ≈ 355), 5 chip lớp và 3 chip giọng (`frame(maxWidth: .infinity)`, chữ co được), thẻ thế giới (chữ xuống dòng), header và dải lời (chữ `fixedSize(horizontal: false, …)`). Không con nào có bề ngang tối thiểu gần 640.
- Số đo của tester tự chỉ ra: `name (83, 291, 654, 70)` lệch **7 pt ở cả bốn phía** so với ô giấy 640 × 56 (cao 56 = `TouchTarget.discoverer`, chữ `sentence` 19 × 1,3 ≈ 25 không đẩy được ô lên 70). Một con rộng hơn cột chỉ làm form rộng ra chứ không làm ô cao thêm 14. Còn `start.maxX = 730 = 90 + 640` đúng mép cột 640 giữa 820. Kết luận: cột đúng 640 (90…730); khung accessibility của `TextField` trên iPad là khung giấy nới 7 pt mỗi phía (nghi vùng focus/hover của iPadOS), không phải bề rộng bố cục. **Không sửa code sản phẩm.**
- Sửa test (`apps/ios/ScienceKidsUITests/SK112HomeIPadUITests.swift:61-84`): đo form bằng vùng `ipad.zone.content` chứa `profile.name` (khung chính của form: một con rộng quá cột vẫn làm vùng này rộng ra, nên test vẫn bắt lỗi tràn thật); ô tên chỉ kiểm nằm giữa form (`midX` ±2) và lệch bề ngang ≤ 16. Mong đợi giữ nguyên: dọc form ≤ 641, giữa màn ±8, `start.maxX == form.maxX` ±6; ngang form ≤ 621, `form.minX > 482`, `start.maxX = cửa sổ − 32`. Log in thêm `form`.
- → tester: mở `sk112a-profile-portrait` xem mép giấy ô tên ở x = 90 và 730 (không phải 83/737). Nếu ảnh cho thấy ô giấy thật rộng 654 thì giả thuyết sai, báo lại kèm số `form` trong log.

### A-2 · `OnboardingUITests.swift:195-199`
Lớp 5 = Scientist có bài từ SK-101: đổi mong đợi thành nhãn `profile.world` chứa "Scientist" và **không** chứa "Discoverer" (không còn dòng học thử), chú thích sửa theo.

### Rà số đo Trang chủ và Chủ đề (đọc code, chưa chạy)
- Trang chủ: khớp code. Ngang: hàng tab ở thanh bên (lề 24/20 → maxX 280 ≤ 301), chào ≤ 301, trạm bản đồ trong cột (≥ 336), nút play `home.start_lesson` maxX = 1180 − 32 (lề cột) − 20 (`ipadContinuePadding.trailing`) = 1128. Dọc: dải tab 600 giữa đáy (110…710), chào ở thanh đầu, play maxX = 820 − 52 = 768. Id `tab.<id>` có cả trên hàng thanh bên (`HomeScreen.swift:261`) lẫn dải đáy. Không sửa.
- Chủ đề: thẻ 220 (ngang, lưới 3 × 220 + 2 × 20 = 700 canh giữa vùng 712 → x 442 > 402) / 236 (dọc, 3 × 236 + 2 × 24 = 756 → x 32), tiến độ trong cột lời 32…404 ≤ 453. **Sửa test** (`SK112HomeIPadUITests.swift:126-133`): thẻ bài kế nổi −6 pt (`TopicScreen.swift:700`), nên nếu bài kế không phải ô cột 1 thì thẻ "đầu tiên" theo `minY` là ô giữa và mong đợi `first.minX == 32` sai. Nay hàng đầu = các thẻ cao gần bằng thẻ trên cùng, `first` = thẻ trái nhất của hàng đó; kiểm bề rộng cả hàng đầu.

### Việc 2 · SK-095
`collectible.set.plant_life` (pm chốt lượt 6: EN "Plant life cards", VI "Thẻ sự sống của cây", theo mẫu các bộ khác) vào `Localizable.xcstrings` + hàng `plant_life` trong `InfoPlistTests.collectibleSetNames` (`ScienceKidsTests/InfoPlistTests.swift:189-190, 216-217`). Build lại sau khi đổi tên (cùng derivedData `…/scratchpad/sk112a2-dd`): `** TEST BUILD SUCCEEDED **`, exit 0, log `…/scratchpad/sk112a2-build2.log`, xctestrun `…/sk112a2-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun`.

### Cho tester (mỗi máy một lượt, `sysctl vm.swapusage` trước, VOLUME_DOWN ×20 sau khi boot)
Dùng bản đã build (`find apps/ios -newer $XR` phải trống):
```
cd apps/ios
XR=/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk112a2-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun
# iPad Air 11-inch (M3)
xcodebuild test-without-building -xctestrun $XR -destination 'platform=iOS Simulator,id=9AE0EA6E-068C-40C2-A486-B2E8B0C95E5F' \
  -only-testing:ScienceKidsUITests/SK112HomeIPadUITests \
  -only-testing:ScienceKidsUITests/IPadLayoutUITests/testScreensAndScreenshots \
  -only-testing:ScienceKidsUITests/IPadLayoutUITests/testHomeTouchTargetsBothWays \
  -only-testing:DesignSystemTests/LayoutMetricsTests
# iPhone 16 (không dùng iPhone 16 Pro)
xcodebuild test-without-building -xctestrun $XR -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -only-testing:ScienceKidsUITests/OnboardingUITests \
  -only-testing:ScienceKidsTests/InfoPlistTests
```
Lượt iPad thêm so với vòng 1: không (bộ `SK112HomeIPadUITests` nay chạy hết Trang chủ + Chủ đề). Lượt iPhone: chỉ `OnboardingUITests` (A-2) + `InfoPlistTests` (SK-095); SK080/SK101/`ScientistBlocksTests` đã xanh vòng 1 và không có file nào của chúng đổi. Ảnh: `xcrun xcresulttool export attachments --path <xcresult> --output-path <dir>`.

### Chưa chắc
- Giả thuyết "khung accessibility nới 7 pt" suy từ số đo (cao 70 = 56 + 14), chưa kiểm trên máy.
- Trang chủ/Chủ đề iPad mới rà bằng đọc code, chưa chạy lần nào.


## Tester mục A vòng 2 (02/12) — KHÔNG ĐẠT, chưa commit

Một lượt mỗi máy, `test-without-building` trên bản `sk112a2-dd` (`find apps/ios -newer <xctestrun>` trống → đúng bản ios-dev build 15:25). Tắt tiếng bằng cờ SK-113 (`SKApp.make()`); không chạy content-cli; `shutdown all` sau khi xong.

| Lượt | Máy | Kết quả | Log |
| --- | --- | --- | --- |
| iPad | iPad Air 11-inch M3 `9AE0EA6E` | UI **2/3** (`testHomeTouchTargetsBothWays` ✔ 39,0s, `testScreensAndScreenshots` ✔ 133,1s, `SK112HomeIPadUITests` ✘ 14,4s), unit `LayoutMetricsTests` **15/15 ✔** | `…/scratchpad/sk112a2-ipad.log`, `sk112a2-ipad.xcresult` |
| iPhone | iPhone 16 `3E0435D8` | **ĐẠT**: `OnboardingUITests` 10 ✔ / 1 skip (`testScreenshots`, thiếu `SK_SCREENSHOT_DIR`) / 0 ✘; `InfoPlistTests` **13/13 ✔** (có hàng `plantLife` → EN "Plant life cards", VI "Thẻ sự sống của cây") | `…/scratchpad/sk112a2-iphone.log`, `sk112a2-iphone.xcresult` |

Swap: trước lượt iPad free 751M, trước lượt iPhone free 969M.

**A-2 đã sửa xong** (`OnboardingUITests/testStartNeedsNameAvatarAndGrade` xanh, nhãn "Scientist" không còn dòng học thử). **SK-095** `collectible.set.plant_life` đạt.

### A-1 vẫn chặn (→ ios-dev, vòng 3)

**Giả thuyết của ios-dev ĐÚNG — app không sai bố cục.** Không có ảnh `sk112a-profile-portrait` trong `.xcresult` (test đỏ trước khi chụp), nên tester lấy khung cuối của bản ghi màn hình đính kèm (`xcresulttool export attachments` → `7E217136….mp4`, `ffmpeg -sseof -1`) ra `…/scratchpad/sk112a2-profile-portrait.png` (1640 × 2360 = 820 × 1180 @2x) và đo pixel (`…/scratchpad/scan2.py`, `scan3.py`):

| Phần tử | Mép trái (pt) | Mép phải (pt) | Bề ngang |
| --- | --- | --- | --- |
| Giấy ô tên (đo pixel) | **90,0** | **729,75** | **≈ 640** |
| Hàng 6 avatar (kể cả bóng) | 88,5 | 726,0 | ≤ 640 |
| Hàng chip lớp / giọng (kể cả bóng) | 88,5 | 731,0 | ≤ 640 |
| Nút "Bắt đầu hành trình" | 370,0 | 729,5 | 360 |
| `profile.name` theo accessibility | 83,0 | 737,0 | 654 |

Giấy ô tên nằm đúng 90…730 (cột 640 giữa 820), cao ≈ 298…351 pt ≈ 53–56 — **đúng mép cột, không con nào tràn**. Khung accessibility của `TextField` quả là giấy nới 7 pt mỗi phía.

**Nhưng cách sửa test vòng 2 không chạy được: vùng `ipad.zone.content` cũng dính 7 pt đó.** Log `sk112a2-ipad.log:1070`:
`SK-112 A profile portrait: window (820.0, 1180.0), form (83.0, 269.5, 654.0, 533.0), name (83.0, 291.0, 654.0, 70.0), start (370.0, 1062.0, 360.0, 65.0)`
→ `SK112HomeIPadUITests.swift:79` đỏ: `XCTAssertLessThanOrEqual failed: ("654.0") is greater than ("641.0")`. Vì `accessibilityElement(children: .contain)` (`ProfileSetupScreen.swift:90-92`) lấy khung là hợp các khung con, nên vùng form thừa hưởng đúng 7 pt nới của ô tên; đo vùng không gỡ được lỗi này.

Tái hiện: iPad Air 11 dọc → Chào mừng → Song ngữ → Tiếp → tên "Minh", avatar Ếch, lớp 3 → in `form`/`name`.
Mong đợi: bộ `SK112HomeIPadUITests` xanh và đo được cả Trang chủ + Chủ đề.
Thực tế: dừng ở Hồ sơ dọc, **Trang chủ và Chủ đề iPad vẫn chưa được đo lần nào (vòng 2/2)**.

Đề xuất (tester không sửa `apps/ios`): đo cột bằng phần tử có khung thật — mép trái `profile.avatar.ca` và mép phải `profile.avatar.trau` (hoặc `profile.grade.1` / `profile.grade.5`), còn ô tên thì chấp nhận nới đã biết (`name.width ≤ 640 + 16`, `name.midX` giữa cột). Thêm: đặt `continueAfterFailure = true` hoặc tách mỗi màn một `func test…` để một lỗi ở Hồ sơ không che luôn Trang chủ/Chủ đề.

### Góp ý
- Kiểm thử chạm của `IPadLayoutUITests` in nhiều dòng `audit[...]: 1 Contrast failed` trên iPhone (`Cá`, `Gà`, `Mèo`, `Chim sẻ`, nhãn tab, `0/2`…) — test không đỏ vì audit chỉ in, nhưng nhờ designer xem lại tương phản chữ trên thẻ avatar và nhãn tab.

## ios-dev mục A vòng 3 (02/12)

Chỉ sửa test, không đổi app (tester vòng 2 đã đo pixel: giấy ô tên 90…730, đúng cột 640).

`apps/ios/ScienceKidsUITests/SK112HomeIPadUITests.swift`:
- Tách thành 4 test độc lập, mỗi test tự mở app với hồ sơ reset: `testWelcomeBothWays`, `testProfileBothWays`, `testHomeBothWays`, `testTopicBothWays`. Lỗi ở Hồ sơ không còn che Trang chủ và Chủ đề. Bước chung gom vào `launch()`, `fillProfile(_:)`, `openHome(_:)`.
- Hồ sơ đo cột bằng 6 avatar (khung nút là thẻ thật, không nới): mép trái = `minX` avatar đầu; avatar cuối kết thúc trong mép phải đúng `gridTrailingInset` 5pt (`LayoutMetrics`, lớp `offsetAccent` rộng nhất). Bỏ hẳn `ipad.zone.content` (vùng `.contain` lấy hợp khung con nên dính 7pt nới của ô tên).
  - Dọc: mép trái = (820 − 640)/2 ±1; mép phải = window − mép trái; avatar cuối trong [phải − 6, phải + 1]; `profile.start.maxX` = mép phải ±1; ô tên chỉ kiểm `midX` giữa màn ±2 và `width ≤ 656`.
  - Ngang: mép trái > 32 + 400 + 50; avatar đầu…cuối + 5 ≤ 621; ô tên `width ≤ 636`, `midX` giữa cột ±8; start ở lề phải ±4.
  - Vẫn kiểm 6 avatar một hàng, nút Bắt đầu 360.
- Chào mừng, Trang chủ, Chủ đề: điều kiện giữ nguyên như vòng 2.

Build: `xcodebuild build-for-testing -project apps/ios/ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath …/scratchpad/sk112a2-dd` → `** TEST BUILD SUCCEEDED **`. Chưa chạy test (theo phân công).

Lệnh cho tester (chỉ iPad, iPhone đã đạt vòng 2 và không đổi):
```
xcodebuild test-without-building -project apps/ios/ScienceKids.xcodeproj -scheme ScienceKids \
  -derivedDataPath /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk112a2-dd \
  -destination 'id=9AE0EA6E-068C-40C2-A486-B2E8B0C95E5F' \
  -only-testing:ScienceKidsUITests/SK112HomeIPadUITests
```
Mong đợi 4/4 xanh; log in dòng `SK-112 A profile portrait: … avatars […] …` để đối chiếu nếu đỏ. Ảnh `sk112a-<màn>-<chiều>` trong `.xcresult`.


## Tester mục A vòng 3 (02/12) — ĐẠT

Một lượt, **một máy** (iPad Air 11-inch M3 `9AE0EA6E`), `test-without-building` trên bản `sk112a2-dd` (`find apps/ios -newer <xctestrun>` trống → đúng bản ios-dev build 16:47; chỉ `SK112HomeIPadUITests.swift` đổi từ vòng 2, code app và `LayoutMetricsTests.swift` giữ nguyên 12:53–13:00). Tắt tiếng bằng cờ SK-113 (`SKApp.make()`); không chạy content-cli; `shutdown all` sau khi xong, không còn máy booted. Swap trước lượt: free 803M.

```
Test Suite 'SK112HomeIPadUITests' passed at 2026-12-02 17:03:14.261.
	 Executed 4 tests, with 0 failures (0 unexpected) in 76.084 (76.088) seconds
** TEST EXECUTE SUCCEEDED **
```

| Test | Kết quả |
| --- | --- |
| `testWelcomeBothWays` | ✔ 7,9s |
| `testProfileBothWays` | ✔ 12,6s |
| `testHomeBothWays` | ✔ 36,6s |
| `testTopicBothWays` | ✔ 18,9s |

Log `…/scratchpad/sk112a3-ipad.log`, kết quả `…/scratchpad/sk112a3-ipad.xcresult`, 8 ảnh xuất ra `…/scratchpad/sk112a3-shots/` (`sk112a-<màn>-<chiều>`).

### Số đo (dòng in của test)
| Màn | Dọc 820 × 1180 | Ngang 1180 × 820 |
| --- | --- | --- |
| Chào mừng | next (428, 1062, 360, 65) → maxX 788 = 820 − 32; mode w 555, midX 407,5 | next maxX 1148 = 1180 − 32; mode minX 640 > 32 + 560 + 40 |
| Hồ sơ | avatars 90…725 (cột 640 giữa: 90…730, avatar cuối hụt 5 = `gridTrailingInset`); name w 654 (giấy thật 640, khung a11y nới 7 mỗi phía), midX 410; start (370, 1062, 360, 65) → maxX 730 = mép cột | avatars 488…1103 (form 620 ≤ 621, bên phải cột lời 400); name w 634, midX 798; start maxX 1148 |
| Trang chủ | tab.journey minY 1089 > 944, dải tab 110…710 (600 giữa); chào minY 66 < 236; play maxX 768 = 820 − 32 − 20 | tab.journey (24, 220, 256, 58) maxX 280 ≤ 301 (thanh bên 300); chào maxX 198,5; trạm bản đồ minX 366 > 300; play maxX 1128 |
| Chủ đề | thẻ hàng đầu (32, 475, 236), (292…), (552…) → 3 × 236 + 2 × 24 = 756; tiến độ maxY 156 < 475 | thẻ (442, 140, 220), (682…), (922…) → 3 × 220 + 2 × 20 = 700 canh giữa vùng 712; tiến độ maxX 226,5 ≤ 453 (trong cột lời) |

**A-1 đóng.** Cột Hồ sơ dọc đo bằng 6 avatar (khung nút thật) ra đúng 90…730; ô tên vẫn báo 654 đúng như đo pixel vòng 2 (khung a11y của `TextField`), app không sai. Tách 4 test nên không còn chuyện một lỗi ở Hồ sơ che Trang chủ và Chủ đề — lần này cả bốn màn đều đo được, cả hai chiều.

### Rà diff test (không nới quá tay)
`SK112HomeIPadUITests.swift` vòng 3 vẫn bắt được tràn thật: mép trái cột Hồ sơ dọc kiểm **cứng** `= (window − 640)/2 ±1` và mép phải `= window − trái` qua avatar cuối (±1/−6), nên nếu form thật rộng 654 (83…737) thì `:84` đỏ ngay; ngang kiểm `avatar cuối − avatar đầu + 5 ≤ 621`. Chỉ ô tên được nới `≤ 640 + 16` / `≤ 620 + 16` — đúng bằng 14 pt nới đã đo pixel vòng 2 cộng 2, một ô tràn thật (ví dụ 700) vẫn đỏ. Bỏ `ipad.zone.content` là đúng (vùng `.contain` = hợp khung con nên thừa hưởng 7 pt nới). Chủ đề: hàng đầu lấy theo `|midY − top.midY| < top.height/2` để không vấp thẻ "bài kế" nhô −6 pt, vẫn kiểm bề rộng **mọi** thẻ của hàng đầu và `firstRow.count == 3`. Không có `XCTSkip` ẩn, không nới `accuracy` ở chỗ bố cục chính.

### So ảnh với artboard mục A (`design/play-ui/ipad-gen/gen_a.py`)
- Trang chủ ngang: thanh bên 300 có chào + chuỗi/sao + 4 tab + "Cài đặt", cột nội dung có Học tiếp rồi **hai chặng cạnh nhau** (Chặng 1 | Chặng 3) — đúng quyết định 9, hết khung giấy 600.
- Trang chủ dọc: thanh đầu (avatar, chào, chuỗi, sao, bánh răng) → Học tiếp → hàng thế giới → bản đồ → dải tab 600 canh giữa đáy. Đúng artboard.
- Chủ đề: dọc bìa 300 × 210 cạnh tiến độ, câu hỏi + chip từ vựng, 3 cột 236; ngang cột lời (bìa, tiến độ, bóng nói, chip từ vựng) + 3 cột 220. Khác artboard một chỗ có lý do: tên chủ đề nằm ở header (app đã có header tên bài) thay vì trong cột lời.
- Hồ sơ: dọc một cột 640, nút ở góc dưới phải cột; ngang cột lời 400 (linh vật 150, dòng riêng tư) + form 620, nút ở lề phải màn. Đúng quyết định 10.
- Chào mừng: ngang cảnh 560 bên trái + 3 thẻ chế độ bên phải; dọc cảnh trên + cột 560 giữa. Không chữ bị cắt ở màn nào trong 8 ảnh.

### Góp ý (không chặn, → ios-dev / designer)
1. Chào mừng dọc: cột chế độ là 560 canh giữa (130…685) nhưng nút "Tiếp" bám lề phải màn (maxX 788), nên mép phải nút nhô ra khỏi cột ~100 pt, không thẳng với thứ gì. Ở Hồ sơ dọc nút lại thẳng mép cột 640. Nên thống nhất: hoặc nút thẳng mép cột chế độ, hoặc cột chế độ rộng bằng vùng nội dung.
2. Trang chủ dọc: dải tab đáy nổi che một phần thẻ chủ đề cuối trong vùng nhìn thấy ("Thời tiết và thiên tai · Mức 2 · 0/5 bài" bị cắt ngang). Cần kiểm thêm đệm đáy của danh sách bằng chiều cao dải tab để bé cuộn tới trạm cuối vẫn đọc được (test không bắt, chỉ thấy trên ảnh `sk112a-home-portrait`).
3. `SK112HomeIPadUITests.swift:110, 119`: hai điều kiện vị trí nút "Học tiếp" bọc trong `if start.exists`, nên nếu `home.start_lesson` biến mất thì test im lặng xanh. Nên `XCTAssertTrue(start.exists)` rồi mới đo (hồ sơ mới luôn có bài kế).
4. Còn nợ của mục A chưa kiểm được ở vòng này (ghi để PM biết): Split View 1/3, VoiceOver thứ tự đọc hai cột, Giảm chuyển động trên 4 màn A — chưa kiểm.
