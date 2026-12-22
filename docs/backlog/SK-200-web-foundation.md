# SK-200 · Nền tảng web: khung app, tokens, chữ, nội dung

Trạng thái: done (22/12, tester PASS có điều kiện, 10 mục đã sửa) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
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
- [x] Máy có gói đã build: `cd apps/web && npm install && npm run dev` rồi mở `http://localhost:3000/` không lỗi console.
- [x] `build-content` ra đúng **33 chủ đề, 228 bài: 64 / 97 / 67**; chạy lần hai không đổi file nào; `git status content/ tools/` không có thay đổi do ticket.
- [x] `index.json` dưới 300 KB; `credits.json` không lẫn vào file khác; không file nội dung nào trong `apps/web/public` hay trong git.
- [x] Mọi sha ảnh và âm thanh nhắc trong 228 bài đều có file ở `assets/` (script kiểm, 0 thiếu); một `.ogg` và một `.caf` tải qua cổng 4100 với `Range: bytes=0-99` trả 206.
- [x] `check:css`, `export-strings --check` thoát 0; sửa một token hoặc một chuỗi thì thoát khác 0. Test của `design-tokens` vẫn xanh.
- [x] `/dev/ui` hiện đủ mảnh ở ba nhóm tuổi, chữ Việt có dấu đúng font, nút Explorer cao ít nhất 72 px; bật giảm chuyển động thì không có animation.
- [x] `/lesson?id=<bài bất kỳ>` nhảy được tới mọi bước của một bài Explorer, một Discoverer, một Scientist bằng component giữ chỗ.
- [x] `npm run build` ra `out/`, `npm run preview` mở được; `typecheck` và `npm test` xanh.
- [x] Không có yêu cầu mạng nào ra ngoài `localhost` khi chạy (tab Network hoặc Playwright).

## Phụ thuộc
A, B: không. C: cần SK-201. Mở khoá: SK-203 → SK-211.

## Quyết định đã ghi
- (22/12, phiên chính) Next.js xuất tĩnh, CSS Modules, nội dung tách khỏi app, `.ogg` + đường lui `.caf`.
- (22/12, pm) Route dùng query thay vì `/lesson/[id]`: xuất tĩnh với route động buộc build lại app mỗi lần thêm bài.
- (22/12, pm) File JSON của bài giữ nguyên bài trong gói và để bảng `assets` bên cạnh, không viết lại nội dung bài: cùng một JSON cho iOS, web, CMS.
- (22/12, dev) Phiên bản: Next 16.5.3, React 19.3, TypeScript 5.9 (Next cần API JS của TypeScript; bản 7 chưa có). Turbopack chạy được với gói `file:` khi `turbopack.root` là gốc repo, không cần webpack.
- (22/12, dev) `.content/assets` dùng **hardlink** (đường lui là chép): `fs.copyFile` với `COPYFILE_FICLONE` trên macOS + Node 24 chép thật (khoảng 1 GB), `FICLONE_FORCE` trả ENOSYS. Đo: 99.781 file, lần đầu 22 s, đĩa tăng khoảng 105 MB (32 MB là JSON); lần hai 2–3 s. Rủi ro: công cụ nào ghi đè tại chỗ file nguồn thì asset đổi theo; SK-209 nên kiểm hash trước khi đưa lên.
- (22/12, dev) `/dev/*` là file `page.debug.tsx`; chỉ thành route khi `NEXT_PUBLIC_SK_DEBUG=1`.
- (22/12, dev) Đặt `SK_DIST_DIR` thì `next build` xuất vào thư mục đó (không phải `out/`), và Next dùng `tsconfig.dist<thư mục>.json` sinh ra (gitignore) để không ghi thêm vào `tsconfig.json` đã khoá. Tắt `agentRules` và `agentUpgrade` để Next không tự sinh `AGENTS.md` trong repo. `next dev` chỉ nghe `localhost`.
- (22/12, dev) `index.ui_voice[khoá][ngôn ngữ]` có thêm `sha` để engine gắn clip vào câu giao diện.
- (22/12, dev) `/` gọi `features/nav`; `/cards`, `/badges`, `/words` gọi `features/collection` (`tab`).

