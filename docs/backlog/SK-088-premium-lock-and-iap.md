# SK-088 · Khoá nội dung Premium và mua trong app (IAP)

Trạng thái: chờ Duy (pm 13/12: kể cả phần kỹ thuật; chờ `cho-duy.md` mục 3, nhất là câu (f) RevenueCat hay tự làm; lý do ở `docs/autopilot.md` P4 dòng 28) · Ghi cũ: todo (sau P2 Explorer → máy thật; giá, phạm vi gói, thời điểm bật: **Duy quyết**) · Ngày: 2026-11-30 · Phụ trách: pm (phương án), designer (màn khoá, cổng phụ huynh), dev (`billing_entitlements`, webhook/Edge Function, Storage RLS), ios-dev (StoreKit 2, màn) · Tester: tester (pgTAP RLS, luồng mua sandbox)
Nguồn: Duy 30/11; `prd.md` mục 5 (Freemium unlock, tạm tắt từ 9/11/2026), mục 6 (bốn quy tắc, bảng Khách/Premium, luồng chính, câu hỏi mở dòng 115–121); `technical-plan.md` B5 (`billing_entitlements`, RLS chỉ `service_role` ghi), B6 (`get_entitlement()`, `billing-webhook`, bucket `content-premium` + Storage RLS), mục so sánh RevenueCat / tự làm (dòng ~656–659), sprint S6; canvas Discoverer màn 6 (Nhờ bố mẹ mở khoá), 7 (Đăng ký phụ huynh), 17 (Góc phụ huynh, tab Hồ sơ và gói); App Store Review Guidelines 1.3 (Kids Category), 3.1.1 (IAP), 4.8 (Sign in with Apple).

## Mục tiêu
Khi Duy bật gói trả phí: bé chạm nội dung Premium thì gặp màn khoá thân thiện, bố mẹ qua cổng phụ huynh, đăng ký, mua bằng App Store; quyền Premium gắn tài khoản phụ huynh, xác minh ở server, khôi phục được, đúng luật app trẻ em.

## Hiện trạng (30/11)
- Gói trả phí **tạm tắt từ 9/11/2026**: bản test mở toàn bộ, không có cổng; chủ đề miễn phí "chọn sau".
- Kế hoạch đã có: `billing_entitlements` (app chỉ SELECT, webhook ghi), `get_entitlement()`, `billing-webhook`, Storage RLS cho bucket `content-premium`, đề xuất RevenueCat bọc StoreKit 2/Play Billing (chưa chốt). Chưa có code.
- App: chưa có màn khoá, cổng phụ huynh, StoreKit (cần ios-dev xác nhận).

## Phương án A · Nội dung nào khoá (Duy quyết)
| | Mô tả | Ưu | Nhược |
| --- | --- | --- | --- |
| A1 | Chủ đề đầu mỗi nhóm free (đề xuất cũ trước 9/11) | Rõ, ít | Free mỏng (Explorer 1/10 chủ đề) |
| A2 | Một số chủ đề free theo nhóm (ví dụ 2–3, gồm pilot đầu) | Cân bằng thử/trả | Phải chọn tay, ghi ở danh mục |
| A3 | Mọi chủ đề free bài 1–2, bài sau khoá | Bé thử mọi chủ đề | Trái "không khoá bài" (PRD 9/11), màn khoá xuất hiện nhiều |
| A4 | Nội dung free; Premium = nhiều hồ sơ + đồng bộ + báo cáo | Không khoá bài học của trẻ | Ít lý do trả tiền |

## Phương án B · Kỹ thuật mua và xác minh
| | Mô tả | Ưu | Nhược |
| --- | --- | --- | --- |
| B1 | RevenueCat (StoreKit 2 + Play Billing), webhook → `billing-webhook` | Nhanh, khôi phục, dùng chung iOS/Android | Bên thứ ba nhận định danh phụ huynh (không phải trẻ); phí theo doanh thu |
| B2 | Tự làm: StoreKit 2 + App Store Server API / Notifications v2 trong Edge Function; Android sau | Không phụ thuộc bên thứ ba | 2–3 tuần làm + bảo trì; Android làm lại |

**Khuyến nghị PM (kỹ thuật):** B2 cho iOS nếu bật gói trước Android và đội có thời gian; B1 nếu bật cùng lúc Android. Nội dung khoá: A2 hoặc A4 — **Duy quyết**.

## Phạm vi khi làm (sau khi Duy chốt)
- Màn khoá (bé): không giá, không nút mua; "Nhờ bố mẹ mở khoá" → cổng phụ huynh (câu đố người lớn hoặc PIN) → màn 7 đăng ký → chọn gói → StoreKit 2. Cổng phụ huynh **trước** mọi màn mua và mọi link ra ngoài (Kids Category 1.3).
- `entitlements` gắn `owner_id` phụ huynh; app đọc `get_entitlement()`; nội dung Premium tải qua Storage RLS; giới hạn số hồ sơ kiểm ở server.
- Khôi phục mua (nút ở Góc phụ huynh); Family Sharing (bật/tắt cho sản phẩm, Duy quyết); hết hạn/grace/hoàn tiền → trạng thái theo `billing_entitlements.status`.
- Không quảng cáo, không SDK theo dõi; không thu dữ liệu trẻ khi mua.

## Tiêu chí nghiệm thu (khi làm)
- [ ] Sandbox: khách chạm chủ đề khoá → màn khoá → cổng phụ huynh → đăng ký → mua → `billing_entitlements.status = active` (do server ghi) → nội dung mở, không cần khởi động lại.
- [ ] Khôi phục mua trên máy mới sau đăng nhập → Premium.
- [ ] pgTAP: app không ghi được `billing_entitlements`; tài khoản không Premium không đọc được object `content-premium`; tạo hồ sơ thứ 2 không Premium → `error_code = profile_limit`.
- [ ] Không màn mua nào tới được mà không qua cổng phụ huynh (UI test).
- [ ] Hết hạn: theo quyết định PRD dòng 116.
- [ ] *(pm 17/12, từ [SK-185](SK-185-parent-report.md))* Thay thân `public.has_premium(p_user_id)` (SK-185 để tạm `false`) bằng đọc `billing_entitlements.status IN ('active','grace')`. pgTAP: `app_config.parent_report_gate = "premium"`, tài khoản có Premium gọi `get_parent_report` → `success`; hết hạn → `premium_required`. Chỉ đổi cờ sang `premium` trên production sau khi mua và khôi phục mua chạy thật (`cho-duy.md` 22d).

## Câu hỏi cho Duy (dừng, không tự chốt)
1. Khi nào bật gói trả phí (bản test, hết beta, lên store)? Trong lúc tắt có giữ giới hạn 1 hồ sơ cho khách không? (PRD dòng 121)
2. Nội dung khoá: A1, A2, A3 hay A4? Nếu A2: chủ đề nào free mỗi nhóm.
3. Giá tháng/năm, có dùng thử miễn phí không.
4. Số hồ sơ tối đa của Premium (dòng 115); hết hạn khi có ≥ 2 hồ sơ (dòng 116); có mức "đã đăng ký không Premium" (dòng 117).
5. Family Sharing bật hay tắt.
6. RevenueCat (B1) hay tự làm (B2).
