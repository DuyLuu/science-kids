# SK-207 · Web: Thưởng, Thẻ, Huy hiệu, Từ vựng

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 5; spec SK-202; SK-022, SK-035, SK-086; Duy giao 22/12

## Mục tiêu
Xong bài bé thấy sao, thẻ mới và chuỗi ngày, rồi xem lại bộ thẻ, huy hiệu và từ vựng đã học.

## Phạm vi
**Được sửa:** `apps/web/src/features/{reward,collection}/**`, test của phần đó.

| Màn | Tham chiếu iOS | Canvas |
| --- | --- | --- |
| Thưởng | `RewardStep.swift`, `ExplorerRewardStep.swift` | `{Explorer,Discoverer,Scientist}-Reward`, `iPad-Reward-*` |
| Thẻ | `Collection/CardsTab.swift` | `Discoverer-Cards`, `iPad-Collection-*` |
| Huy hiệu | `Collection/{BadgesTab,StreakWeek}.swift` | `Discoverer-Badges` |
| Từ vựng | `Collection/{WordsTab,WordMemoryStore}.swift` | `Discoverer-Words` |

- **Thưởng:** sao theo `computeStars`, XP theo `computeLessonXP` (Explorer không hiện XP hay số câu đúng), thẻ sưu tầm lật được, chuỗi ngày, giấy vụn một lần, nút "Bài tiếp theo" / "Về hành trình" / "Xem bộ thẻ". Đóng tab ở Tổng kết thì bài vẫn đã được tính.
- **Thẻ:** một bộ mỗi chủ đề, thẻ có được khi xong bài, thẻ chưa có úp xuống ghi bài nào cho.
- **Huy hiệu:** sao, tuần này, sáu mạch, vòng tiến độ theo chủ đề đã xong.
- **Từ vựng:** bộ từ theo bài đã học, thẻ lật có hình, nghe EN/VI, đánh dấu đã nhớ.
- Mọi con số lấy từ `ProgressStore` và `lesson-engine`, cùng nguồn với chip ở Trang chủ.

## Ngoài phạm vi
Thử thách tuần, thẻ hiếm, xếp hạng, hộp quà ngẫu nhiên, chia sẻ ra ngoài, đồng bộ.

## Tiêu chí nghiệm thu
- [ ] Làm trọn một bài mỗi nhóm tuổi: sao trên Thưởng, Trang chủ và Huy hiệu bằng nhau; làm lại bài kém hơn không làm giảm sao.
- [ ] Explorer: Thưởng không có XP, không có số câu đúng.
- [ ] Thẻ của bài vừa xong mở được, lật hai mặt bằng chuột, chạm và phím Enter; thẻ chưa có không lộ tên hay hình.
- [ ] Chuỗi ngày: test với đồng hồ giả qua 3 ngày, một ngày nghỉ, qua nửa đêm giờ máy; khớp `computeStreak`.
- [ ] Đánh dấu đã nhớ còn sau khi tải lại trang.
- [ ] Giấy vụn chỉ ở Thưởng, một lần, và không có khi giảm chuyển động.
- [ ] Ba cỡ màn không cuộn ngang; đi hết ba tab bằng bàn phím; axe không báo lỗi nghiêm trọng.

## Phụ thuộc
SK-201, SK-203 (kho tiến độ, điều hướng), SK-204 (khung bài, âm thanh), SK-205 (Tổng kết).

## Quyết định đã ghi
(chưa có)

## Câu hỏi còn mở
Không.

## Thảo luận