### Hợp đồng (khoá sau ticket này)
- `features/lesson/registry.ts`: khác bản phác trong ticket ở ba điểm. `dispatch(action)` **trả về state mới** (để đọc `sortMoveUtterance` ngay sau nước đi); `LessonContext` thêm `speechContext`, `topic` và `registry` (renderer gọi renderer khác qua `ctx.registry`, không import registry); gộp bằng `lessonRegistry()` gọi lúc dùng để tránh vòng import. Mỗi feature `export const register: Registration` trong `register.ts`.
- `audio/types.ts`: thêm `configure({languageMode, autoRead})`, `addSources`, `speaking`, `autoRead`; `onEnd` trả `SpeechEnd` của engine. Bản câm "đọc xong" ngay.
- `progress/types.ts`: dữ liệu theo `childId`; có cờ đã xem gợi ý Chơi (`playHintSeen`/`markPlayHintSeen`) và thí nghiệm để dành (`savedExperiments`/`setExperimentSaved`, ứng với `experimentMark`).
- Chỗ cắm bản thật: `createSpeech` (`audio/index.ts`, SK-204), `createProgressStore` (`progress/index.ts`, SK-203); một bản mỗi trang qua `src/services.tsx` (`useSpeech`, `useProgressStore`, `useReducedMotion`), thuộc danh sách khoá.
- `&step=`: `learn`, `play`, `experiment`, `open_response`, `recap`, `reward`, `warmup[:n]`, `quiz[:n]`; `n` đếm từ 0 như engine. Chỉ đọc khi debug.
- Trang `/lesson` hiện là bản tạm (SK-204 viết lại): nút "Sau" dùng `advance` khi `canAdvance`, còn lại nhảy bằng `startAt`; chưa có tiếng, chưa có khoá nghe.

## Kết quả kiểm (dev, 22/12)
| Việc | Kết quả |
| --- | --- |
| `npm run typecheck`; `npm test` | xanh; 14/14 |
| `npx playwright test e2e/200` (Chrome, tắt tiếng, cổng 3200) | 9/9 |
| `/dev/ui` 390, 834, 1280 (đã xem ảnh) | đủ ba nhóm, font Việt đúng, nút Explorer ≥ 72 px, ảnh lỗi ra chỗ trống giấy; giảm chuyển động: 0 animation |
| `/lesson` một bài mỗi nhóm tuổi | đi hết tới Thưởng, mở được từng bước bằng `&step=`, 0 lỗi console |
| 228 bài: zod + `createSession` | 0 lỗi, 0 phần bị bỏ qua |
| `build-content` | 33 chủ đề, 228 bài (64/97/67); lần hai 0 liên kết, 0 JSON; `--verify` 0 thiếu; `index.json` 73.770 byte |
| Range qua cổng 4100 | `.ogg`, `.caf` trả 206, đúng MIME |
| `check:css`, `check:strings` | exit 0; sửa một màu hoặc một chuỗi (bản sao) thì exit 1, nêu tên |
| `design-tokens` `npm test`, `check:swift` | 17/17; khớp |
| `npm run build`, `preview` (không debug) | được; mọi route 200, `/dev/ui` 404, không yêu cầu ra ngoài `localhost` |
| `npm run dev` không debug | 0 lỗi console ở `/`, `/home`, `/lesson` |

Chưa kiểm: cổng 3000 (kiểm ở 3200); Safari, Firefox; `npm install` trên máy chưa từng cài `packages/content-schema`.

## Câu hỏi còn mở
Turbopack với gói `file:` nằm ngoài `apps/web`: cần đặt thư mục gốc là repo; nếu vướng thì dev chọn webpack và ghi lại.

## Thảo luận

