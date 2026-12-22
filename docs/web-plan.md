# Bản web Science Kids · kế hoạch

Ngày: 22/12/2026 · PM · Duy giao 22/12: "từ content idea của bản app hiện tại, làm cho t 1 bản web. planning rồi tạo task cho team agent chạy."
Hàng đợi: [autopilot.md](autopilot.md) mục "Hàng đợi web" · Việc chờ Duy: [cho-duy.md](cho-duy.md) mục 23 · Ticket SK-200 → SK-211.

## 1. Mục tiêu

Bé mở trình duyệt trên laptop, tablet hoặc điện thoại là học được trọn 228 bài đang có trong app iOS: cùng nội dung, cùng luật sao, cùng giọng đọc, cùng style E. Phụ huynh không cần cài gì, bé không cần tài khoản.

## 2. Phạm vi v1

**Có:** hồ sơ một bé (tên, avatar, lớp, giọng đọc) lưu trên trình duyệt; hành trình 3 nhóm tuổi, 33 chủ đề, 228 bài (Explorer 64, Discoverer 97, Scientist 67), không khoá bài; trọn luồng bài Khởi động → Học/Đọc → Chơi → Thí nghiệm → Quiz → Câu hỏi mở → Tổng kết → Thưởng; giọng đọc EN, VI hoặc cả hai; sao, XP, chuỗi ngày, Thẻ, Huy hiệu, Từ vựng; Cài đặt; Nguồn hình; chuột, bàn phím và cảm ứng.

**Không có ở v1:** tài khoản và đồng bộ với app, Góc phụ huynh và báo cáo, giới hạn phút, hồ sơ thứ hai, Premium, học không mạng/PWA, trang giới thiệu cho Google tìm, analytics, CMS, soạn hay sửa nội dung.

## 3. Khác app iOS chỗ nào

| | iOS | Web v1 |
| --- | --- | --- |
| Tiếng tự phát | Phát ngay khi mở màn | Trình duyệt chặn tới khi bé chạm: mỗi lần mở bài có một nút bắt đầu, sau đó tự đọc như iOS |
| Trình đọc màn hình | Biết VoiceOver bật nên tắt tự đọc | Không dò được: có công tắc "Tự đọc" trong Cài đặt |
| Kéo thả | Kéo hoặc chạm | Kéo, chạm-chọn, hoặc bàn phím |
| Lưu tiến độ | File trên máy, đồng bộ Supabase | Chỉ trên trình duyệt đó; xoá dữ liệu web là mất |
| Tải nội dung | Gói theo chủ đề, dùng được khi mất mạng | Tải từng bài khi mở, cần mạng |
| Chiều cao màn | Từ 667 pt | Laptop có thể chỉ còn khoảng 640 px, nên layout ngang phải chịu được màn thấp |

Hành vi còn lại (thứ tự bước, số lượt thử, gợi ý, nghe hết mới sang trang, Explorer không hiện điểm) **giống iOS**; khác ở đâu thì ghi vào "Quyết định đã ghi" của ticket.

## 4. Kiến trúc

```
content/.build/pack + .audio-opus + ui-voice      (chỉ đọc)
        │  apps/web/scripts/build-content.mjs
        ▼
apps/web/.content/  (gitignore) ── serve-content.mjs ở máy · R2 khi lên mạng
        │  fetch qua NEXT_PUBLIC_CONTENT_BASE_URL
        ▼
apps/web  (Next.js App Router, xuất tĩnh) ──► packages/lesson-engine ──► packages/content-schema
        ▲                                     (chấm điểm, sao, phiên học)   (kiểu + zod)
packages/design-tokens ─ export-css.mjs → tokens.css
```

| Đã chốt | Lý do |
| --- | --- |
| `apps/web`: Next.js + TypeScript, `output: 'export'`, không server | Khớp B3, dùng lại bộ render cho xem trước bài ở CMS (B8.2), đặt được ở mọi hosting tĩnh |
| Chủ đề và bài đi bằng query (`/lesson?id=`), không sinh trang tĩnh cho từng bài | Đổi nội dung không phải build lại app; app và nội dung lên mạng riêng |
| `packages/lesson-engine`: TS thuần, không I/O; gồm **cả máy trạng thái phiên học** | Các ticket màn hình làm song song trên cùng một phiên học; chạy đủ 236 ca vector chung nên điểm và sao khớp iOS |
| CSS Modules + biến CSS từ tokens; không Tailwind, không thư viện UI | Style E là hình giấy cắt riêng, thư viện có sẵn chỉ thêm việc gỡ |
| Nội dung tách khỏi app, không chép vào `public/`; JSON theo từng bài | `manifest.json` 17 MB và khoảng 55.000 file asset không hợp để đi cùng app |
| Audio `.ogg` có sẵn ở `.audio-opus`, đường lui `.caf` cho Safari cũ | Chrome, Firefox không phát CAF; hai bản cùng dữ liệu Opus nên không phải chuyển mã |
| Hồ sơ và tiến độ ở IndexedDB, tên trường như `AttemptProgress`/`AttemptRecord` của iOS | Về sau đẩy thẳng lên `submit_attempts` được |
| Không cookie bên thứ ba, không analytics, font tự host, `noindex` tới khi Duy quyết | Người dùng là trẻ dưới 13 |
| UI test bằng Playwright với Google Chrome có sẵn, tắt tiếng | Không tải thêm trình duyệt |

