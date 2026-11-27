# SK-073 · Kệ Chơi: nút "Chọn" trong màn xem to, kéo dễ hơn, không mở nhầm xem to khi đang kéo

Trạng thái: review (PM nghiệm thu 27/11: 20/23 tiêu chí đạt trên simulator; 3 tiêu chí chờ Duy thử iPhone thật; chờ cài bản Release và Duy commit) · Ngày: 2026-11-27 · Phụ trách: ios-dev (màn Chơi, xem to, cử chỉ); content-editor (lời gợi ý mascot); phiên chính (sinh clip giọng chữ giao diện, chạy thử, cài máy Duy); designer (sửa canvas sau khi Duy thử) · Tester: tester
Nguồn: Duy 27/11, thử khay Chơi trên iPhone thật; [SK-059](SK-059-play-shelf-zoom-drag.md) (xem to, giữ rồi kéo, gợi ý lần đầu; câu hỏi mở 5); [SK-072](SK-072-play-tray-refuse-wrong-fade-zoom.md) (món `limit` bị từ chối, xem to chỉ mờ dần); [SK-071](SK-071-explorer-play-sort-into-groups.md) (Chơi Explorer sau này); code `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayStep.swift`, `PlayZoom.swift`, `PlayShelf.swift`.

Góp ý của Duy, nguyên văn: "có 1 số feedback với phần chọn khay, bấm giữ đang khá khó xài, khi kéo thì vô tình chạm item khác thì lại mở modal detail lên luôn. modal detail thì nên có 1 CTA để bấm chọn cũng được mà không cần kéo."

## Mục tiêu

Bé Explorer và Discoverer chọn được món trên kệ Chơi mà không cần kéo: chạm xem to rồi bấm "Chọn". Ai muốn kéo thì kéo dễ hơn. Màn xem to không bao giờ tự bật lên trong lúc bé đang kéo.

## Hiện trạng (PM đọc code 27/11)

- **Chạm ô kệ mở xem to.** Ô kệ là một `Button`; `openZoom` mở `PlayZoomSheet`.
- **Kéo phải nhấn giữ trước.** `liftGesture` gắn bằng `.simultaneousGesture`: phải giữ 0,3 s, ngón lệch không quá 10 pt (`PlayDragMetrics.holdDuration`, `holdSlop`), rồi mới kéo được. Màn nằm trong `PaperFrame(scrolls: true)`, nên luật giữ là để không cướp thao tác cuộn.
- **Lỗi 1: chạm ô khác lúc đang kéo.** Khi một hình đang được kéo, nút của các ô khác vẫn nhận chạm. Ngón thứ hai hay lòng bàn tay chạm vào ô khác là mở xem to. `skipTap` chỉ chặn ô đang kéo. Đây là lỗi Duy gặp.
- **Lỗi 2 (PM suy ra từ code, chưa tái hiện): kéo hụt thành chạm.** Bé đè xuống rồi kéo trước khi đủ 0,3 s, hoặc lệch quá 10 pt, nhất là kéo ngang. Khi đó `LongPressGesture` thất bại. Kéo ngang không làm cuộn, nên lúc nhấc ngón trong ô, `Button` vẫn coi là chạm và mở xem to. Bé thấy "kéo thì nó mở modal".
- **Màn xem to chưa có nút chọn.** `PlayZoomSheet` có ảnh, tên, loa và nút đóng, và đã biết `picked`.
- **VoiceOver đã có đường chọn.** Action "Pick it" / "Chọn" (`lesson.play.a11y.pick`) gọi `session.addToTray` và xử lý `.added`, `.refused` (`showRefused`), `.full`.

## Spec

**A. Không mở nhầm xem to (cả hai nhóm tuổi)**
1. **Khoá chạm quanh lúc kéo.** Từ lúc một hình được nhấc lên tới **0,3 s sau khi hình đó yên chỗ**, mọi chạm vào nút khác của màn Chơi đều bị bỏ qua. "Yên chỗ" là lúc đã vào ô khay, đã trượt hay nảy về kệ xong; Reduce Motion thì tính từ lúc thả. Các nút bị khoá gồm:
   - ô kệ khác;
   - món trên khay;
   - chip nhóm (Discoverer);
   - loa bong bóng;
   - mũi tên sang Quiz.

   Trong khoảng đó không mở xem to, không bỏ món khỏi khay, không phát tiếng. Nút Về và các nút ở header (thuộc `LessonPlayerView`): ios-dev kiểm. Nếu một chạm nhầm làm rời bài mà không hỏi lại thì khoá luôn các nút đó; ghi kết quả vào ticket.
2. **Chỉ chạm "sạch" mới mở xem to.** Chạm sạch là: ngón nhấc lên khi chưa có hình nào được nhấc, và ngón lệch dưới 12 pt so với điểm đặt. Đè rồi kéo lệch từ 12 pt trở lên, theo bất kỳ hướng nào, thì không mở xem to; luật kéo ở mục B quyết định chuyện gì xảy ra.
3. Ngón thứ hai không nhấc được hình thứ hai khi đã có một hình đang kéo. Code đã chặn (`drag == nil`); giữ nguyên.

**B. Kéo dễ hơn**
1. **Trang vừa một màn** (kệ và khay không cần cuộn; đa số bài trên iPhone 16 từ lượt 2 SK-059):
   - tắt cuộn của trang (`scrollDisabled`), để trang không nảy và không cướp ngón;
   - kéo **ngay**: ngón lệch từ 12 pt trở lên là hình được nhấc và theo ngón, không cần giữ trước;
   - giữ yên 0,2 s cũng nhấc hình lên (có rung `.light` như hiện nay). Bé nào quen giữ rồi mới kéo vẫn làm được.
2. **Trang phải cuộn** (kệ dài, iPad dọc, cỡ chữ lớn):
   - giữ **0,2 s** (cũ 0,3 s), ngón được lệch tới **20 pt** (cũ 10 pt), rồi kéo;
   - vuốt dọc mà chưa nhấc hình thì vẫn cuộn trang.
3. Một màn chỉ chọn một chế độ, theo đo đạc sau khi bố cục xong, và không đổi giữa lượt (như `lockedShelf`).
4. **Số mới trong `PlayDragMetrics`:**
   - `holdDuration` 0,2;
   - `holdSlop` 20;
   - ngưỡng kéo và ngưỡng chạm sạch 12 pt (một hằng số dùng chung);
   - khoá chạm 0,3 s.

   Đổi số nào thì ghi vào ticket.
5. Các luật khác của kéo giữ nguyên (SK-059, SK-072):
   - món đã chọn không nhấc được từ kệ;
   - kéo món trên khay ra ngoài thì bỏ món đó ra;
   - món `limit` bị từ chối thì nảy về;
   - khay đầy thì món trượt về;
   - khi đang kéo thì trang khoá cuộn.

**C. Nút "Chọn" trong màn xem to**
1. **Khi nào có nút.** Món **chưa chọn** thì có một nút lớn "Chọn" ở trong tờ giấy, ngay dưới hàng tên và loa. Nút hiện với **mọi** món chưa chọn, kể cả món `limit`, để kệ vẫn trung tính (SK-031): nút không được lộ món nào đúng, món nào sai. Món **đã chọn** thì không có nút; tờ vẫn có triện như hiện nay (Quyết định 4).
2. **Hình thức** (tạm theo token sẵn có; designer vẽ lại canvas sau khi Duy thử):
   - dùng `TwoLayerButton` vai `primary`: đỏ son hai lớp, không viền;
   - rộng hết bề ngang trong tờ; cao ít nhất vùng chạm của nhóm tuổi (72 Explorer, 56 Discoverer);
   - có biểu tượng dấu tích `PaperIcon.check` cạnh chữ.

   Tăng `PlayZoomMetrics.textAndGaps` cho chỗ của nút. Ảnh co lại để tờ vẫn nằm gọn trong vùng an toàn, không cuộn.
3. **Chữ trên nút.** Khoá mới `lesson.play.zoom.pick`: EN "Pick it", VI "Chọn", cùng chữ với action VoiceOver `lesson.play.a11y.pick`. Chữ in theo chế độ ngôn ngữ của hồ sơ, đọc từ `.lproj` như lời gợi ý (`PlayHintText.text`):
   - chế độ English: "Pick it";
   - chế độ Tiếng Việt: "Chọn";
   - "Cả hai", Explorer: "Pick it · Chọn" trên một dòng;
   - "Cả hai", Discoverer: "Pick it" (luật A2).

   Nút không có giọng đọc riêng.
4. **Bấm nút** đi đúng đường engine của kéo thả và của action VoiceOver: gọi `session.addOutcome` / `addToTray`. Không có đường chọn thứ ba. Nút chỉ nhận một lần bấm; bấm đúp nhanh vẫn chỉ thêm một món.

   | Kết quả engine | Màn làm gì |
   | --- | --- |
   | `added` | Tờ xem to mờ dần tắt (`zoomClose`). Hình bay từ ô kệ của nó vào ô khay kế tiếp, cùng đường `landing` 220 ms của kéo thả, rồi ô kệ có triện. Phát `explorerTrayTapUtterance` (tên món rồi lời nhắn mới), `hint.didPick()`, đọc lời nhắn bằng announcement. Reduce Motion: món vào khay ngay, không bay. |
   | `refused` (món `limit`, SK-072) | Tờ mờ dần tắt. Khay không đổi, không có dấu chọn. Ô kệ hiện `wrong` 0,9 s (`showRefused`), giọng đọc `has_limited`, kể cả khi lời nhắn của khay vẫn là `balanced`. Không có đoạn nảy về, vì món chưa rời kệ. |
   | `full` | Tờ mờ dần tắt. Khay không đổi. Đọc tên món rồi lời nhắn `full`; Discoverer có các món trên khay nhún như hiện nay. Explorer chỉ đầy khi đã đạt, nên lời nhắn vẫn là `balanced` (luật SK-072). |
   | `unchanged` | Chỉ đóng tờ. |

   Tờ phải tắt trước, rồi phản hồi mới hiện trên khay và kệ. Nếu không, bé không thấy kết quả.
5. **VoiceOver.**
   - Thứ tự tiêu điểm trong tờ: ảnh → loa → Chọn → Đóng.
   - Nhãn nút theo ngôn ngữ máy, như các nhãn VoiceOver khác: dùng lại `lesson.play.a11y.pick`.
   - Sau khi bấm: đọc lời nhắn mới, hoặc `has_limited` nếu món bị từ chối; tiêu điểm về ô kệ của món như khi đóng tờ.
6. **Nhắc nút lần đầu.** Mỗi lượt chơi bài, lần đầu bé mở xem to khi chưa chọn món nào, nút "Chọn" nhún một lần (`nudgeScale`, `nudgeStep` như nhún `full`). Reduce Motion: không nhún.

