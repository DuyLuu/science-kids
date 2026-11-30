# Checklist cho Duy: review Explorer trên máy thật

Ngày: 2026-11-30 · PM · Bản app **0.3.0 (build 2)** · Gói nội dung **`68a72d33ba4c`** (`min_app_version` 0.3.0) · Kế hoạch: `docs/explorer-device-plan.md`

## 0. Cài lên máy (Duy làm, đang chặn)

App **chưa cài được** lên "iPhone Luu" (iPhone 13 Pro Max, `BDC8A870-4C2F-5BF5-8F29-A4F9FC8199B1`). Máy đã kết nối và pair. Lỗi ký nguyên văn:

```
ScienceKids.xcodeproj: error: Signing for "ScienceKids" requires a development team. Select a development team in the Signing & Capabilities editor. (in target 'ScienceKids' from project 'ScienceKids')
```

`DEVELOPMENT_TEAM` đang trống trong `apps/ios/Config/Base.xcconfig` và `Local.xcconfig`. Agent không tự đặt team. Bản cài ngày 27/11 ký bằng team `QR744Y44FV`; profile wildcard trên Mac **hết hạn 5/12/2026**.

Chọn một trong hai:
- **(a) Để agent cài:** thêm dòng `DEVELOPMENT_TEAM = <Team ID>` vào `apps/ios/Config/Local.xcconfig`, mở khoá máy, rồi bảo phiên chính "cài tiếp". ios-dev build Release, `xcrun devicectl device install app`, `process launch`.
- **(b) Tự build trong Xcode:** `cd apps/ios && ./bootstrap.sh` → mở `ScienceKids.xcodeproj` → target ScienceKids → Signing & Capabilities → chọn Team → Edit Scheme → Run → Build Configuration: Release → chọn iPhone Luu → ⌘R. Gói 910 MB nên bước cài mất vài phút.

## 1. Kiểm chung (làm một lần)

- [ ] Mở app, chọn hồ sơ Explorer, giọng **Cả hai** (đổi sang English, Tiếng Việt ở vài bài).
- [ ] **Ô Đúng/Sai mới: ngón cái lên / ngón cái xuống** (Duy 30/11). Câu Đúng/Sai đầu tiên của bài có câu hướng dẫn đọc to "Đúng thì chạm ngón tay cái chỉ lên, sai thì chạm ngón tay cái chỉ xuống." Đĩa ô Sai màu đỏ son: nếu thấy như "cấm" thì phương án thay là màu chàm.
- [ ] **Gợi ý tự động (SK-084):** sai lần 1 → lựa chọn đúng nhún nhẹ; hết lượt → bàn tay chỉ vào lựa chọn đúng (góc phải dưới, không che ngón cái); đứng im 8 s → gợi ý. Ô Đúng/Sai bậc 2 không bị thanh mũi tên che.
- [ ] **Giảm chuyển động** (Cài đặt → Trợ năng → Chuyển động): không nảy, không bay; gợi ý vẫn có (bàn tay đứng yên).
- [ ] **VoiceOver:** ô Đúng/Sai đọc "Đúng"/"Sai"; lựa chọn có hình đọc tả hình trước; giỏ và bảng ráp không lộ đáp án ("Đặt vào ô đang sáng").
- [ ] iPad (nếu có): giỏ và bảng ráp vừa một màn.

## 2. Theo chủ đề (mỗi chủ đề thử ít nhất bài ghi đậm)

| # | Chủ đề | Bài nên thử | Xem gì |
| --- | --- | --- | --- |
| 1 | Gọi tên và nhóm động vật | **01**, **04**, **08** | 01 giỏ 3 giỏ từng giỏ một (giữ 3 giỏ theo QĐ 29/11); 04 **ráp vòng đời ếch** `cycle` (trứng ếch đặt sẵn); 08 bài chốt 3 giỏ Chim · Cá · Thân mềm |
| 2 | Sinh vật sống ở đâu? | 02, **07** | 07 bài chốt mới: 3 giỏ Ao · Biển · Trong đống lá khô, 6 thẻ |
| 3 | Chuỗi thức ăn | **03**, **04** | 03 **ráp hàng** lúa → chuột → cú; 04 bài chốt 3 giỏ |
| 4 | Những nơi sống trên Trái Đất | 03, 08 | 03 giỏ có thêm cuốn chiếu; 08 câu mới "A buffalo is a wild animal." |
| 5 | Thời tiết và các mùa | 02, **05**, **06** | 02 giỏ Spring ảnh mới; 05 **vòng năm** (Tết đặt sẵn); 06 **vòng bốn mùa** |
| 6 | Cơ thể của em | 02, **06** | 02 giỏ "For bending" ảnh mới; 06 bài chốt Nghe · Ngửi · Nếm |
| 7 | Cây quanh em | **01**, 02, 05, **07** | 01 **ráp hàng** hạt → giá → cây đậu con ("Mung beans"); 02 thẻ mầm khoai tây trong tối; 05 câu "Eggs come from plants."; 07 bài chốt Hoa · Quả · Hạt |
| 8 | Lớn lên | **01**, **05**, 06 | 01 **vòng đời chó**; 05 **vòng đời cây 5 ô** (bảng lớn nhất, kiểm vừa màn, ô đủ to); 06 bài chốt |
| 9 | Núi, sông và biển | 04, 05 | 04 giỏ "River" ảnh mới; 05 nhãn thẻ "White sand", "Round rocks" |
| 10 | Bầu trời ngày và đêm | **03**, 04, **06** | 03 **ráp hàng** bình minh → trưa → đèn đường; 04 giỏ trăng (ảnh giỏ cùng vật với thẻ, giữ có lý do); 06 bài chốt ảnh thật |

