# SK-200 · Nền tảng web: khung app, tokens, chữ, nội dung

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 4, 5, 9; `technical-plan.md` B3, B4.3, B7.5; Duy giao 22/12

## Mục tiêu
Một lệnh `npm run dev` mở được bản web trên máy, đọc được cả 228 bài, và mọi file dùng chung có sẵn để các ticket sau làm song song mà không sửa chung file.

## Phạm vi
**Được sửa:** `apps/web/**` (mới), `packages/design-tokens/scripts/export-css.mjs` + test + `package.json` + README của gói đó, `.gitignore` (dòng cho web). Không sửa gì khác.

### A. Khung và tokens
- Next.js App Router + TypeScript strict, `output: 'export'`, `trailingSlash: true`, `distDir` lấy từ `SK_DIST_DIR`. Dùng `packages/content-schema` và `packages/lesson-engine` bằng `file:` + `transpilePackages`; repo không có `package.json` gốc và **không thêm** (tránh đụng `tools/content-cli`).
- Cài sẵn mọi gói mà các ticket sau cần (sau đợt 0 `package.json` khoá): `@playwright/test`, `axe-core`; `playwright.config.ts` dùng `channel: 'chrome'`, headless, `--mute-audio`, đọc `PORT`; test của mỗi ticket nằm ở `src/features/<tên>/` hoặc `e2e/<số ticket>/`. Không tải trình duyệt.
- `export-css.mjs`: `tokens.json` → `apps/web/src/styles/tokens.css` (biến `--sk-…` cho mọi token màu, chữ, bán kính, bóng, vùng chạm, layout, motion). Có `npm run export:css`, `check:css`, test như bản Swift. Nhóm tuổi đổi bằng thuộc tính `data-age` trên phần tử gốc.
- Font tự host từ `apps/ios/ScienceKids/Resources/Fonts` (Phudu 500/700/900 bằng trục `wght`, Be Vietnam Pro 400/600/700). Kèm `OFL.txt`. Phudu chỉ có chữ hoa, xem README của thư mục font.
- `src/ui/`: bản web của các mảnh trong `SKKit/Sources/DesignSystem/Components` và `Paper`: khung giấy, thẻ giấy, nút hai lớp, nút icon, nút nghe, nút nghe tiếng thứ hai, thẻ lựa chọn, dải tiến độ, tag, triện, tờ trượt từ dưới, hình nội dung (khung giữ tỉ lệ, `alt` theo ngôn ngữ, chỗ trống khi ảnh lỗi). Bộ motion CSS theo tokens, tắt khi `prefers-reduced-motion`.
- Trang thử `/dev/ui` bày mọi mảnh ở ba nhóm tuổi. Các trang `/dev/*` chỉ có khi `NEXT_PUBLIC_SK_DEBUG=1`.

### B. Chữ và nội dung
- `scripts/export-strings.mjs`: `Localizable.xcstrings` → `src/i18n/generated/strings.json` (882 khoá EN/VI, tham số `%@`/`%lld` và số nhiều đổi sang dạng web), có `--check`. `src/i18n`: `t(key, params)`, `spoken(value, languageMode)`; gộp thêm `features/<tên>/strings.json` (SK-200 tạo sẵn file rỗng cho mọi feature) để ticket sau thêm khoá không sửa file chung.
- `scripts/sync-art.mjs`: mascot, avatar, hình chủ đề, icon từ `Assets.xcassets/Art` vào thư mục sinh ra (gitignore), không chép tay.
- `scripts/build-content.mjs`, **chỉ đọc** `content/.build/pack`, `content/.audio-opus/index.json`, `content/.build/ui-voice`, `content/syllabus.json`; ghi `apps/web/.content/` (gitignore):

```
v1/index.json              content_version, rules (theo nhóm tuổi), strands, ui_voice, nhóm tuổi → chủ đề (thứ tự syllabus) → bài (id, số, tên, ảnh bìa, phút)
v1/topics/<key>.json       chủ đề, từ vựng, thẻ sưu tầm, danh sách bài (đủ cho Chủ đề, Thẻ, Từ vựng)
v1/lessons/<lesson_id>.json  { lesson: <đúng JSON trong gói>, topic: {…}, assets: { <sha>: {kind:'image', w, h, path} | {kind:'audio', ms, ogg, caf} } }
v1/credits.json            ảnh có credit, chỉ các ảnh được bài đang phát hành dùng
v1/ui-voice/*  ·  assets/<sha>.<webp|ogg|caf>   clone/hardlink, không chép nội dung
```
  Loại mọi chủ đề và bài `archived` hoặc `sensitive` (như `ContentLibrary.swift`), và chủ đề không có trong `syllabus.json`. Thiếu clip hay ảnh thì dừng, in danh sách.
- `scripts/serve-content.mjs`: server tĩnh nhỏ cổng 4100, hỗ trợ Range, CORS, MIME đúng cho `.ogg`, `.caf`, `.webp`.
- `src/content/`: hàm đọc danh mục, chủ đề, bài, credits theo `NEXT_PUBLIC_CONTENT_BASE_URL`; kiểm bài bằng zod của `content-schema` khi `NEXT_PUBLIC_SK_DEBUG=1`; trạng thái đang tải, lỗi mạng, không tìm thấy.
- `npm run dev` chạy cả hai server (kiểm có `.content`, thiếu thì build); `npm run build`, `npm run preview` (phục vụ `out/`), `npm test`, `npm run typecheck`. README ngắn.