## 5. Route

| Route | Màn | Ticket |
| --- | --- | --- |
| `/` | Có hồ sơ thì sang `/home`, chưa thì `/welcome` | SK-203 |
| `/welcome` | Chào mừng, hồ sơ của bé, giọng đọc | SK-203 |
| `/home` | Hành trình, thẻ Học tiếp, đổi nhóm tuổi | SK-203 |
| `/topic?key=` | Chủ đề và danh sách bài | SK-203 |
| `/lesson?id=` | Trọn luồng bài | SK-204, 205, 206, 207, 210, 211 |
| `/cards`, `/badges`, `/words` | Thẻ, Huy hiệu, Từ vựng | SK-207 |
| `/settings`, `/credits` | Cài đặt, Nguồn hình | SK-203 |

## 6. Từng dạng nội dung

| Bước | Dạng | Trên web | Ticket |
| --- | --- | --- | --- |
| Khởi động, Quiz | `single_choice`, `true_false`, `multi_choice`, `fill_blank_bank`, `order_sequence`, `picture_bar_chart` | Nút thật, chọn bằng phím số hoặc mũi tên + Enter; xếp thứ tự bằng chạm | SK-205 |
| Quiz | `arrange_board` (2 câu) | Dùng lại bảng của Chơi | SK-206 |
| Học | `explore_groups`, `word_list` | Sách tranh từng trang, nghe hết mới sang trang | SK-204 |
| Học | `motion_scene` (3 bài) | SVG/DOM theo đúng hợp đồng SK-188, thanh kéo là `input range` | SK-211 |
| Đọc | `read_passage` + `word_list` (Scientist) | Hình một bên, chữ một bên khi đủ rộng | SK-210 |
| Chơi | `sort_into_groups`, `arrange_board` | Kéo thả bằng Pointer Events + chạm-chọn + bàn phím | SK-206 |
| Sau Chơi, sau Quiz | `home_experiment`, `open_response` (Scientist) | Như iOS | SK-210 |

Dạng không có renderer thì bỏ bước đó và ghi log, không làm hỏng bài (như iOS). Bài hoặc chủ đề `archived` **hay `sensitive`** bị loại ngay ở script nội dung (iOS loại cả hai).

## 7. Layout

Ba cỡ, chi tiết ở SK-202: **điện thoại** dưới 744 px (theo canvas 390) · **tablet dọc** 744–1023 (theo iPad-Portrait) · **ngang** từ 1024 (theo iPad-Landscape, nội dung tối đa 1280, canh giữa). Màn ngang phải dùng được ở cửa sổ 1280 × 640. Vùng chạm giữ 72 / 56 / 48 px theo nhóm tuổi ở mọi cỡ.

## 8. Thứ tự chạy

| Đợt | Ticket chạy song song | Điều kiện để sang đợt sau |
| --- | --- | --- |
| 0 | [SK-200](backlog/SK-200-web-foundation.md) A, B (dev 1) · [SK-201](backlog/SK-201-lesson-engine-ts.md) (dev 2) · [SK-202](backlog/SK-202-web-layout-spec.md) (designer, content-editor) | SK-201 xong thì dev 1 làm SK-200 C (trang bài tối thiểu). Các file hợp đồng ở mục 9 khoá lại |
| 1 | [SK-203](backlog/SK-203-web-home-topic-progress.md) · [SK-204](backlog/SK-204-web-lesson-shell-audio-learn.md) · [SK-205](backlog/SK-205-web-questions-recap.md) · [SK-206](backlog/SK-206-web-play.md) | Mở một bài Explorer và một bài Discoverer, đi từ `/welcome` tới Tổng kết |
| 2 | [SK-207](backlog/SK-207-web-reward-collection.md) · [SK-210](backlog/SK-210-web-scientist-steps.md) · [SK-211](backlog/SK-211-web-motion-scene.md) | Cả ba nhóm tuổi chạy trọn luồng tới Thưởng |
| 3 | [SK-208](backlog/SK-208-web-full-check.md) (tester, dev sửa lỗi) | 228/228 bài mở được, luồng chính xanh ở ba cỡ |
| 4 | [SK-209](backlog/SK-209-web-release-prep.md) (dev, rồi chờ Duy) | Duy chọn hosting và mức công khai |