**D. Lời gợi ý của mascot (content-editor viết, ios-dev và phiên chính đưa vào app)**
1. Viết lại bốn câu `lesson.play.hint.first.explorer`, `.first.discoverer`, `.again.explorer`, `.again.discoverer` (EN + VI).
   - Câu chỉ cách dễ nhất trước: chạm hình để xem to, rồi bấm nút có dấu tích để chọn. Kéo chỉ nhắc nếu còn chỗ trong giới hạn chữ.
   - Explorer tối đa 8 từ EN mỗi câu, Discoverer tối đa 10.
   - Không gọi tên vật chứa (luật `messages` trong `content/TEMPLATE.md`). Gọi nút đúng theo cái bé nhìn thấy: dấu tích, chữ "Chọn" / "Pick it".
   - Ghi bảng câu cũ → mới vào ticket. Sửa `content/ui-voice/strings.json`.
2. **Bàn tay gợi ý giữ nguyên hai bước:** 1 chạm, 2 kéo vào khay. Không vẽ bàn tay bấm nút trong tờ (Quyết định 6). Nếu câu mới không còn nói tới kéo, ios-dev bỏ bước 2 và triện số, để bàn tay chỉ chạm hình. Chữ và hình không được nói hai điều khác nhau.
3. **Hồ sơ đã thấy gợi ý cũ cũng thấy câu mới một lần.** Đổi tên hoặc phiên bản cờ "đã thấy" (`play_hint_seen.json` → bản mới). Cờ vẫn chỉ nằm trên máy, không gửi server.
4. Phiên chính chạy `npm --prefix tools/content-cli run ui-voice -- build` để sinh 8 clip mới. ios-dev chép bốn câu vào `Localizable.xcstrings` cùng khoá, và thêm khoá `lesson.play.zoom.pick`.

## Phạm vi

**ios-dev** (`apps/ios/`)
- `PlayStep.swift`:
  - khoá chạm (A1);
  - chạm sạch (A2);
  - hai chế độ kéo (B);
  - truyền vào `PlayZoomSheet` hành động chọn và các nhánh kết quả (C4);
  - nhún nút lần đầu (C6).
- `PlayZoom.swift`: nút "Chọn" (C1–C3, C5), sửa `textAndGaps`.
- `PlayShelf.swift`: phiên bản cờ gợi ý (D3); bỏ bước 2 của bàn tay nếu câu mới không nói kéo (D2).
- `Localizable.xcstrings`: `lesson.play.zoom.pick`, bốn câu gợi ý mới.
- **Test:**
  - Tách luật khoá chạm và chạm sạch thành một kiểu thuần (ví dụ `PlayTouchGate`, nhận thời gian từ ngoài vào) có unit test, vì XCUITest không chạm được hai ngón vào hai ô khác nhau.
  - Unit test cho các số của `PlayDragMetrics` và cho việc chọn chế độ kéo.
  - UI test theo mục Tiêu chí.
  - Sửa `testShelfTapZoomsAndDragPicks` và helper `PlayDrag` nếu cần.
  - Chỉ chạy trên iPhone 16, một lần.

**content-editor**
- Bốn câu gợi ý EN/VI (D1).
- Xác nhận nhãn nút "Pick it" / "Chọn"; muốn đổi thì ghi lý do.
- Sửa `content/ui-voice/strings.json`. Không đụng bài học.

**phiên chính**
- Chạy `ui-voice build` sau content-editor.
- Build và chạy thử trên iPhone 16 một lần theo tiêu chí.
- Cài bản Release lên iPhone của Duy.

**tester**
- Review diff.
- Kiểm theo tiêu chí, gồm đọc unit test của khoá chạm.
- Nghe 8 clip gợi ý mới (EN rõ; VI không méo chữ "dấu tích", "chọn").

**designer** (sau khi Duy thử, không chặn)
- Thêm nút "Chọn" vào khung xem to `x59-zoom`, `d59-zoom`, `x59-ipad` trên canvas.
- Sửa `x59-hint` theo câu gợi ý mới.
- Publish khi Duy chốt.

**pm**
- Nghiệm thu sau tester.
- Cập nhật SK-059, SK-071, `docs/backlog/README.md`, `docs/tasks.md`.

## Ngoài phạm vi

- Engine `buildTray`, test vector `build-tray`, schema, nội dung bài học, TTS bài học.
- Nút "Bỏ chọn" trong màn xem to (Quyết định 4; câu hỏi cho Duy).
- `sort_into_groups` (SK-071).
- Quiz, Học, Khởi động.
- Android.

## Tiêu chí nghiệm thu

Chạy trên một simulator iPhone 16, một lần. Gói hiện tại. Bài mẫu:
- `nui-song-va-bien/03`: Explorer, 6 món, trang vừa một màn;
- `noi-song-tren-trai-dat/01`: Explorer, Bắc Cực, có chim cánh cụt là món `limit`;
- `khung-long/02-khung-long-la-gi`: Discoverer.

Tiêu chí ghi "UI test" phải có UI test tự chạy. Tiêu chí ghi "Duy" kiểm trên iPhone thật.

**Không mở nhầm xem to**
- [x] Unit test `PlayTouchGate` (hoặc tên ios-dev đặt):
  - lúc đang kéo, chạm ô khác, món trên khay, chip, loa, mũi tên đều bị bỏ qua;
  - 0,29 s sau khi hình yên chỗ vẫn bỏ qua; 0,31 s thì nhận;
  - Reduce Motion: tính từ lúc thả.
- [x] UI test, `nui-song-va-bien/03`, Reduce Motion tắt: đè một ô rồi kéo ngang 40 pt, thả vẫn trong kệ. Màn xem to **không** mở (`lesson.play.zoom` không tồn tại). Hình về chỗ cũ, khay vẫn 0/3.
- [x] UI test: chạm nhanh một ô (không kéo) thì xem to mở và đọc tên. Đóng thì khay không đổi.
- [ ] Duy, iPhone thật: một ngón kéo một hình, ngón khác hoặc lòng bàn tay chạm ô khác. Không mở xem to, không có món nào ra khỏi khay.

**Kéo dễ hơn**
- [x] `PlayDragMetrics`: `holdDuration` = 0,2; `holdSlop` = 20; ngưỡng kéo và chạm sạch = 12; khoá = 0,3. Có unit test.
- [x] UI test, `nui-song-va-bien/03` (trang vừa một màn): đè 0,05 s rồi kéo thẳng vào `lesson.play.tray` thì món vào khay. Trước đây phải giữ 0,3 s.
- [x] UI test: giữ yên 0,25 s rồi kéo vào khay thì món vào khay. Giữ yên 0,25 s rồi nhấc ngón không kéo thì hình về chỗ, không mở xem to.
- [x] Trang phải cuộn: ios-dev ghi tên một bài có trang phải cuộn trên iPhone 16 (hoặc dùng cỡ chữ lớn nhất).
  - Vuốt dọc trên kệ thì trang cuộn, không nhấc hình.
  - Giữ 0,2 s rồi kéo thì nhấc hình.
  - Nếu không dựng được trang phải cuộn trên iPhone 16, ghi "kiểm bằng unit test chọn chế độ" và chuyển sang danh sách iPad của Duy.
- [x] Không hỏng SK-072: kéo chim cánh cụt (`noi-song-tren-trai-dat/01`) vào khay thì bị từ chối, nghe `has_limited`, khay 0/3. Kéo món trên khay ra ngoài thì bỏ món đó ra.

**Nút "Chọn"**
- [x] UI test, `nui-song-va-bien/03`:
  - chạm "Ruộng lúa" thì màn xem to có nút `lesson.play.zoom.pick`, cao ≥ 72 pt, nằm gọn trong tờ, cả tờ trong vùng an toàn;
  - bấm nút thì màn xem to tắt, khay 1/3, ô kệ có triện;
  - mở lại "Ruộng lúa" thì có triện, **không** có nút Chọn.
- [x] UI test, chế độ "Cả hai" Explorer: nút in "Pick it · Chọn". Chế độ Tiếng Việt: "Chọn". Discoverer "Cả hai": "Pick it".
- [x] UI test, `noi-song-tren-trai-dat/01`: mở chim cánh cụt thì có nút Chọn, giống mọi món khác. Bấm thì màn xem to tắt, khay 0/3, ô kệ không có triện, bong bóng `has_limited`.
- [x] UI test, Explorer: chọn đủ ba món đúng bằng nút, không kéo lần nào. Khay đạt, nghe `balanced`, mũi tên sang Quiz hiện.
- [x] UI test, Discoverer `khung-long/02`: lấp đầy khay, rồi mở thêm một món và bấm Chọn. Màn xem to tắt, khay không đổi, lời nhắn `full`.
- [x] UI test: bấm đúp nhanh nút Chọn thì khay chỉ thêm một món.
- [x] UI test với `-SKReduceMotion YES`: bấm Chọn thì món vào khay ngay. Không có hình bay; nút không nhún.
- [ ] Duy, iPhone thật, Reduce Motion tắt: hình bay từ ô kệ vào ô khay sau khi tờ tắt. Lần đầu mở xem to trong bài, nút Chọn nhún một lần.
- [ ] Duy, iPhone thật, VoiceOver:
  - trong tờ, vuốt qua: ảnh → Nghe tên → Chọn → Đóng;
  - chạm đúp Chọn thì nghe lời nhắn mới, tiêu điểm về ô kệ;
  - làm lại với món sai thì nghe `has_limited`.

**Lời gợi ý**
- [x] Bốn câu mới có trong ticket, đúng giới hạn chữ, đã nằm trong `content/ui-voice/strings.json` và `Localizable.xcstrings`. `ui-voice build` sinh 8 clip, `manifest.json` có 4 khoá × 2 thứ tiếng.
- [x] Hồ sơ đã thấy gợi ý cũ, vào màn Chơi: thấy và nghe câu mới **một lần**. Bài sau không hiện lại. Bàn tay khớp câu (D2).
- [x] Cờ "đã thấy" không nằm trong dữ liệu gửi Supabase.

**Chung**
- [x] Unit test SKKit và ScienceKidsTests xanh. Các UI test màn Chơi đang có (`testShelfTapZoomsAndDragPicks`, `testSK072ExplorerTrayRefusesWrongItems`, `testSevenTrayMessages`) vẫn xanh. Chạy trên iPhone 16, một lần. `VectorHarness` `build-tray` vẫn 55/55 (không đổi engine).
- [x] Màu, chữ, bóng, motion lấy từ token. Nút không viền.

## Phụ thuộc

- SK-059, SK-072 đã có trong app (commit `1861f74`). Ticket này sửa lên trên.
- Làm song song được:
  - ios-dev bắt đầu ngay A, B, C;
  - content-editor viết D1 cùng lúc;
  - ios-dev chép câu vào `xcstrings`, phiên chính chạy `ui-voice build` sau khi content-editor xong.
- Không sửa file bài học, nên không đụng SK-070 lô 4.
- SK-071 bước 1 dùng lại phần kéo và xem to: luật khoá chạm, ngưỡng kéo và nút trong màn xem to ở đây là đầu vào cho spec của designer bên đó.

