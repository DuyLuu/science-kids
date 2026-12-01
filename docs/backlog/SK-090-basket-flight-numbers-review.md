# SK-090 · Designer duyệt số đo đường bay vào giỏ

Trạng thái: review (designer xong 01/12; ios-dev đã sửa hai dòng Thảo luận; tester đối chiếu vòng 3 01/12: ĐẠT) · Ngày: 2026-12-01 · Phụ trách: designer · Tester: tester (đối chiếu code với spec) · PM nghiệm thu
Nguồn: commit `0696bc3` (ios-dev đặt số đo khi làm "một cung, không nhảy đĩa"); SK-071 (Explorer một giỏ), SK-079 (giỏ Discoverer), SK-073 (nút Chọn ở màn phóng to); spec chuyển động trong `design/play-ui/project/`.

## Mục tiêu
Số đo đường bay thẻ vào giỏ do ios-dev đặt khi code được designer duyệt và ghi thành spec, để lần sau sửa có một nguồn.

## Số đo đang có trong app (ios-dev, `0696bc3`)
- Cung bay: đỉnh cao **22 %** khoảng cách, tối đa **56 pt**.
- Nảy khi đáp: scale **1.04**.
- Thời lượng: **340 ms** (bay), **260 ms** (về chỗ / nảy).
- Giảm chuyển động: không bay, không nảy.

## Phạm vi
- Đọc code đường bay trong `apps/ios` (tìm theo các số trên) và spec chuyển động hiện có trên canvas.
- Duyệt từng số: giữ, hoặc đổi kèm lý do (hợp style E, bé 5–7 theo kịp mắt, không quá chậm khi xếp 6–8 thẻ).
- Ghi kết quả vào mục "Spec đường bay vào giỏ (SK-090)" ở **SK-071** và **SK-079** (cùng một bảng), và vào file spec chuyển động trên canvas nếu có.
- Nếu đổi số: ghi đề xuất vào "Thảo luận" → ios-dev (designer không sửa `apps/ios`).

## Ngoài phạm vi
Sửa code; đường bay của màn khác.

## Tiêu chí nghiệm thu
- [x] Bảng số đo (cung, nảy, hai thời lượng, đường cong easing, Giảm chuyển động) có cột "app hiện tại" và "spec duyệt", ghi ở SK-071 và SK-079 giống nhau. — tester 01/12: hai phần thêm vào hai ticket **giống hệt từng ký tự** (`diff` phần thêm của `git diff` hai file: không lệch dòng nào).
- [x] Mỗi số khác app có lý do và dòng Thảo luận → ios-dev. — hai số đổi (bay khi chạm regular 420 ms; đĩa đến bằng đường bay không `pop`) đều có cột lý do và dòng Thảo luận (1), (2).
- [x] Tester đối chiếu: số trong code = cột "spec duyệt" (sau khi ios-dev sửa nếu có). — xem "Đối chiếu tester vòng 3".

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Song song SK-089.

## Kết quả designer (01/12)
- Đọc code `0696bc3`: `PlayDragMetrics` (`PlayDragParts.swift`), `FlightPath`, `BasketNod`, `SortStep.fly`, `OneBasketSortStep.flyIn`, `discShift` của hai màn. Canvas không có file spec chuyển động riêng; token `motion` chỉ có preset (`lay`, `pop`…), không có đường bay.
- Bảng "Spec đường bay vào giỏ (SK-090)" ghi ở cuối SK-071 và SK-079 (giống hệt), ghi chú canvas `explorerOneBasketRules` và ghi chú màn Discoverer-Play-Sort trong `canvas.json` thêm một dòng tóm tắt trỏ về bảng.
- **Giữ:** cung 22 %, tối đa 56 pt; easing `(0.45, 0, 0.25, 1)`; bay khi thả 260 ms; nảy 1,04 neo đáy, 300 ms; đĩa nhường chỗ 240 ms; trượt về 280 ms; Giảm chuyển động như app.
- **Đổi (2):** bay khi chạm trên iPad regular 420 ms (iPhone giữ 340 ms); đĩa đến bằng đường bay hiện ngay, không `pop`. Xem Thảo luận.
- Sửa ghi chép ticket: "260 ms về chỗ / nảy" không đúng code. 260 ms là bay khi thả; nảy 300 ms; trượt về 280 ms.
- Chưa chắc: lỗi "đáp hai lần" do `pop` là đọc từ code, chưa xem trên máy (không được mở simulator). Không kiểm được `SpringKeyframe` có lún dưới 1 không.

## Đối chiếu tester vòng 3 (01/12)

Đối chiếu lại sau bản sửa L5 của ios-dev. Diff chưa commit; bảng ở SK-071/SK-079 là cột "Spec duyệt".