- (22/12, tester) **Kết quả đợt 0: tiêu chí nghiệm thu 9/9 đạt; hợp đồng CHƯA nên khoá** cho tới khi xử lý các mục dưới. Không có lỗi làm hỏng app.
  - Đã chạy: bản chép sạch `npm install` (exit 0) + `npm run dev` cổng 3000, 11 đường dẫn, không yêu cầu ra ngoài localhost (console chỉ có cảnh báo đúng ý của mã bài sai và trang 404); `build` + `typecheck` + `npm test` 14/14 trên bản sạch; `preview` `/dev/ui` 404, `&step=` bị bỏ qua khi không debug; `build-content` 2 lần "liên kết 0, ghi 0 JSON", 175.209 file nguồn không đổi size/mtime/inode, `--verify` 0 thiếu, đếm lại độc lập 228 bài (64/97/67), 0 sha thiếu; `index.json` 75.960 byte; `.ogg`, `.caf` trả 206; `check:strings` bản sửa một chuỗi exit 1; design-tokens 17/17, `check:css`, `check:swift` khớp; `e2e/200` 9/9; `e2e/208` 14 bài (mọi block Học, Chơi, dạng câu, ba nhóm, mọi bước bằng `&step=`) 0 lỗi console; Tab 42/42 nút thật, có tên, vòng focus đúng token; rê chuột nhấc 2.
  - Hardlink: đường dùng mặc định không có chỗ nào ghi đè file nguồn (chép đè khi hai bên cùng inode cũng không làm hỏng). Riêng `--out` trỏ vào thư mục nguồn thì **xoá file nguồn** (thử trên dữ liệu giả với `--out <content>/.build/pack`) → góp ý: từ chối `--out` nằm trong `content/`.
  - **Sửa trước khi khoá** (→ phiên chính giao dev; → pm với mục 5, 6):
    1. `package.json` không có `fake-indexeddb`: tiêu chí "test đơn vị cho ProgressStore (lưu, nâng phiên bản, IndexedDB bị chặn)" của SK-203 không chạy được bằng `node --test`, và không ai được `npm install`, không thêm được trang thử trong `src/app`.
    2. `registry.ts` không nói ai đọc câu mở bước và ai vẽ nút đi tiếp. Vỏ bài hiện gọi `addSources`/`autoplay` ở effect cha (`features/lesson/index.tsx:161,164`), chạy SAU effect của renderer con: renderer tự đọc lúc mở (gợi ý Chơi lần đầu của SK-206) sẽ bị đè, và chạy trước khi có nguồn clip. Cần ghi quy ước (cả chuyện `/home`, `/topic` gọi `speech.unlock()` trong cú bấm vào bài).
    3. `registry.ts`: `learn.motion_scene` chỉ nhận `{block, ctx}`, không có chỗ cho nút sang trang mà spec 1.2 đặt trong cột phải của cảnh (nút đó thuộc bộ lật trang của SK-204). Đề xuất thêm `footer?: ReactNode`, hoặc ghi rõ cảnh và pager chia chỗ thế nào.
    4. `audio/types.ts:21`: `speaking` là getter, không có sự kiện bắt đầu hay đổi, màn không vẽ lại được trạng thái "đang đọc" (iOS đổi màu nút loa, linh vật lắc: `PlayParts.swift:82`, `IPadParts.swift:365`). Đề xuất `subscribe(listener)`.
    5. SK-210 tiêu chí "ý đã đánh dấu còn sau khi tải lại" không đạt được: engine không lưu `openChecked` và đặt `open_response_points = 0` khi mở lại (`session.ts:237`, giống iOS). Sửa tiêu chí, hoặc thêm trường vào `AttemptProgress` ngay bây giờ.
    6. SK-204 tiêu chí "tải lại... đúng trang": trang "Từ mới" (và trang cảnh, trang Đọc) không được lưu; tải lại ở "Từ mới" về trang nhóm cuối (4/5). Sửa tiêu chí hoặc lưu thêm. Test ghi nhận cả 5 và 6: `apps/web/e2e/208/contract.spec.ts` (`test.fail`).
    7. `content/gate.tsx:43` (khoá) chỉ in `gate.child_hint`, không phát clip như `SK-202-web-strings.md` mục 4.
    8. `web.browser.*` (trang trình duyệt cũ, `noscript`) chưa ticket nào nhận, mà `src/app/layout.tsx` sẽ khoá.
  - **Lỗi nhỏ** (→ dev): ô đã chấm đúng/chưa đúng khi có focus đổi mẩu lá tre/giấy lõm thành vàng hoè, vì `styles/base.css:33-34` đè `ui.module.css:141-142` (các ô này có `aria-pressed="true"`). Tái hiện: `/dev/ui`, Tab tới "Lá cây (Đúng)". Cả hai file nên sửa trước khi khoá.
  - Góp ý: chú thích `progress/types.ts:12` ghi tên avatar `ArtAvatarOwl`, tên thật `AvatarCa`… (iOS lưu id `ca`), nên chốt lưu dạng nào. axe báo `label-content-name-mismatch` ở nút "VI" (`/dev/ui`): nhãn truyền vào nên chứa chữ "VI".
  - Chưa kiểm: Safari, Firefox, iPad/điện thoại thật, tiếng thật (bản câm), máy chưa có cache npm, cỡ 820 cho các bước bài, phóng 200%.