## Quyết định đã ghi

Quyết định đánh số riêng trong ticket này, như SK-070 và SK-072. Khi trích ở chỗ khác, ghi "SK-073 quyết định n".

**27/11, PM chốt theo chế độ auto** (Duy: "không cần hỏi thêm"; phiên chính giao 27/11):
1. **Khoá chạm từ lúc nhấc tới 0,3 s sau khi hình yên chỗ, cho mọi nút của màn Chơi** (A1). Chỉ chặn ô đang kéo như `skipTap` hiện nay thì không đủ, vì lỗi Duy gặp đến từ chạm vào ô khác.
2. **Chạm sạch: lệch dưới 12 pt mới mở xem to** (A2). Lý do: kéo ngang hụt hiện cũng thành chạm (Lỗi 2). Ngưỡng 12 pt rộng hơn độ rung tay của bé khi chạm, và nhỏ hơn quãng ngón đi khi bé thật sự kéo.
3. **Kéo ngay khi trang vừa một màn; trang phải cuộn thì giữ 0,2 s, lệch 20 pt** (B). Lý do:
   - nhấn giữ chỉ cần khi có cuộn, mà từ lượt 2 SK-059 phần lớn kệ đã vừa một màn (Duy chốt "không cuộn");
   - khay nằm **trên** kệ, nên kéo vào khay là kéo lên. "Chỉ kéo ngay theo hướng ngang hoặc lên" vì thế vẫn đụng cuộn dọc, nên không chọn cách đó.
   - Giữ yên 0,2 s vẫn nhấc được, để bé quen cách cũ không bị hỏng thói quen.
4. **Món đã chọn: màn xem to không có nút; không thêm nút "Bỏ chọn"** (C1). Lý do:
   - nút cùng chỗ mà đổi nghĩa thì bé 5–7 chưa đọc được dễ bấm theo thói quen và lỡ bỏ món vừa chọn;
   - SK-071 và SK-072 theo hướng "bé không bao giờ phải bỏ ra";
   - Discoverer vẫn bỏ được bằng cách chạm món trên khay, VoiceOver có action "Bỏ chọn".
5. **Nút hiện với cả món `limit`; bấm thì tờ tắt rồi mới báo sai như SK-072** (C1, C4). Ẩn hay làm mờ nút ở món `limit` sẽ lộ đáp án, trái kệ trung tính (SK-031).
6. **Bàn tay gợi ý giữ hai bước chạm, kéo; không vẽ bàn tay bấm nút trong tờ** (D2). Muốn vẽ bàn tay bấm nút thì gợi ý phải tự mở màn xem to, mà gợi ý đang chạy lúc bé chưa làm gì. Thay vào đó: câu gợi ý nói tới nút (D1), và nút nhún một lần ở lần mở xem to đầu tiên (C6).
7. **Chữ trên nút theo chế độ ngôn ngữ của hồ sơ** (đọc từ `.lproj`, như lời gợi ý SK-059). **Nhãn VoiceOver theo ngôn ngữ máy**, như mọi nhãn VoiceOver. Chữ "Pick it" / "Chọn" lấy đúng chữ đã có của action VoiceOver, nên không cần vòng chữ mới; content-editor chỉ xác nhận.
8. **Mọi hồ sơ thấy lời gợi ý mới một lần** (D3): cách chọn đã đổi, nên bé đã thấy gợi ý cũ cũng cần biết có nút.
9. **Thay một phần SK-059:**
   - câu hỏi mở 5 ("màn phóng to có nút Bỏ vào giỏ không", PM 19/11 đề xuất chưa thêm) nay là **có**, theo Duy 27/11;
   - số "giữ 0,3 s, lệch 10 pt" của SK-059 mục 2 và spec designer thay bằng B.

## Câu hỏi còn mở

- (Duy, không chặn) Sau khi thử: có cần nút "Bỏ chọn" trong màn xem to cho Discoverer không? PM đề xuất không (Quyết định 4).
- (Duy, không chặn) Nếu bé chỉ dùng nút Chọn, kéo thả có nên bỏ hẳn cho đơn giản không? PM đề xuất giữ cả hai tới khi thử với trẻ thật.
- ~~(ios-dev, không chờ Duy) Nút Về ở header có cần khoá chạm không (A1).~~ Đã trả lời 27/11 (ios-dev quyết định 2): nút Về chỉ lùi về Học trong cùng bài, không mất dữ liệu; vẫn khoá cả header trong lúc kéo và 0,3 s sau. PM nhận.
- (designer, sau khi Duy thử) Canvas xem to có nút Chọn và `x59-hint` mới. Publish khi Duy chốt.

## Content-editor (27/11, nháp AI, chờ duyệt)

Đã sửa `content/ui-voice/strings.json` (trường `ticket` của bốn khoá thành "SK-059, SK-073"). Chưa chạy `ui-voice build`, chưa chép vào `Localizable.xcstrings`.

**Bốn câu gợi ý (D1)**

| Khoá | Câu cũ (SK-059) | Câu mới |
| --- | --- | --- |
| `lesson.play.hint.first.explorer` | Tap a picture to see it bigger. Hold and drag it into a circle. · Em chạm vào hình để xem to. Em giữ hình rồi kéo vào ô tròn. | **Tap a picture to see it bigger. Then tap the tick to pick it. Or drag a picture into a circle.** · **Em chạm vào hình để xem to. Rồi em bấm dấu tích để chọn. Hoặc em kéo hình vào ô tròn.** |
| `lesson.play.hint.first.discoverer` | Tap a picture to see it up close. To pick it, hold and drag it to a circle. · Em chạm vào hình để xem to hơn. Muốn chọn, em giữ hình rồi kéo vào ô tròn. | **Tap a picture to see it up close. Then tap the tick button to pick it. You can also drag a picture to a circle.** · **Em chạm vào hình để xem to hơn. Rồi em bấm nút có dấu tích để chọn. Em cũng có thể kéo hình vào ô tròn.** |
| `lesson.play.hint.again.explorer` | Let's pick now! Hold one and drag it into a circle. · Chọn thôi nào! Em giữ một hình rồi kéo vào ô tròn nhé. | **Let's pick now! Tap a picture, then tap the tick. Or drag one into a circle.** · **Chọn thôi nào! Em chạm một hình, rồi bấm dấu tích. Hoặc em kéo hình vào ô tròn nhé.** |
| `lesson.play.hint.again.discoverer` | Ready to choose? Hold a picture and drag it to a circle. · Em chọn được chưa? Em giữ một hình rồi kéo vào ô tròn nhé. | **Ready to pick? Tap a picture, then tap the tick button. Or drag a picture to a circle.** · **Em chọn được chưa? Em chạm một hình, rồi bấm nút có dấu tích. Hoặc em kéo hình vào ô tròn nhé.** |

Đếm chữ EN mỗi câu: Explorer first 7 · 7 · 7, again 3 · 7 · 6 (giới hạn 8); Discoverer first 8 · 8 · 9, again 3 · 8 · 7 (giới hạn 10).

**Lý do**
- **Cách dễ nhất đi trước** (D1): chạm hình, rồi bấm dấu tích. Kéo xếp sau, mở đầu bằng "Or" · "Hoặc" · "You can also" · "Em cũng có thể", để bé hiểu đó là cách thứ hai, không phải bước bắt buộc.
- **Bỏ "hold" · "giữ".** Trang vừa một màn giờ kéo ngay (B1); trang phải cuộn chỉ giữ 0,2 s. Nói "giữ" sẽ dạy bé một bước không cần.
- **Gọi nút bằng dấu tích**, vì đó là thứ bé thấy ở mọi chế độ chữ: chữ trên nút đổi theo chế độ ("Pick it", "Chọn", "Pick it · Chọn"), còn dấu tích thì không. Bé 5 tuổi chưa đọc được chữ nhưng nhận ra dấu tích. Bản EN thêm "to pick it" để khớp chữ "Pick it" trên nút. Explorer nói "the tick", Discoverer nói "the tick button" · "nút có dấu tích" cho rõ hơn.
- **"Tick" là tiếng Anh kiểu Anh**, khớp chính tả "colour" của nội dung bài. Từ Mỹ là "check mark"; không dùng để khỏi lẫn.
- **Câu nào cũng còn nhắc kéo.** Bàn tay gợi ý hiện cả ở `first` lẫn `again` (`hint.showing != nil`) và vẫn làm hai bước chạm, kéo. Câu nhắc kéo thì chữ và hình khớp, ios-dev **giữ nguyên** bước 2 và triện số (D2), không phải tách bàn tay theo nhóm tuổi hay theo loại gợi ý.
- **`again` nói "chạm một hình" rồi mới tới dấu tích.** Câu phát sau khi tờ xem to vừa đóng, nên bé phải mở lại một hình mới thấy nút. Discoverer đổi "Ready to choose?" thành "Ready to pick?" để cùng chữ với nút.
- **Giữ chữ khung chung (SK-031):** không gọi tên vật chứa (không "tray", "khay", "mâm", "giỏ"), không "món". "Circle" · "ô tròn" là ô trống bé thấy trên khay, giữ như SK-059.
- **Tiếng Việt cho TTS:** câu ngắn, không ký hiệu, không viết tắt. "Bấm" dùng cho nút, "chạm" dùng cho hình, như cách người lớn nói với trẻ.

**Nhãn nút (C3): xác nhận "Pick it" / "Chọn", không đổi.** Cùng chữ với action VoiceOver `lesson.play.a11y.pick` và chữ "pick" trong các câu gợi ý mới. "Chọn" đủ rõ khi đứng một mình trên nút có dấu tích. Không thêm "nhé" hay "món này", vì nút cần ngắn và chế độ "Cả hai" Explorer phải vừa "Pick it · Chọn" trên một dòng.

**Còn chưa chắc**
- **Bong bóng gợi ý dài hơn:** ba câu thay vì hai. Explorer "Cả hai" in cả EN và VI. Theo `PlayStep.swift`, `hintRowHeight` được tính vào phép đo "trang vừa một màn", nên bong bóng cao hơn có thể đẩy một bài từ chế độ kéo ngay sang chế độ phải cuộn (B3). ios-dev kiểm trên `nui-song-va-bien/03`. Nếu tràn thì có hai cách: content-editor rút câu kéo ở hai câu `again`, hoặc ios-dev không tính hàng gợi ý khi chọn chế độ kéo.
- **Clip dài hơn:** ước chừng 5–6 s mỗi câu EN, 6–7 s mỗi câu VI [CẦN KIỂM sau `ui-voice build`]. Gợi ý `first` phát trước lời mở màn của bài, nên phần chờ của bé dài thêm khoảng 2 s.
- **TTS tiếng Việt đọc "dấu tích":** chưa nghe. Tester nghe theo tiêu chí. Nếu méo thì đề xuất dev thêm biến thể đọc trong `tools/content-cli/tts-vi/variants.json`; content-editor không sửa file đó.