Mỗi đợt tester kiểm một lượt cho mọi ticket trong đợt, nhưng **commit riêng từng ticket** (`git commit -- <đường dẫn của ticket>`).

## 9. Luật chia vùng và thứ tự chạy

- **Duy chốt 22/12: chạy tuần tự, mỗi lúc một agent** (máy 16 GB, chạy song song làm máy lag và test đỏ oan). Bảng đợt ở mục 8 chỉ còn nghĩa là thứ tự phụ thuộc. Luật chia vùng dưới đây vẫn giữ.
- Mỗi ticket chỉ sửa thư mục của mình (ghi trong ticket). SK-200 tạo sẵn mọi file dùng chung, sau đợt 0 các file này **khoá**: `src/features/lesson/registry.ts`, `src/features/lesson/use-opening-speech.ts`, `src/audio/types.ts`, `src/progress/types.ts`, `src/services.tsx`, `src/content/*`, `src/i18n/*` (chữ `web.*` dùng chung ở `src/i18n/web.json`), `src/ui/*`, `src/styles/*`, `src/app/**`, `package.json`, `next.config`. Cần đổi thì ghi vào Thảo luận của SK-200, phiên chính giao một người sửa.
- **Ai làm gì trong một bước (chốt 22/12 sau lượt tester SK-200):** vỏ bài (SK-204) vẽ đầu trang, chọn renderer, nạp nguồn âm thanh xong rồi mới vẽ renderer. Renderer của bước **tự đọc lúc mở** bằng hook chung trong `features/lesson` và **tự vẽ nút đi tiếp** của mình; vỏ bài không đọc thay. Màn dẫn vào bài (`/home`, `/topic`) gọi `speech.unlock()` ngay trong cú bấm.
- Không ticket nào khác SK-200 chạy `npm install` thêm gói. Không ticket web nào sửa `tools/content-cli/`, `apps/ios/`, bài học trong `content/`, hay chạy `content-cli build`/`tts`. Hai ngoại lệ, đều ở SK-202: file chữ mới `content/ui/SK-202-web-strings.md` và `Tokens.swift` do script sinh lại khi thêm token.
- Mỗi agent chạy Next ở cổng và thư mục build riêng: `PORT=32<số ticket>` (SK-204 → 3204), `SK_DIST_DIR=.next-<số ticket>`. Server nội dung chung cổng 4100, đang chạy thì dùng lại.
- Test vector là của tester; thấy vector sai thì ghi vào ticket, không sửa.

## 10. Rủi ro

| Rủi ro | Cách xử lý |
| --- | --- |
| Safari có thể xoá dữ liệu web sau 7 ngày dùng trình duyệt mà không mở lại trang: bé mất sao | Gọi `navigator.storage.persist()`, nói rõ "tiến độ lưu trên trình duyệt này" ở Cài đặt; giải pháp thật là đồng bộ tài khoản (sau v1) |
| Engine TS lệch engine Swift | Chạy đủ 236 ca vector + vector xáo trộn thứ tự, đỏ là chặn |
| Nút bắt đầu bị bỏ qua khi bé mở thẳng link bài | Mọi đường vào `/lesson` đều qua nút bắt đầu nếu trang chưa có cử chỉ nào |
| Phiên khác đang đổi `content/rules.json` (SK-191) và build lại gói | Script nội dung đọc gói đã build, ghi `content_version` vào danh mục; đổi gói thì chạy lại script |
| Laptop thấp, chữ to 200% | Tiêu chí riêng ở SK-202 và SK-208 |

## 11. Việc của Duy (không chặn SK-200 → SK-208)

Hosting và domain, mở công khai hay chỉ thử nội bộ, chính sách quyền riêng tư cho bản web, lần đầu đưa nội dung lên dịch vụ ngoài. Lựa chọn và khuyến nghị ở `cho-duy.md` mục 23. Tới lúc đó bản web chạy trên máy: `cd apps/web && npm run dev`.

## 12. Sau v1 (chưa mở ticket)

Đăng nhập phụ huynh và đồng bộ với app iOS; báo cáo phụ huynh trên web; hồ sơ thứ hai; cài như app và học không mạng; xem trước bài trong CMS bằng cùng bộ render.