### C. Hợp đồng và trang bài tối thiểu (sau SK-201)
- Mọi route ở `web-plan.md` mục 5 có file trong `src/app`, mỗi file chỉ gọi một component `features/<tên>/index.tsx`; SK-200 tạo component giữ chỗ.
- `src/features/lesson/registry.ts` gộp `register.ts` của từng feature (`learn`, `quiz`, `play`, `scientist`, `scene`, `reward`), tạo sẵn dạng rỗng:

```ts
learn:  { [type in LearnBlock['type']]?: FC<{ block; ctx: LessonContext }> }
play:   { [type in PlayBlock['type']]?:  FC<{ block; ctx: LessonContext }> }
question: FC<{ phase: 'warmup'|'quiz'; index; item: QuizItem; ctx }>          // khung câu hỏi, SK-205
questionBody: { [format in QuizItem['format']]?: FC<{ item; status: QuestionStatus; disabled: boolean; onTry(t: Try): void; ctx }> }
steps:  { experiment?, open_response?, recap?, reward?: FC<{ ctx: LessonContext }> }
```
  `LessonContext` = `{ session, dispatch, speech, assets, ageGroup, languageMode, voiceMode, reducedMotion, exit() }`; `session`, `dispatch`, `Try`, `QuestionStatus` lấy từ `packages/lesson-engine`.
- `src/audio/types.ts`: `Utterance {id, clips}`, `Speech { unlocked, unlock(), play(u), playSecond(u), autoplay(u), stop(), preload(clips), onEnd(cb) }` + bản câm để chạy tạm. Bản thật ở SK-204.
- `src/progress/types.ts`: `ProgressStore` (hồ sơ, bài dở, lượt đã xong, từ đã nhớ, cài đặt, xoá hết, `subscribe`) + bản trong bộ nhớ. Bản thật ở SK-203.
- `/lesson?id=` tạm: tải bài, tạo phiên học, hiện bước hiện tại qua registry với nút Trước/Sau trần. Ở chế độ debug nhận `&step=learn`, `&step=play`, `&step=quiz:2`… để nhảy thẳng tới một bước; SK-204 phải giữ tham số này cho test.

## Ngoài phạm vi
Màn thật (SK-203 trở đi), hosting (SK-209), sửa `tools/content-cli` hay dạng gói, service worker.

## Tiêu chí nghiệm thu
- [ ] Máy có gói đã build: `cd apps/web && npm install && npm run dev` rồi mở `http://localhost:3000/` không lỗi console.
- [ ] `build-content` ra đúng **33 chủ đề, 228 bài: 64 / 97 / 67**; chạy lần hai không đổi file nào; `git status content/ tools/` không có thay đổi do ticket.
- [ ] `index.json` dưới 300 KB; `credits.json` không lẫn vào file khác; không file nội dung nào trong `apps/web/public` hay trong git.
- [ ] Mọi sha ảnh và âm thanh nhắc trong 228 bài đều có file ở `assets/` (script kiểm, 0 thiếu); một `.ogg` và một `.caf` tải qua cổng 4100 với `Range: bytes=0-99` trả 206.
- [ ] `check:css`, `export-strings --check` thoát 0; sửa một token hoặc một chuỗi thì thoát khác 0. Test của `design-tokens` vẫn xanh.
- [ ] `/dev/ui` hiện đủ mảnh ở ba nhóm tuổi, chữ Việt có dấu đúng font, nút Explorer cao ít nhất 72 px; bật giảm chuyển động thì không có animation.
- [ ] `/lesson?id=<bài bất kỳ>` nhảy được tới mọi bước của một bài Explorer, một Discoverer, một Scientist bằng component giữ chỗ.
- [ ] `npm run build` ra `out/`, `npm run preview` mở được; `typecheck` và `npm test` xanh.
- [ ] Không có yêu cầu mạng nào ra ngoài `localhost` khi chạy (tab Network hoặc Playwright).

## Phụ thuộc
A, B: không. C: cần SK-201. Mở khoá: SK-203 → SK-211.

## Quyết định đã ghi
- (22/12, phiên chính) Next.js xuất tĩnh, CSS Modules, nội dung tách khỏi app, `.ogg` + đường lui `.caf`.
- (22/12, pm) Route dùng query thay vì `/lesson/[id]`: xuất tĩnh với route động buộc build lại app mỗi lần thêm bài.
- (22/12, pm) File JSON của bài giữ nguyên bài trong gói và để bảng `assets` bên cạnh, không viết lại nội dung bài: cùng một JSON cho iOS, web, CMS.

## Câu hỏi còn mở
Turbopack với gói `file:` nằm ngoài `apps/web`: cần đặt thư mục gốc là repo; nếu vướng thì dev chọn webpack và ghi lại.

## Thảo luận