**Rút hai câu `first` theo T5 (27/11, nháp AI, chờ duyệt).** `first.explorer`: "…Then tap the tick to pick it. Or drag a picture into a circle." · "Em chạm vào hình để xem to. Rồi em bấm dấu tích để chọn. Hoặc em kéo hình vào ô tròn." → **"Tap a picture to see it bigger. Then tap the tick to pick it."** · **"Em chạm hình để xem to. Rồi bấm dấu tích để chọn."** (VI 12 âm tiết). `first.discoverer`: "…Then tap the tick button to pick it. You can also drag a picture to a circle." · "Em chạm vào hình để xem to hơn. Rồi em bấm nút có dấu tích để chọn. Em cũng có thể kéo hình vào ô tròn." → **"Tap a picture to see it up close. Then tap the tick button to pick it."** · **"Em chạm hình để xem rõ. Rồi bấm nút có dấu tích để chọn."** (VI 14 âm tiết). Lý do T5: clip cũ VI 7,2 s và 8,4 s, nối trước lời mở màn; Discoverer "Cả hai" chờ 15,3 s. Bỏ hẳn vế kéo, không giữ vế ngắn: bàn tay gợi ý vẫn diễn bước kéo, và hai câu `again` (giữ nguyên) còn nói kéo. Ước theo tốc độ đo được (≈ 0,31 s/âm tiết VI, ≈ 0,30 s/từ EN): VI ≈ 3,8 s và 4,4 s, EN ≈ 4,3 s và 4,9 s, Discoverer "Cả hai" ≈ 9,3 s [CẦN KIỂM sau `ui-voice build`]. Cần làm tiếp: dev chạy lại `ui-voice build` cho hai khoá; ios-dev chép hai câu mới vào `Localizable.xcstrings`; bàn tay giữ hai bước như D2, không đổi.

## ios-dev (27/11)

Chưa commit. Chỉ sửa trong `apps/ios/`. Không boot simulator, chưa chạy UI test nào (phiên chính chạy trên iPhone 16).

**Đã làm**
- **Khoá chạm và chạm sạch (A1, A2): kiểu thuần `PlayTouchGate`** (`Packages/SKKit/Sources/LessonPlayer/PlayTouchGate.swift`), nhận thời gian từ ngoài vào.
  - `lifted()` khoá mọi đích (`shelfCell`, `trayItem`, `groupChip`, `speaker`, `quizArrow`, `header`, `zoomPick`). `dropped(at:reduceMotion:)`: Reduce Motion thì tính khoá từ lúc thả. `settled(at:)`: mở lại sau 0,3 s.
  - `fingerMoved()` / `fingerUp(at:)`: ngón lệch ≥ 12 pt thì lần chạm đó không phải chạm sạch. Nút nhận action trước hay sau lúc gesture kết thúc đều bị chặn (cửa sổ 0,15 s sau khi nhấc ngón).
  - Trong `PlayStep`: ô kệ và món trên khay kiểm `acceptsTap` (khoá + chạm sạch) trong action của `Button`; chip, mũi tên Quiz kiểm `accepts`; header, bong bóng (loa), hàng chip, mũi tên còn tắt `allowsHitTesting` trong lúc khoá. Bỏ `skipTap`.
  - Khi một hình đang kéo (hoặc đang bay từ nút Chọn), gesture của các ô khác tắt (`including: .subviews`): ngón thứ hai không nhấc được hình (A3) và không kết thúc được cú kéo của ngón đầu. Nút của các ô đó vẫn còn, nhưng bị khoá.
- **Hai chế độ kéo (B): `PlayDragMode`** (`.immediate` / `.hold`), chọn một lần cùng lúc với `lockedShelf`, từ cùng phép đo `shelfRoom`.
  - `immediate` khi chiều cao lưới kệ (`Shelf.height(itemCount:)`: số hàng × ô + khe 10) ≤ chỗ còn lại + 1 pt. Trang không cuộn. Ngón lệch 12 pt là nhấc ngay; giữ yên 0,2 s cũng nhấc (rung `.light` như cũ).
  - `hold` khi lưới không vừa, hoặc chưa đo được. Giữ 0,2 s, ngón được lệch 20 pt, rồi kéo. Vuốt trước đó thì cuộn.
  - Hai chế độ dùng một gesture: `SimultaneousGesture(LongPress(0,2 s, lệch theo chế độ).sequenced(Drag 0), Drag(min 12))`. Drag 12 pt vừa là ngưỡng nhấc (`immediate`) vừa là bộ đo "chạm bẩn" (cả hai chế độ).
  - Nhật ký `lesson`: `play drag mode immediate|hold: shelf N pt, room M pt, C columns`, để phiên chính biết bài nào chạy chế độ nào.
- **Nút Chọn (C)** trong `PlayZoomSheet`: `TwoLayerButton` vai `primary`, dấu tích `PaperIcon.check` đứng trước chữ, rộng hết tờ, cao ≥ vùng chạm (72 / 56, cộng lớp dưới 7). Nút chỉ có ở món chưa chọn, kể cả món `limit`. Nút nhận đúng một lần bấm (`@State pressed`). Không có giọng đọc riêng.
  - **Chữ trên nút** (`PlayPickTitle`): đọc `lesson.play.zoom.pick` từ `en.lproj` / `vi.lproj` (như `PlayHintText`). English "Pick it"; Tiếng Việt "Chọn"; Cả hai Explorer "Pick it · Chọn"; Cả hai Discoverer "Pick it". Nhãn VoiceOver `lesson.play.a11y.pick` theo ngôn ngữ máy.
  - **Thứ tự VoiceOver** bằng `accessibilitySortPriority`: ảnh 4 → loa 3 → Chọn 2 → Đóng 1.
  - **Chỗ cho nút:** ảnh tối đa = cao vùng an toàn − 3 × vùng chạm − `textAndGaps`. `textAndGaps` đổi 120 → 140; trước đây trừ 2 × vùng chạm. Chỗ này luôn được giữ, nên ảnh của một món to bằng nhau dù đã chọn hay chưa.
  - **Bấm Chọn** (`pickFromZoom`): gọi `session.addOutcome`, rồi tờ mờ dần tắt (`zoomClose`), khoá chạm, đợi 0,24 s. Sau đó:
    - `added`: hình bay từ ô kệ vào ô khay kế tiếp, 220 ms, cùng đường `landing` của kéo thả. Xong thì `pick` (`addToTray`, `explorerTrayTapUtterance`, announcement).
    - `refused`: `addToTray` (cờ `refused`), `showRefused` (ô sai 0,9 s, giọng `has_limited`). Không nảy.
    - `full`: `addToTray` (lời nhắn `full`), tên món rồi lời nhắn, announcement. Discoverer: các món trên khay nhún như cũ.
    - `unchanged`: chỉ đóng tờ.
  - Reduce Motion: món vào khay ngay lúc bấm, không bay, không đợi.
  - Đóng tờ bằng nút Chọn không tính là một lần "xem mà không chọn" cho gợi ý `again`, và gợi ý `again` không phát chồng lên câu trả lời. Tiêu điểm VoiceOver về ô kệ như khi đóng tờ.
- **Nhún nút lần đầu (C6):** lần mở xem to đầu tiên của lượt chơi mà khay còn rỗng, nút nhún một lần (`nudgeScale` 1,08, `nudgeStep` 0,14 s) sau khi tờ hiện xong (`zoomOpen`). Reduce Motion: không nhún, nhưng vẫn tính là đã dùng lượt nhún.
- **Gợi ý (D):** chép bốn câu của content-editor vào `Localizable.xcstrings` cùng khoá. Bàn tay giữ hai bước (câu mới còn nói kéo). Cờ đổi sang `play_hint_seen_v2.json` (`PlayHintStore.fileName`). File cũ `play_hint_seen.json` không còn được đọc, và bị xoá khi lưu cờ mới. Cờ vẫn chỉ nằm trên máy: `Sync` chỉ gửi `AttemptPayload`, không đọc thư mục này.
- **Chuỗi:** thêm khoá `lesson.play.zoom.pick` (EN "Pick it", VI "Chọn").

**Số đã đổi (`PlayDragMetrics`)**
- `holdDuration`: 0,3 → 0,2.
- `holdSlop`: 10 → 20 (chỉ chế độ `hold`; chế độ `immediate` dùng 12).
- Mới `dragStart` = 12: ngưỡng nhấc khi kéo ngay, cũng là ngưỡng chạm sạch.
- Mới `touchLock` = 0,3.
- `PlayZoomMetrics.textAndGaps`: 120 → 140.

**Quyết định ghi lại**
1. **(Đã thay bằng T4 ở mục "ios-dev · sửa theo Tester" bên dưới.) Chọn chế độ kéo theo chiều cao với lời bài, không tính phần bong bóng gợi ý cao thêm.** `shelfRoom` vốn đã trả lại phần chênh của gợi ý, nên câu gợi ý ba vế không đẩy bài sang chế độ phải cuộn. Hệ quả: trong lúc gợi ý còn hiện, trang dài hơn màn một chút, nên trang **vẫn cho cuộn** (`scrollDisabled` chỉ bật khi `hint.showing == nil`). Kiểu kéo vẫn là kéo ngay. Gợi ý tắt ở lần chạm đầu hoặc sau hai vòng bàn tay.
2. **Nút Về ở header: có khoá, dù không bắt buộc.** Ở màn Chơi, nút Về gọi `session.backToLearn`: lùi về Học trong cùng bài, khay giữ nguyên, không rời bài, không mất dữ liệu. Theo A1 thì không cần khoá. Nhưng một chạm nhầm giữa lúc kéo vẫn làm bé mất màn đang chơi, mà khoá header chỉ tốn một `allowsHitTesting`, nên tôi khoá cả header trong lúc kéo và 0,3 s sau đó. Header ở Chơi không có nút đóng bài.
3. **Ô kệ vẫn là `Button`** (VoiceOver chạm đúp mở xem to như cũ). Không thay bằng cử chỉ tự viết. Luật chạm sạch kiểm trong action của nút.
4. **Món trên khay cũng theo luật chạm sạch:** đè rồi lệch ≥ 12 pt rồi nhấc trong ô thì không bỏ món ra.
5. **Lúc chưa đo xong bố cục, chế độ là `hold`**, vì `hold` không bao giờ cướp thao tác cuộn.

**Build và test (27/11)**
- `xcodebuild build-for-testing -scheme ScienceKids -destination 'generic/platform=iOS Simulator'` (app, unit test, UI test): **TEST BUILD SUCCEEDED**. Không có warning ở các file đã sửa.
- **Unit test chưa chạy trên simulator.** Lệnh `xcodebuild test-without-building … -destination 'platform=iOS Simulator,name=iPhone 16' -skip-testing:ScienceKidsUITests` bị chặn, vì phiên này không được boot simulator. Thay vào đó, tôi biên dịch riêng `PlayTouchGate.swift` + `PlayShelf.swift` + `PlayDragMetrics` bằng `swiftc` trên macOS, chạy 45 phép kiểm giống unit test (khoá, 0,29 / 0,31 s, Reduce Motion, chạm sạch, chế độ kéo, chữ nút): **45/45 pass**. Phiên chính chạy unit test thật một lần.
- **Unit test mới** (`PlayShelfTests.swift`):
  - `PlayTouchGateTests`: 7 test;
  - `PlayDragModeTests`: 4 test (số `PlayDragMetrics`, số theo chế độ, chiều cao lưới, chọn chế độ);
  - `PlayPickTitleTests`: 1 test;
  - `PlayHintTests.storeIsVersioned`: 1 test.