| Thông số | Spec duyệt | Code hôm nay | |
| --- | --- | --- | --- |
| Hình đường bay | một cung bậc hai, khống chế giữa, trên đầu cao hơn | `FlightPath.control/point` (`PlayDragParts.swift:94-105`) | khớp |
| Độ cao cung | 22 %, tối đa 56 pt | `flightArc 0.22`, `flightArcMost 56` (`:52-53`) | khớp |
| Bay khi chạm | 340 ms compact, 420 ms regular | `flightCompact 0.34`, `flightRegular 0.42`, `flight(isRegular:)` (`:40-46`); dùng ở `SortStep.swift:694`, `OneBasketSortStep.swift:593` | khớp; unit `BasketFlightTests/tapFlightIsLongerOnRegularWidth` xanh (trong 256 test LessonPlayerTests) |
| Bay khi thả | 260 ms mọi cỡ | `flightFromDrop 0.26`, không phân cỡ | khớp |
| Đường cong | `timingCurve(0.45, 0, 0.25, 1)` | `flightAnimation` (`:59-61`) | khớp |
| Cỡ / nghiêng khi bay | 1 hoặc 1,08 / 0,7 → cỡ đĩa; −3° → 0° | `liftScale 1.08`, `overTrayScale 0.7`, `liftTilt -3`, `landScale` | khớp |
| Đĩa nhường chỗ | 240 ms ease-in-out | `SortBasketLook.discShift 0.24`, `OneBasketMetrics.discShift 0.24` | khớp |
| Đĩa đến bằng đường bay | hiện ngay, không `pop`; `pop` chỉ cho nhánh thiếu khung | `DiscArrival(flew:)` (`SortBasket.swift:350-360`), dùng ở `SortBasket.swift:50` và `OneBasketSortStep.swift:1075`; `flownIn` chỉ được chèn trong `fly`/`flyIn` | khớp; probe `lesson.play.sort.flown` xanh cho 4 thẻ (`SK089DeviceGapsUITests`, iPhone 16 + iPad) và cho cả đường thả lẫn đường chạm trên màn một giỏ (`SK071OneBasketUITests/testDragAndMotion`) |
| Nảy giỏ | 1,04 neo đáy | `basketNod 1.04`, `anchor: .bottom` | khớp |
| Thời lượng nảy, **về đúng 1** | 300 ms: lên 120 ms, về 180 ms, kết thúc ở 1 | `basketNodDuration 0.3`; `CubicKeyframe(1.04, 0.12)` + **`CubicKeyframe(1, 0.18)`** (`PlayDragParts.swift:123-126`) | **khớp** — vòng 2 `SpringKeyframe` đóng băng ở 1,0136; nay `SK089DeviceGapsUITests` khẳng định khung giỏ trùng trước/sau ±0,5 pt (`minX`, `minY`, `width`, `maxY`) 4 thẻ liên tiếp, xanh trên iPhone 16 **và** iPad |
| Trượt về chỗ | 280 ms, `timingCurve(0.2, 0.8, 0.2, 1)` | `slideBack 0.28`, `SortStep.swift:932` | khớp |
| Giảm chuyển động | không bay, không nảy, không dịch, không `pop` | `KeyframeMotion` trả `.identity` khi `reduced`, `BasketNod` bỏ qua, các nhánh `if reduced { answer… }` | khớp; `SK071RealLessonUITests/testReduceMotionIsImmediate` và `SK079…/testDiscovererBaskets` xanh |

**Kết luận SK-090: ĐẠT** — mọi số trong code = cột "Spec duyệt", kể cả hai số đổi; "nảy về đúng 1" nay có bằng chứng từ test trên hai máy.

Chưa đo được (không chặn): giữa đoạn về, `CubicKeyframe` để SwiftUI tự tính vận tốc nên **có thể lún nhẹ dưới 1 trong vài khung hình** rồi kết thúc đúng 1 — XCUITest chỉ đo được giá trị cuối, không đo được giữa đường. Mắt thường khó thấy ở biên độ ≤ 0,04; nếu designer muốn chắc thì cần quay video khung hình (vòng này không quay).

## Thảo luận
- **designer 01/12 → ios-dev (1): bay khi chạm trên iPad.** `PlayDragMetrics.flight` = 0.34 với compact, **0.42** với regular width (`horizontalSizeClass == .regular`), cả `SortStep` và `OneBasketSortStep`. `flightFromDrop` giữ 0.26 mọi cỡ. Lý do: đường kệ → giỏ trên iPad ~550–700 pt, 340 ms là ~2 pt/ms trung bình, đỉnh gần gấp đôi, bé 5–7 lại thấy "nhảy".
- **designer 01/12 → ios-dev (2): bỏ `pop` của đĩa đến bằng đường bay.** `SortBasketFace.discs` (`SortBasket.swift`, `.motion(Tokens.Motion.Preset.pop)`) và `OneBasketFace.discs` (`OneBasketSortStep.swift` ~dòng 1055): khi đĩa mới là thẻ vừa bay vào thì hiện ngay đúng cỡ, không `pop`. Giữ `pop` khi thẻ vào giỏ không qua cú bay (nhánh thiếu khung). Lý do: thẻ bay đã co về cỡ đĩa; `pop` bắt đầu từ 0,4 nên đĩa co rồi nở lần nữa, thành "đáp hai lần". Đánh dấu đáp đã đủ với nảy giỏ và vòng lá tre 0,9 s. Nếu trên máy không thấy hiện tượng này thì báo lại, designer bỏ dòng đổi.
- Tester đối chiếu sau khi ios-dev sửa: số trong code = cột "Spec duyệt" của bảng ở SK-071/SK-079; nhìn lúc nảy giỏ không lún dưới 1.