- (22/12, dev) Đã sửa 8 mục và 2 lỗi nhỏ của tester, thêm nền giấy (theo chốt của phiên chính):
  - `package.json` thêm `fake-indexeddb` và `sharp` (sinh nền giấy); rà SK-203 → SK-211 không thấy cần gói nào khác (axe đã có `axe-core`).
  - Bước bài: hook `useOpeningSpeech(ctx, utterance, pageKey)` ở `features/lesson/use-opening-speech.ts` (**file khoá mới**); `undefined` là chờ, `null` là im. Vỏ bài tạm chỉ vẽ đầu trang, nạp `addSources` trước khi vẽ renderer; nút Trước/Sau nay do component giữ chỗ vẽ. Kiểm dưới StrictMode: mỗi trang gọi `autoplay` đúng một lần.
  - `learn.*` nhận `footer?: ReactNode` (`LearnProps`). `Speech.subscribe` và `useSpeechState()`. `/topic` gọi `speech.unlock()` trong cú bấm vào bài.
  - Màn lỗi và không tìm thấy có nút nghe `gate.child_hint` (chỉ hiện khi tải được clip và chữ của clip khớp).
  - Trang trình duyệt cũ và `noscript` ở `app/unsupported.tsx`; kiểm `fetch`, `Promise.allSettled`, `structuredClone`, `Object.hasOwn`, `Array.at`, `Intl.PluralRules`, CSS `translate`, regex lookbehind.
  - Chữ dùng chung `web.*` chuyển từ `features/lesson/strings.json` sang `src/i18n/web.json` (khoá).
  - `build-content --out` từ chối đường dẫn trong `content/`, `tools/`, `apps/ios` và thư mục `--content`. Ô đã chấm giữ màu khi focus. Avatar lưu id như iOS (`ca`…). Nút "VI" có nhãn bắt đầu bằng "VI".
  - Kết quả: `typecheck` xanh, `npm test` 17/17, `e2e/200` + `e2e/208` 34/34 (hai `test.fail` của `208/contract.spec.ts` vẫn đúng là "chưa đạt" theo tiêu chí cũ; pm đã sửa tiêu chí SK-204, SK-210 nên tester có thể xoá).
- (22/12, dev SK-206) Hai đề xuất cho tệp khoá, không chặn: (1) khoá `web.play.keys.*`, `web.play.a11y.*` chưa có trong `src/i18n/web.json`, đang nằm ở `features/play/strings.json`; (2) header bài chưa có chỗ cho thẻ "+10 XP" của Chơi như canvas, đang đặt ở góc bóng thoại.