- **UI test mới** (`SK047FlowUITests`, chưa chạy):
  - `testSK073DragNeverOpensTheBigView`;
  - `testSK073PickButtonFillsTheTray`;
  - `testSK073PickButtonRefusesTheTrap`;
  - `testSK073PickButtonOnAFullTray`;
  - `testSK073PickButtonDoubleTapAndReduceMotion`;
  - `testSK073PickButtonInEachLanguageMode`.
- **UI test đã sửa:**
  - `launch()` nhận thêm `reduceMotion` và `profile`.
  - `PlayDrag.pick` đợi 0,4 s sau khi thả, cho hết khoá chạm.
  - `tapElement` (SK047Flow, SK061) không vuốt để đưa ô kệ vào giữa màn nữa: trang vừa một màn không cuộn, và vuốt lên ô kệ giờ là kéo.
- **Chữ trên nút không đọc được bằng XCUITest**, vì nhãn VoiceOver đè lên. Chữ in theo từng chế độ được kiểm bằng `PlayPickTitleTests`. UI test chỉ kiểm nút có mặt trong ba chế độ, và chụp ảnh `sk073-04-pick-*` để nhìn.

**Trang phải cuộn trên iPhone 16:** chưa đo trên máy. Theo số, bài dễ rơi vào `hold` nhất là `khung-long/02-khung-long-la-gi` (Discoverer, 10 món, ba cột 96, bốn hàng = 414 pt, thêm hàng chip). Bài Explorer có nhiều nhất 8 món (ba hàng = 308 pt), nên nhiều khả năng vừa một màn. Phiên chính đọc dòng nhật ký `play drag mode` để biết chắc. Nếu không có bài nào `hold`, kiểm bằng cỡ chữ lớn nhất, hoặc ghi "kiểm bằng unit test chọn chế độ" và chuyển sang danh sách iPad của Duy.

**Còn chưa chắc**
- Ở chế độ `hold`, gesture theo dõi lệch 12 pt gắn kèm (`simultaneousGesture`) trong `ScrollView`. Trên iOS 17–18 cách này không nên chặn cuộn, nhưng chưa thử. Cần kiểm "vuốt dọc trên kệ thì trang cuộn" trên bài `hold`.
- Hai `@GestureState` (`pressing`, `movedTouch`) dùng chung cho mọi ô. Gesture của ô khác đã tắt trong lúc kéo, nên ngón thứ hai không làm hỏng cú kéo. Riêng trường hợp lòng bàn tay chạm một ô *trước* khi ngón kia nhấc hình thì chưa thử trên máy thật.
- Hình bay từ nút Chọn bắt đầu ở cỡ ×0,7 (cỡ "đáp" của kéo thả) ngay tại ô kệ, không thu nhỏ dần. Designer xem khi Duy thử.
- VoiceOver trên máy thật chưa kiểm: thứ tự tiêu điểm, announcement sau khi bấm Chọn.
- Chưa kiểm iPad, iPhone 16e, Pro Max.

## Tester (27/11)

Không boot simulator, không chạy `xcodebuild` (phiên chính đang dùng iPhone 16). Đọc diff `apps/ios`, đọc log có sẵn:
`…/scratchpad/sk073/test.log` (UI), `…/scratchpad/sk073/unit.log` (unit), `…/scratchpad/pipeline/uivoice-073.log` (TTS),
ảnh `…/scratchpad/sk073/shots/01–06`.

**Đã chạy (đọc lại, không chạy lại)**
- Unit: 9 bundle, **494 pass · 0 fail**. `PlayTouchGateTests` 7/7, `PlayDragModeTests` 4/4, `PlayPickTitleTests` 1/1, `PlayHintTests.storeIsVersioned` pass. `vectors build-tray: 55/55 pass · confirmed 50/50 · proposed 5/5` (unit.log:1577) — engine không đổi.
- UI (`SK047FlowUITests` + `SK061SkyRunUITests`, 1 lần, iPhone 16 `3E0435D8…`): **Executed 17 tests, 2 skipped, 1 failure**. 6 test SK073 pass, `testShelfTapZoomsAndDragPicks` pass, `testSK072ExplorerTrayRefusesWrongItems` **fail**.

### Chặn

**T1 · Bộ UI test đang đỏ: `testSK072ExplorerTrayRefusesWrongItems` fail. Không phải lỗi của SK-073 — là lỗi test có từ SK-070.**
- Tái hiện: chạy cả lớp `ScienceKidsUITests/SK047FlowUITests` một lượt (thứ tự abc).
- Mong đợi: pass. Thực tế: `SK047FlowUITests.swift:770 … no button lesson.tf.true; on screen: anchors ["lesson.learn.page"], buttons [… "listen.vi.learn.explore.explore_ice"]` (test.log:8058).
- Nguyên nhân: `testLearnWaitsForTheVoice` (`SK047FlowUITests.swift:83-96`, thêm ở commit `935e278` SK-070) mở `bac-cuc` rồi **dừng ở Học trang 1**, để lại một lượt dở trong `in_progress/` (`AttemptStore.allInProgress`, `AttemptStore.swift:254`). Chạy sau nó, `testSK072…` (`SK047FlowUITests.swift:502`) gọi `launch(openLesson:)` **không có `reset: true`**, nên app mở lại đúng lượt dở ở Học; màn Khởi động không bao giờ hiện → `answerRight` tìm `lesson.tf.true` thất bại. Giữa hai test không có test nào `reset: true` (chỉ dòng 31, 84, 151 có, đều chạy trước).
- Vì sao giờ mới lộ: lần chạy SK-072 (ticket SK-072 dòng 574) dùng `-only-testing` 5 test, **không có** `testLearnWaitsForTheVoice`. Lần này chạy cả lớp.
- Sửa (test, 1 dòng), đề xuất cho ios-dev: `apps/ios/ScienceKidsUITests/SK047FlowUITests.swift:502` → `let app = launch(openLesson: lesson.id, reset: true)` (giống `openSK073Play`, dòng 543). **Không sửa code sản phẩm.** Phiên chính chạy lại một lần `-only-testing:ScienceKidsUITests/SK047FlowUITests/testSK072ExplorerTrayRefusesWrongItems`.

**T2 · Ba tiêu chí "Chung" chưa có bằng chứng; báo cáo "SK061 pass" không đúng.**
- `SK061SkyRunUITests.testSkyTopicRun`: **skipped** — `SK061SkyRunUITests.swift:19 … Test skipped - SK_SHOT_DIR not set` (test.log:10213).
- `testSK062RunThrough`: **skipped** cùng lý do (test.log:7932).
- `LessonUITests.testSevenTrayMessages`: **không nằm trong lệnh chạy** (lệnh chỉ có `-only-testing:ScienceKidsUITests/SK047FlowUITests` và `/SK061SkyRunUITests`; `grep testSevenTrayMessages test.log` = 0 dòng). Tiêu chí "Chung" ghi rõ test này phải xanh.
- Sửa: phiên chính chạy lại một lần với `SK_SHOT_DIR` được đặt và thêm `-only-testing:ScienceKidsUITests/LessonUITests/testSevenTrayMessages`.

### Nên sửa

**T3 · Không biết bài nào chạy chế độ kéo nào; chế độ `hold` chưa chạy lần nào.**
- `Self.log.info("play drag mode …")` (`PlayStep.swift:409`) ở mức `info` của os_log, không ra stdout của `xcodebuild`: `grep "drag mode" test.log` = 0, trong 67 attachment của `run.xcresult` cũng không có.
- Hệ quả: tiêu chí "Trang phải cuộn" (vuốt dọc vẫn cuộn, giữ 0,2 s vẫn nhấc) **chưa kiểm**, và rủi ro thật chưa loại trừ: `DragGesture(minimumDistance: 12)` gắn bằng `SimultaneousGesture` (`PlayStep.swift:633-634`) nằm trong `PaperFrame(scrolls: true)` có thể cướp thao tác cuộn → kệ dài không cuộn được (nội dung ngoài tầm với). ios-dev cũng đã ghi "chưa chắc".
- Đề xuất: đổi `.info` → `.notice` (hoặc `print`) để vào log test; chạy một lần `dong-bang-va-ruong-lua` + `khung-long-la-gi` ở cỡ chữ lớn nhất để có một bài `hold`, kiểm vuốt dọc. Nếu không dựng được thì ghi "kiểm bằng unit test chọn chế độ" + chuyển sang danh sách iPad của Duy (ticket cho phép).

**T4 · Lúc bong bóng gợi ý còn hiện: trang cho cuộn nhưng vuốt trên ô kệ lại nhấc hình.**
- `scrollDisabled(drag != nil || (dragMode?.disablesScroll == true && hint.showing == nil))` (`PlayStep.swift:134`) bật cuộn khi còn gợi ý, nhưng `dragMode` vẫn là `.immediate` nên `liftsOnMove` đúng (`PlayStep.swift:647`): vuốt dọc trên một ô kệ **nhấc hình** chứ không cuộn. Đúng lúc trang dài nhất (câu gợi ý mới 3 vế, bong bóng cao hơn) và bé mới vào màn.
- Tái hiện (cần máy): hồ sơ mới, mở Chơi `nui-song-va-bien/03`, trong lúc còn bong bóng gợi ý, vuốt dọc bắt đầu từ một ô kệ. Mong đợi: trang cuộn. Thực tế (theo code): hình bị nhấc lên, gợi ý tắt.
- Đề xuất: khi `hint.showing != nil` thì dùng `.hold`, hoặc khoá cuộn luôn ở `.immediate` (Quyết định 1 của ios-dev cần sửa lại cho khớp).

**T5 · Clip gợi ý dài hơn dự tính; chế độ "Cả hai" chờ hơn 15 s trước lời mở màn.**
- Đo thật (`manifest.json`): EN 6,10 · 6,98 · 5,25 · 5,73 s; VI 7,19 · 8,36 · 6,51 · 7,89 s (dự tính trong ticket: EN 5–6, VI 6–7).
- `startHint` nối `hintVoice.clips + opening.clips` (`PlayStep.swift:225`), nên Discoverer "Cả hai" nghe 6,98 + 8,36 = **15,3 s** gợi ý rồi mới tới lời mở màn của bài.
- Đề xuất content-editor: bỏ vế "kéo" ở hai câu `first` (bàn tay gợi ý vẫn diễn bước kéo nên chữ–hình chưa lệch hẳn; nếu bỏ thì ios-dev bỏ bước 2 của bàn tay theo D2).

