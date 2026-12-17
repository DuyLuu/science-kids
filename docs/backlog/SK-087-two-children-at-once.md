# SK-087 · Hai bé dùng cùng lúc

Trạng thái: todo · **Sau release v1 (Duy 30/11)** · Ngày: 2026-11-30 · Phụ trách: pm · Tester: tester
Nguồn: Duy 30/11; `prd.md` mục 6.

## Câu hỏi
Hai bé trong một nhà muốn chơi cùng lúc thì app hỗ trợ thế nào: luân phiên trên một máy, hai máy cùng một tài khoản phụ huynh, hay chế độ chơi chung trên một màn? Mỗi bé giữ nhóm tuổi, level và tiến độ riêng.

## Hiện trạng (PRD mục 6)
- 1 tài khoản phụ huynh, nhiều hồ sơ con; bé chọn hồ sơ khi mở app; mỗi hồ sơ có nhóm tuổi, chế độ ngôn ngữ, tiến độ riêng; tiến độ khoá theo `child_profile_id`.
- Khách (free): 1 hồ sơ, tiến độ theo thiết bị. Premium: nhiều hồ sơ (số tối đa còn mở), đồng bộ nhiều máy.
- Chưa nói gì về hai hồ sơ hoạt động cùng lúc trên hai máy, hay chơi chung một màn.

## Ghi chú
Không nghiên cứu phương án lúc này (Duy 30/11). Mở lại sau release v1.

**17/12/2026 (pm): Duy mở lại một phần.** Phương án "hai máy cùng một tài khoản phụ huynh, mỗi máy một hồ sơ" và "đổi hồ sơ trên một máy" làm ở [SK-182](SK-182-parent-account-two-profiles.md): khách 1 hồ sơ, tài khoản phụ huynh miễn phí 2 hồ sơ. Ticket này chỉ còn phương án 3 **chơi chung trên một màn**, vẫn để sau release v1.