Mỗi bài: Học → Chơi → Quiz → Tổng kết. Ghi lại chỗ khó hiểu, chữ/tiếng sai, ảnh lạ.

Bảng ráp hình Explorer (`arrange_board`, từng ô một): ô sáng lần lượt; chạm thẻ đúng → vào ô, ô kế sáng; chạm sai → thẻ nảy về và nghe gợi ý; sai hai lần trong một ô → thẻ đúng sáng; không có nút Xong; xong → câu khen, mũi tên sang Quiz. Explorer không có XP.

## 3. Nghe clip tiếng Việt máy đánh dấu

- Danh sách: `content/.build/tts/vi-asr-flags-explorer.md` (ngoài git; 335 clip Explorer còn cờ, **25 clip mới** xếp đầu, có đường dẫn clip). Phần lớn là chữ máy nghe sai dù đọc đúng (lập loè, nòng nọc, trâu/nghé, gập, vây/vảy, cáo fennec, Ò ó o).
- Hai clip mới đáng nghe nhất: "Em nhìn xem, nó có vây và có vảy không?" (*Gọi tên*); câu hướng dẫn Đúng/Sai mới (không có cờ, nhưng là câu mới).
- 26 clip VI cũ của lượt 28–29/11 vẫn chờ nghe (`docs/overnight-2026-11-29.md` mục 9).

## 4. Ảnh

- Explorer: **mọi hình đã có ảnh** (thiếu 0). 7 ảnh mới 29–30/11 (Commons/Openverse, PD/CC0/CC BY, có credit): nụ sen, lá sen tròn (`[CẦN KIỂM]` sen hay súng), lá ngô, sâu bướm cải, cây sồi ra lá non, bạn nhỏ ngồi xổm, mầm khoai tây trong hầm.
- Còn nhỏ/lệch: `image_small` 49, lệch khung 30 (27 là thẻ từ vựng cũ; 3 hình vẽ bình minh/trưa/tối ở *Bầu trời* 03 câu 4 đang vuông trong khung 5:2).
- Duy quyết có tìm thêm không: ảnh trăng tròn/lưỡi liềm nền trơn (*Bầu trời* 04), lá li ti không dáng lông chim (*Cây quanh em* 06).
- Không làm: bản đồ Việt Nam có Hoàng Sa, Trường Sa (Duy chọn nguồn).

## 5. `[CẦN KIỂM]` còn lại ở Explorer (~800 dòng)

Không xoá cờ khi chưa có người kiểm. Đã đổi nhãn 88 dòng có nguồn hoặc kiến thức phổ thông ("Đã kiểm E2 (…)").
- Có nguồn đã dẫn, chỉ cần đổi nhãn: ~226 (#1–#5: 118, #6–#10: 108).
- Số liệu: ~134 (nhiều nhất `thoi-tiet-va-cac-mua/_topic.md`, `noi-song-tren-trai-dat/_topic.md`).
- Tên loài: ~85. An toàn: ~36. Khác (cách nói, tên tiếng Việt, đối chiếu CT GDPT 2018): ~316.
- Cần chuyên gia trước: `chuoi-thuc-an/03:441` ("cây không ăn"), `noi-song-tren-trai-dat/_topic.md:367` (cách viết tên tiếng Việt), `goi-ten-va-nhom-dong-vat/_topic.md:188` (CT GDPT 2018), 14 dòng an toàn ở #1–#5 (danh sách ở SK-082 "E2 #1–#5").

## 6. PM chốt thay Duy, Duy xem lại khi review

1. Câu gợi ý Discoverer bị cắt: "Cả hai" chỉ in EN, giọng đọc cả hai (Discoverer tạm dừng, chưa xem trên máy).
2. Explorer sai lần 1 ở bảng ráp: tự đọc gợi ý (bé chưa đọc chữ).
3. Câu quiz `arrange_board` chưa dùng ở Explorer (đợt 2).
4. *Thời tiết và thiên tai* (Discoverer): vá Quiz trong lô `fact`, không soạn lại trước mốc 16/1.
5. Ô Đúng/Sai bậc 2: bàn tay nằm trong góc ô (`.fitted`) thay vì thò ra ngoài.
6. Câu hướng dẫn Đúng/Sai: app đọc to ở câu Đúng/Sai đầu tiên mỗi bài (trước chỉ hiện chữ).
7. Thẻ Na ở Tổng kết khi có người nói vẫn là mặt Na gật/lắc; chỗ không có người nói đổi sang ngón cái.