**T6 · Rủi ro "khoá không bao giờ mở" ở cờ `fingerMoving` (chưa tái hiện được, đề xuất phòng thủ).**
- `gate.fingerMoved()` / `gate.fingerUp()` chỉ chạy từ `onChange(of: movedTouch)` (`PlayStep.swift:158-160`). Nếu một lần đổi `true → false` của `@GestureState` bị gộp trong cùng một vòng cập nhật (không phát `onChange`), `fingerMoving` kẹt `true` và `acceptsTap` trả `false` **vĩnh viễn** (`PlayTouchGate.swift:102`): từ đó không mở được xem to, không bỏ được món khỏi khay, cả màn Chơi chết cho tới khi rời bài. Khác với khoá theo thời gian, cờ này không có đường tự mở.
- Đề xuất phòng thủ: cho `fingerMoving` một mốc thời gian (bỏ qua nếu đã `true` quá ~1,5 s), hoặc gọi thêm `gate.fingerUp(at:)` trong `onEnded` của `liftGesture`.
- Duy để ý trên máy thật: vuốt nhanh nhiều lần trên kệ rồi chạm một ô — ô còn mở xem to không.

**T7 · Bấm đúp nút Chọn mới chỉ chạy ở Reduce Motion.**
- `testSK073PickButtonDoubleTapAndReduceMotion` (`SK047FlowUITests.swift:668`) gọi `openSK073Play(…, reduceMotion: true)`. Ở Reduce Motion món vào khay ngay nên cửa sổ rủi ro gần như bằng 0. Đường thật (mờ 0,24 s + bay 0,22 s, chuyển động thường) chưa chạy lần nào.
- Đọc code thì vẫn an toàn: chặn hai lớp — `@State pressed` trong tờ (`PlayZoom.swift:151`) và `guard zoomKey == item.key` (`PlayStep.swift:536`). Nhưng tiêu chí ghi "bấm đúp nhanh" chưa phủ chế độ chuyển động thường.
- Đề xuất: tách một test `reduceMotion: false` chỉ để bấm đúp.

**T8 · Lời gợi ý mới chưa hiện và chưa phát lần nào trong lần chạy.**
- Mọi UI test truyền `-SKNoPlayHint YES` (`PlayDrag.swift:15`, dùng trong `launch`). Tiêu chí "Hồ sơ đã thấy gợi ý cũ, vào màn Chơi: thấy và nghe câu mới **một lần**. Bàn tay khớp câu (D2)" **chưa kiểm** — mới chỉ có unit test cờ (`storeIsVersioned`).
- Đề xuất: một test bỏ `noHint`, ghi một ảnh bong bóng gợi ý (cũng để thấy bong bóng 3 vế có đẩy bố cục không, xem T4).

### Ghi chú (đạt, hoặc không chặn)

- **Chuỗi:** 4 câu gợi ý trong `Localizable.xcstrings` khớp **từng ký tự** với `content/ui-voice/strings.json` (so bằng script, 8/8 OK). `lesson.play.zoom.pick` EN "Pick it" / VI "Chọn", trùng `lesson.play.a11y.pick`. Khoá `zoom.pick` **không** có trong `strings.json` — đúng, nút không có giọng đọc riêng (C3).
- **8 clip:** `manifest.json` có 4 khoá × 2 thứ tiếng = 8 file `.m4a`. Whisper tự kiểm 2 lượt, cả 8 clip `read` == `text`, kể cả "dấu tích" và "Chọn" → không méo chữ theo máy. **Chưa nghe bằng tai** (phiên này không phát được âm thanh); tiêu chí "EN rõ, VI không méo" để lại cho Duy hoặc phiên chính. File nghe thử: `content/.build/tts/ui-voice/review-ui-voice-vi.m4a` (4 clip, 32,0 s) và `review-ui-voice-en.m4a` (26,1 s).
- **Ảnh 01–06:** nút rộng hết tờ, hai lớp đỏ son, không viền, dấu tích đứng trước chữ, nằm gọn trong tờ. Chữ đúng chế độ: Explorer "Cả hai" → `✓ PICK IT · CHỌN` (01, 04) trên một dòng; Explorer Tiếng Việt → `✓ CHỌN`, dấu nặng dưới Ọ in đủ (05, đã phóng to kiểm); Discoverer "Cả hai" → `✓ PICK IT` (06, đúng luật A2). Ảnh 02: ba món vào khay bằng nút, khay 3/3, lời `balanced`, mũi tên sang Quiz, ba ô kệ có triện. Ảnh 03: chim cánh cụt bị từ chối, khay 0/3, không triện, bong bóng `has_limited`.
- **Unit test khoá chạm** đúng tiêu chí: khoá mọi đích lúc đang kéo, 0,29 s vẫn khoá / 0,31 s nhận, Reduce Motion tính từ lúc thả, nhấc lại thì khoá lại, chạm sạch 11,9 pt nhận / 12 pt từ chối / 12,7 pt chéo từ chối, chạm sau cú vuốt bị bỏ trong 0,15 s. Số `PlayDragMetrics` đúng: 0,2 · 20 · 12 · 0,3.
- **Đọc code, không thấy đường nào `lockTouches()` mà thiếu `settleTouches()`**: mọi nhánh của `drop`, `slideBack`, `answerPick` đều kết ở `finishDrag()`/`settleTouches()`; `touchGeneration` chặn task cũ mở khoá sau một lần nhấc mới. Ngoại lệ duy nhất là T6 (cờ chạm sạch, không phải khoá thời gian).
- **Gesture dùng chung giữa các ô:** `gestureMask` tắt gesture của ô khác trong lúc có hình đang kéo hoặc đang bay (`PlayStep.swift:618`), nên hai `@GestureState` dùng chung không bị hai ngón ghi đè. Trường hợp lòng bàn tay chạm *trước* khi ngón kia nhấc hình vẫn phải thử trên máy thật.
- **Cờ gợi ý v2:** `play_hint_seen_v2.json` nằm trong `store.directory`, còn `Sync` chỉ đọc `in_progress/*.json` theo UUID (`AttemptStore.swift:254-260`), nên cờ không thể lọt vào dữ liệu gửi Supabase. Đạt.
- **Không có secret, không hard-code màu/chữ** trong diff: màu, bóng, motion đều từ `Tokens`; chữ nút từ `.lproj`.
- **`@State pressed` của tờ xem to** không rò sang món sau: sau khi bấm Chọn, khoá chạm (≥ 0,3 s) dài hơn thời gian tờ mờ dần (0,24 s / `zoomReduced`), nên tờ đã bị gỡ hẳn trước khi mở được tờ mới.
- **Nhún nút lần đầu** là `@State` của `PlayStep`: lùi về Học rồi quay lại Chơi trong cùng lượt thì nút nhún lại (spec ghi "mỗi lượt chơi bài"). Nhỏ, không chặn.
- **Nút bị khoá vẫn nhún `.paperPress`** khi `guard gate.acceptsTap` chặn im lặng (ô kệ, món khay): bé thấy nút lún mà không có gì xảy ra. Nhỏ.
- **VoiceOver thứ tự ảnh → loa → Chọn → Đóng:** `accessibilitySortPriority` 4/3/2/1 đã đặt, nhưng nút Đóng nằm ở nhánh khác của `ZStack` với ảnh/loa/Chọn (`PlayZoom.swift:51-59`); thứ tự chỉ chắc khi cả bốn nằm trong cùng một container. **Chưa kiểm** — Duy kiểm bằng VoiceOver trên máy thật (tiêu chí vốn đã ghi "Duy").
- **Chưa kiểm** (không có máy trong phiên này): iPad, cỡ chữ lớn, VoiceOver, cảm giác kéo trên iPhone thật, hình bay sau khi tờ tắt, nút nhún lần đầu.

## ios-dev · sửa theo Tester (27/11)

Chưa commit. Chỉ sửa trong `apps/ios/`. Không boot simulator, không chạy `xcodebuild test` (phiên chính chạy một lần trên iPhone 16).

**T1 (test).** Thêm `reset: true` cho mọi `launch(openLesson:)` của `SK047FlowUITests` còn thiếu: `testSK072ExplorerTrayRefusesWrongItems`, `testShelfTapZoomsAndDragPicks`, `testDiscovererGoldenFlowWithHintAndRecap`, `testOrderSequenceLocksCardsInPlace`, `testChartQuestionShowsItsBars`, `testExplorerRecapWithAndWithoutMythCard`, `testOneLessonOfEveryOtherDiscovererTopic` (7 chỗ). Lượt dở do `testLearnWaitsForTheVoice` để lại (`vi-sao-ta-phai-tho` ở Học trang 2, `bac-cuc` ở Học trang 1) không còn mở lại ở test sau. Giữ nguyên `launch()` thứ hai của `testClosingAtRecapKeepsTheLesson` (test đó cần đọc lại dữ liệu lần trước). `launchVietnamese` (SK-062) vốn đã reset. Không sửa code sản phẩm.

**T3 (chế độ kéo kiểm được).**
- Nhật ký đổi `.info` → `.notice` (`play drag mode <immediate|hold>: shelf N pt, room M pt, C columns[, hint +H pt]`), ghi mỗi lần chế độ đổi. Lưu ý: log của app không vào stdout của `xcodebuild` dù ở mức nào (app là tiến trình khác). Đọc bằng `xcrun simctl spawn booted log show --last 10m --predicate 'category == "lesson"'`.
- Thêm **probe debug** `-SKPlayProbe YES` (chỉ bản Debug, như `-SKAudioProbe`): phần tử ẩn `lesson.play.dragmode.<immediate|hold|unmeasured>`, giá trị là các số trên; và `lesson.play.hint.hand` khi bàn tay gợi ý đang hiện (giá trị `tap` hoặc `tap,drag`). `launch()` của `SK047FlowUITests` luôn bật probe. `openSK073Play` **in ra** `SK-073 play drag mode <bài>: <mode> · <số>` (lệnh `print` của test, có trong log `xcodebuild`).
- **UI test mới `testSK073HoldModeScrollsAndHoldDrags`**: `khung-long-la-gi` (10 món) với `-UIPreferredContentSizeCategoryName UICTContentSizeCategoryAccessibilityXXXL`. Đọc probe; nếu chế độ không phải `hold` thì **skip** kèm số đo (khi đó chế độ chỉ kiểm bằng `PlayDragModeTests`, ghi vào danh sách iPad của Duy). Nếu `hold`: giữ 0,25 s rồi kéo ô thứ nhất vào khay → món vào khay; vuốt lên bắt đầu từ ô thứ hai → ô dịch lên (trang cuộn), khay vẫn 1 món, không mở xem to. Ảnh `sk073-05-hold-top`, `sk073-06-hold-scrolled`. Không có launch arg ép chế độ: ép `hold` trên trang vừa màn thì không kiểm được "trang cuộn".

**T4 (quyết định).** Chế độ kéo không còn chốt cứng một lần. Lưới kệ và `room` (với lời bài) vẫn chốt một lần; **chế độ** tính lại từ `room − phần cao thêm của bong bóng gợi ý` khi gợi ý (`first` hoặc `again`) đang hiện (`PlayDragMode.of(shelf:itemCount:room:hintExtra:)`). Gợi ý làm trang dài quá màn thì chế độ là `hold`: vuốt dọc trên ô kệ cuộn trang, không nhấc hình. Trang vẫn vừa màn kể cả có gợi ý thì giữ `immediate` và khoá cuộn. Chưa đo được bong bóng gợi ý thì `hold`. `scrollDisabled` giờ chỉ theo chế độ (`drag != nil || mode.disablesScroll`). Chế độ **chỉ đổi giữa hai lần chạm** (`refreshDragMode`: không đổi khi đang có hình nhấc hay đang giữ), nên lần nhấc làm tắt gợi ý vẫn kéo theo chế độ cũ tới khi hình về chỗ.

**T6.** Cờ "ngón đã lệch" không thể kẹt nữa:
- `PlayTouchGate.fingerMoved(at:)` ghi thời điểm. Cờ hết hiệu lực 1,5 s sau lần lệch cuối (`movedTouchExpiry`), nếu không ai báo nhấc ngón.
- Ngón còn đang lệch thì `onChanged` làm mới mốc, tối đa 0,5 s một lần (`needsMoveRefresh`), để không ghi `@State` mỗi khung hình.
- `gate.fingerUp(at:)` được gọi thêm ở `onEnded` của gesture nhấc, ngoài đường `onChange(of: movedTouch)` cũ. Báo hai lần thì lần sau không làm gì.
- Hết hạn không mở khoá của hình đang nhấc: khoá thời gian vẫn tính riêng.
- Unit test `PlayTouchGateTests.movedTouchNeverSticks`.

**T7.** UI test mới `testSK073PickButtonDoubleTapWithMotion`: bấm đúp nút Chọn khi chuyển động bật (tờ mờ 0,24 s, hình bay 0,22 s). Mong đợi: khay đúng 1 món, tờ xem to đã đóng.

**T5 + D2 (bàn tay khớp chữ).** Câu `first` mới không còn nói kéo. Theo D2 ("chữ và hình không được nói hai điều khác nhau"), bàn tay của gợi ý `first` **chỉ chạm**: không bước 2, không triện số; mỗi vòng dài như trước (~3 s, hai vòng). Bàn tay của gợi ý `again` (câu còn "hoặc kéo") giữ hai bước chạm rồi kéo. Luật nằm ở `PlayHintState.Line.handDrags`, có unit test `PlayHintTests.handFollowsTheWords`. Ghi chú content-editor (27/11) đề nghị giữ hai bước cho cả hai câu, vì bàn tay dùng chung. Tôi theo D2, vì tách theo loại gợi ý chỉ tốn một tham số. PM hoặc Duy muốn giữ hai bước cho `first` thì đổi `handDrags` thành `true`.

**T8.** UI test mới `testSK073FirstHintOnceForANewProfile`, chạy không có `-SKNoPlayHint`, hồ sơ mới, Explorer `dong-bang-va-ruong-lua`:
- Bong bóng `lesson.play.hint` có đúng câu `lesson.play.hint.first.explorer`. Câu mong đợi **đọc từ `Localizable.xcstrings` trong repo** (`StringCatalog`, qua `#filePath`), không viết cứng trong test.
- Bàn tay hiện, probe báo `tap`.
- Sau đó lời bài thay chỗ gợi ý.
- Tắt app, mở lại (cùng hồ sơ, lượt mở lại đúng ở Chơi): không có gợi ý, không có bàn tay.
- Ảnh `sk073-07-first-hint`, `sk073-08-no-hint-again`.

**Chuỗi.** Đã chép 4 câu `lesson.play.hint.*` từ `content/ui-voice/strings.json` (sau T5) vào `Localizable.xcstrings`. So bằng script: 8/8 khớp từng ký tự. Chỉ hai câu `first` đổi (EN + VI). `content/.build/ui-voice/manifest.json` đã có clip theo câu mới (`first.explorer.en` 3,9 s).

**Nhỏ.**
- Nút Chọn nhún một lần **mỗi lượt**: cờ chuyển từ `@State` của `PlayStep` sang `LessonSession.playPickNudged`, không lưu xuống đĩa. Lùi về Học rồi vào lại Chơi thì không nhún nữa. Mở lại lượt dở sau khi tắt app thì có thể nhún thêm một lần.
- **Thứ tự VoiceOver của nút Đóng (đọc code):** cả bốn phần tử (ảnh 4, loa 3, Chọn 2, Đóng 1) cùng nằm trong một container, là `.accessibilityElement(children: .contain)` trên `PlayZoomSheet`. Giữa đó và từng phần tử không có container nào khác. Các modifier của tờ (`background`, `overlay`, `contentShape`, `onTapGesture`, `frame`, `padding`) không tạo container, và `ZStack` cũng không. Nút Đóng ở nhánh khác của `ZStack` nên vẫn được xếp theo `accessibilitySortPriority` cùng ba phần tử kia: thứ tự đúng là ảnh → loa → Chọn → Đóng. Chưa nghe bằng VoiceOver trên máy, Duy kiểm như tiêu chí đã ghi.
- Không sửa: nút bị khoá vẫn lún `.paperPress` (tester ghi "nhỏ").

**Build (27/11):** `xcodebuild build-for-testing -scheme ScienceKids -destination 'generic/platform=iOS Simulator'` → **TEST BUILD SUCCEEDED**, không có warning ở file đã sửa. Phần thuần (`PlayTouchGate`, `PlayDragMode`, `PlayHintState.Line`) biên dịch riêng bằng `swiftc` trên macOS, chạy đúng các phép kiểm của unit test mới và sửa: **32/32 pass**. Chưa chạy unit test hay UI test trên simulator.

**Còn chưa chắc**
- `testSK073HoldModeScrollsAndHoldDrags` có thể **skip** nếu iPhone 16 vẫn vừa trang ở cỡ chữ lớn nhất (chữ có trần `xxxLarge`). Nếu chạy mà trang **không cuộn**, đó là rủi ro tester nêu ở T3: `DragGesture(min 12)` gắn `simultaneousGesture` cướp thao tác cuộn. Cách sửa dự kiến: bỏ bộ đo 12 pt ở chế độ `hold` (nút trong `ScrollView` vốn đã bị huỷ khi cuộn). Chưa làm, chờ kết quả chạy.
- T8: sau khi tắt app, lượt dở được mở lại ở Chơi nhờ `-SKOpenLesson` (như lỗi T1 cho thấy). Nếu app mở bài từ đầu thì test sẽ báo "Chơi did not reopen".
- Bàn tay chỉ chạm (D2) chưa ai nhìn trên máy. Designer xem ảnh `sk073-07`; ở Reduce Motion bàn tay đứng yên.


## Phiên chính: chạy thử sau sửa theo tester (27/11)

- `ui-voice build` lần 2: hai câu `first` mới — EN 3,9 s / 4,4 s, VI 4,5 s / 5,2 s (Explorer / Discoverer); Whisper tự kiểm không cờ. Hai câu `again` dùng lại clip cũ.
- Một lần `xcodebuild test` trên iPhone 16 (`TEST_RUNNER_SK_SHOT_DIR` đặt): 14 UI test **pass** (testLearnWaitsForTheVoice, testSK072ExplorerTrayRefusesWrongItems, 9 test SK073 gồm 3 test mới, testShelfTapZoomsAndDragPicks, LessonUITests/testSevenTrayMessages, SK061SkyRunUITests/testSkyTopicRun) + LessonPlayerTests 171 pass. Lần trước: toàn bộ unit 494 pass.
- Chế độ kéo đo được: `dong-bang-va-ruong-lua` immediate (kệ 347–383 pt = room), có gợi ý lần đầu vẫn immediate (hint +0 pt); `bac-cuc` immediate (308/363); `khung-long-la-gi` **hold** (kệ 414 > room 341, 3 cột) ở cỡ chữ mặc định và AccessibilityXXXL — `testSK073HoldModeScrollsAndHoldDrags` chạy thật (không skip): vuốt dọc cuộn trang, giữ rồi kéo vào khay được.
- Ảnh: `scratchpad/sk073/shots2/` (sk073-01…08). Đã xem 07 (gợi ý lần đầu, bàn tay chỉ chạm) và 06 (kệ khủng long đã cuộn, món đã chọn có triện).
- Chưa kiểm: hai ngón / lòng bàn tay, cảm giác 12 pt / 0,2 s / 20 pt trên máy thật, VoiceOver, iPad, nghe 8 clip bằng tai. Simulator đã tắt.

## Nghiệm thu PM (27/11)

Đối chiếu 23 tiêu chí với các mục ios-dev, content-editor, tester, "ios-dev · sửa theo Tester", "Phiên chính: chạy thử sau sửa theo tester", và đọc lại các UI test SK073 trong `SK047FlowUITests.swift`.

**Kết luận: 20/23 đạt trên simulator iPhone 16; 3 tiêu chí ghi "Duy" chờ thử iPhone thật. Trạng thái `review`.** Chưa `done` vì còn ba việc: phiên chính cài bản Release lên iPhone của Duy, Duy thử theo mục 4, Duy commit. Duy thử xong mà không có lỗi thì PM đổi sang `done`.

**1. Tester T1–T8: đã xử lý hết**

| Mục | Kết quả |
| --- | --- |
| T1 | Thêm `reset: true` ở 7 test. `testSK072ExplorerTrayRefusesWrongItems` chạy cả lớp đã pass. |
| T2 | `testSevenTrayMessages` và `testSkyTopicRun` đã chạy thật, có `SK_SHOT_DIR`, đều pass. |
| T3 | Có probe `lesson.play.dragmode.*`. `khung-long-la-gi` chạy chế độ `hold` thật, cả ở cỡ chữ mặc định. Vuốt dọc thì cuộn trang, giữ rồi kéo thì nhấc hình. Rủi ro "DragGesture cướp cuộn" đã loại trừ trên simulator. |
| T4 | Chế độ kéo tính lại khi bong bóng gợi ý đang hiện; `scrollDisabled` chỉ theo chế độ. Bài `dong-bang-va-ruong-lua` có gợi ý vẫn `immediate` (hint +0 pt). |
| T5 | Hai câu `first` đã rút. Clip VI 4,5 s / 5,2 s, EN 3,9 s / 4,4 s. Discoverer "Cả hai" chờ ≈ 9,6 s, trước đây 15,3 s. |
| T6 | Cờ "ngón đã lệch" hết hạn sau 1,5 s, `fingerUp` gọi thêm ở `onEnded`. Có unit test `movedTouchNeverSticks`. |
| T7 | `testSK073PickButtonDoubleTapWithMotion` pass. |
| T8 | `testSK073FirstHintOnceForANewProfile` pass: đúng câu đọc từ catalog, bàn tay `tap`, mở lại không hiện. |

**2. Đối chiếu tiêu chí**

| Tiêu chí | Kết quả | Bằng chứng / ghi chú |
| --- | --- | --- |
| Unit `PlayTouchGate` | Đạt | 7 test + `movedTouchNeverSticks`; LessonPlayerTests 171 pass |
| Kéo ngang 40 pt không mở xem to | Đạt | `testSK073DragNeverOpensTheBigView` |
| Chạm nhanh mở xem to, đóng không đổi khay | Đạt | Cùng test. Tiếng đọc tên không kiểm bằng UI test; đường phát tên có từ SK-059, ticket này không đổi |
| Hai ngón / lòng bàn tay lúc kéo | **Duy** | XCUITest không chạm được hai ngón vào hai ô; luật đã có unit test |
| Số `PlayDragMetrics` | Đạt | 0,2 · 20 · 12 · 0,3, có unit test |
| Đè 0,05 s rồi kéo vào khay | Đạt | `testSK073DragNeverOpensTheBigView` |
| Giữ 0,25 s rồi kéo / giữ rồi nhấc | Đạt | Cùng test |
| Trang phải cuộn | Đạt | `khung-long-la-gi` ở chế độ `hold`; `testSK073HoldModeScrollsAndHoldDrags` chạy thật, không skip |
| Không hỏng SK-072 | Đạt | `testSK072ExplorerTrayRefusesWrongItems` (kéo chim cánh cụt) và `testShelfTapZoomsAndDragPicks` (kéo món ra khỏi khay) |
| Nút Chọn ≥ 72 pt, bấm vào khay, mở lại không có nút | Đạt | `testSK073PickButtonFillsTheTray`. "Cả tờ trong vùng an toàn" kiểm bằng ảnh 01–06 (tester xem) |
| Chữ nút theo chế độ | Đạt | XCUITest không đọc được chữ in vì nhãn VoiceOver đè lên. Chữ kiểm bằng `PlayPickTitleTests` và ảnh `sk073-04-*` (tester xem). PM nhận cách kiểm này |
| Chim cánh cụt bấm Chọn bị từ chối | Đạt | `testSK073PickButtonRefusesTheTrap` |
| Ba món bằng nút, `balanced`, mũi tên | Đạt | `testSK073PickButtonFillsTheTray` |
| Discoverer khay đầy, `full` | Đạt | `testSK073PickButtonOnAFullTray` |
| Bấm đúp chỉ thêm một món | Đạt | Cả hai chế độ chuyển động (T7) |
| Reduce Motion: vào khay ngay | Đạt | `testSK073PickButtonDoubleTapAndReduceMotion`. "Không bay, không nhún" kiểm bằng đọc code, không có assert riêng; Duy xem thêm nếu tiện (mục 4, thao tác 8) |
| Hình bay sau khi tờ tắt, nút nhún lần đầu | **Duy** | Cần nhìn bằng mắt |
| VoiceOver trong tờ | **Duy** | Thứ tự ảnh → loa → Chọn → Đóng đúng theo đọc code (một container) |
| Bốn câu, `strings.json`, `xcstrings`, 8 clip | Đạt | 8/8 khớp từng ký tự; manifest 4 × 2. Câu chốt ở mục 4 |
| Hồ sơ đã thấy gợi ý cũ thấy câu mới một lần, bàn tay khớp câu | Đạt | Unit `storeIsVersioned` (cờ v2) + `testSK073FirstHintOnceForANewProfile`. Ca "hồ sơ có cờ v1" thật là máy Duy (mục 4, thao tác 5) |
| Cờ không gửi Supabase | Đạt | Tester đọc code: `Sync` chỉ đọc `in_progress/*.json` |
| Unit + UI cũ xanh, `build-tray` 55/55 | Đạt, có ghi chú | Toàn bộ unit 494 pass ở lần chạy trước. Sau lượt sửa theo tester chỉ chạy lại LessonPlayerTests (171 pass). Lượt sửa chỉ chạm `LessonPlayer` và UI test; engine không đổi. Phiên chính chạy lại toàn bộ unit một lần trước khi Duy commit (không chặn nghiệm thu) |
| Token, nút không viền | Đạt | Tester đọc diff và xem ảnh |

**3. Quyết định PM (chế độ auto)**

- **Xác nhận ios-dev: bàn tay của gợi ý `first` chỉ chạm; gợi ý `again` chạm rồi kéo** (`PlayHintState.Line.handDrags`). Lý do:
  - Đúng chữ D2 và Quyết định 6: câu không nói kéo thì bàn tay không diễn kéo. Ghi chú T5 của content-editor ("bàn tay giữ hai bước") viết trước khi biết bàn tay tách được theo câu.
  - Lần đầu, bé chỉ cần học một cách dễ nhất: chạm, rồi bấm dấu tích. Cách kéo vẫn được dạy ở `again`, bằng cả câu lẫn bàn tay.
  - Tốn một tham số, có unit test `handFollowsTheWords`.
- **Nhận hai câu `first` đã rút của content-editor** (bỏ trạng thái "nháp AI, chờ duyệt"; Duy vẫn có thể sửa chữ khi review):
  - `first.explorer`: "Tap a picture to see it bigger. Then tap the tick to pick it." · "Em chạm hình để xem to. Rồi bấm dấu tích để chọn." Mỗi vế 7 từ.
  - `first.discoverer`: "Tap a picture to see it up close. Then tap the tick button to pick it." · "Em chạm hình để xem rõ. Rồi bấm nút có dấu tích để chọn." Mỗi vế 8 từ.
  - Hai câu `again` giữ như bảng của content-editor.
- **Nhận các quyết định 2–5 của ios-dev:** khoá cả header; ô kệ vẫn là `Button`; món trên khay theo luật chạm sạch; chưa đo xong thì `hold`. Quyết định 1 đã thay bằng T4.
- **Nhận, không sửa** (nhỏ, tester ghi không chặn):
  - nút bị khoá vẫn lún `.paperPress`;
  - tắt app rồi mở lại lượt dở thì nút Chọn có thể nhún thêm một lần;
  - hình bay từ nút Chọn bắt đầu ở cỡ ×0,7 (designer xem khi Duy thử).

**4. Duy thử trên iPhone (bản Release, Reduce Motion tắt)**

1. **Hai ngón:** một ngón kéo một hình, ngón khác hoặc lòng bàn tay chạm ô khác hay món trên khay. Mong đợi: không mở xem to, không có món nào rời khay.
2. **Kéo ngay**, bài *Đồng bằng và ruộng lúa* (Explorer):
   - đặt ngón lên hình rồi kéo thẳng lên khay, không giữ: món vào khay;
   - kéo ngang rồi thả trong kệ: không mở xem to;
   - cho biết cảm giác có còn "khó xài" không.
3. **Nút Chọn:** chạm một hình rồi bấm Chọn. Mong đợi:
   - tờ tắt rồi hình mới bay vào khay;
   - lần đầu mở xem to trong bài, nút nhún một lần.
4. **Món sai:** bài *Bắc Cực*, chim cánh cụt, bấm Chọn. Mong đợi: tờ tắt, ô kệ báo sai, nghe lời "has_limited", khay vẫn 0/3.
5. **Gợi ý mới:** lần đầu vào màn Chơi sau khi cài, dùng hồ sơ đã thấy gợi ý cũ. Mong đợi:
   - nghe câu mới một lần, bàn tay chỉ chạm;
   - nghe rõ tiếng Việt "dấu tích", "chọn";
   - bài sau không hiện lại.
6. **Vuốt nhanh** nhiều lần trên kệ rồi chạm một ô: ô vẫn mở xem to (T6).
7. **Trang phải cuộn**, bài *Khủng long là gì* (Discoverer): vuốt dọc thì trang cuộn; giữ một chút rồi kéo thì nhấc hình.
8. **VoiceOver:**
   - trong tờ, vuốt qua: ảnh → Nghe tên → Chọn → Đóng;
   - chạm đúp Chọn: nghe lời nhắn mới, tiêu điểm về ô kệ;
   - làm lại với chim cánh cụt: nghe "has_limited".
   - Nếu tiện: bật Giảm chuyển động, bấm Chọn. Món vào khay ngay, không bay, nút không nhún.

iPad, iPhone 16e, Pro Max: ghi vào danh sách máy thật của Duy (`docs/tasks.md` mục 5), không chặn ticket.

**5. Việc còn mở**

- **[agent] Phiên chính:**
  - chạy lại toàn bộ unit một lần trên iPhone 16 (lần gần nhất chỉ chạy LessonPlayerTests);
  - cài bản Release lên iPhone của Duy.
- **[Duy]** Thử theo mục 4. Duy commit: code `apps/ios` (gồm `PlayTouchGate.swift` mới), `Localizable.xcstrings`, `content/ui-voice/strings.json`, clip ui-voice, ticket và `docs/`.
- **[Duy] không chặn:** nút "Bỏ chọn" trong tờ (PM đề xuất không); bỏ hẳn kéo thả (PM đề xuất giữ tới khi thử với trẻ).
- **[agent] designer, sau khi Duy thử:**
  - thêm nút Chọn vào `x59-zoom`, `d59-zoom`, `x59-ipad`;
  - sửa `x59-hint` theo câu `first` mới, bàn tay chỉ chạm;
  - xem cỡ ×0,7 lúc hình bắt đầu bay.
- SK-059, SK-071 đã ghi luật SK-073 (27/11). SK-071 thêm luật bàn tay khớp câu.

## Phiên chính: tên trong tờ xem to bị trắng ở chế độ tối (Duy 27/11)

- Duy thử máy thật: tên món trên tờ xem to màu trắng, trùng nền giấy. Nguyên nhân: `Text` tên trong `PlayZoom.swift` không đặt màu nên lấy `.primary` của hệ thống (trắng khi iPhone bật chế độ tối), còn tờ giấy `surfacePaper` luôn sáng.
- Sửa: tên đặt `Tokens.Role.textPrimary`. Thêm `UIUserInterfaceStyle = Light` vào `apps/ios/ScienceKids/Info.plist`: thiết kế style E chỉ có token sáng, không có giao diện tối, nên ghim cả app ở chế độ sáng để chữ nào thiếu màu cũng không bị trắng.
- Kiểm: iPhone 16 đặt appearance dark, chạy một lần `testSK073PickButtonFillsTheTray` và `testSK073DragNeverOpensTheBigView` (pass); ảnh tờ xem to cho thấy tên màu tối. Lần chạy đầu của test thứ nhất fail vì dữ liệu lượt dở còn lại trên simulator từ lần chạy trước (app mở lại ở Học, bỏ qua Khởi động) — cùng kiểu T1; xoá app khỏi simulator rồi chạy lại thì pass. Đề xuất ios-dev: `-SKResetProfile` nên xoá cả lượt dở `in_progress/`, để test không phụ thuộc lần chạy trước.
