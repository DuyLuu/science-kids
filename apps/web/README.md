# @science-kids/web

Bản web của Science Kids (kế hoạch: `docs/web-plan.md`, ticket SK-200 trở đi). Next.js xuất tĩnh, không server; nội dung tách khỏi app. Node 24, npm.

```sh
npm install
npm run dev          # http://localhost:3000 + server nội dung http://localhost:4100
npm run build        # out/ (đặt SK_DIST_DIR thì ra thư mục đó)
npm run preview      # phục vụ bản đã build + nội dung
npm test             # node:test
npm run typecheck
npm run test:e2e     # Playwright với Google Chrome của máy, tắt tiếng
```

`npm run dev` cần `content/.build/pack`, `content/.audio-opus`, `content/.build/ui-voice` đã có (do `tools/content-cli` tạo); thiếu `.content/` thì tự chạy `npm run content`. Gói đổi thì chạy lại `npm run content`.

| Biến | Ý nghĩa |
| --- | --- |
| `PORT` | cổng web (3000). Chạy song song: `32<số ticket>` |
| `SK_DIST_DIR` | thư mục build riêng, ví dụ `.next-204` |
| `SK_CONTENT_PORT` | cổng nội dung (4100), đang chạy thì dùng lại |
| `NEXT_PUBLIC_CONTENT_BASE_URL` | nơi app đọc nội dung |
| `NEXT_PUBLIC_SK_DEBUG=1` | bật `/dev/*`, `&step=`, kiểm bài bằng zod |

Sinh file (được commit): `npm run strings` (từ `Localizable.xcstrings`), `npm run art`, `npm run texture` (nền giấy `src/styles/paper.webp` từ token `illustration.background_*`), và `npm run export:css` trong `packages/design-tokens`. Kiểm: `npm run check:strings`; `npm run check:css` chạy trong `packages/design-tokens`.

## Kiểm toàn bộ (SK-208)

Mỗi lúc một server preview. `--output` riêng để Playwright không xoá kết quả cũ trong `test-results/`.

```sh
# 1. Quét mọi bước của 228 bài (khoảng 30 phút), bản xuất có cờ debug
SK_DIST_DIR=.next-208 NEXT_PUBLIC_SK_DEBUG=1 npm run build && PORT=3208 SK_DIST_DIR=.next-208 npm run preview
SK_SWEEP=1 PORT=3208 npx playwright test e2e/208/sweep-all.spec.ts --workers=1 --output=test-results/208-tmp   # SK_SWEEP_ONLY=<đầu id> để quét một bài

# 2. Chín lượt trọn luồng (khoảng 10 phút), bản xuất như người dùng nhận
SK_DIST_DIR=.next-208r npm run build && PORT=3209 SK_DIST_DIR=.next-208r npm run preview
PORT=3209 npx playwright test e2e/208/full-lesson.spec.ts --workers=1 --output=test-results/208-tmp

# 3. So điểm, sao, XP, thứ tự lựa chọn với engine Swift (không cần simulator)
e2e/208/ios/build.sh /tmp/sk208-ios
node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk
node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk --records test-results/208-full
```

Phần B (kết quả ghi vào `test-results/208-b/`):

```sh
# Bản không debug ở 3209: bàn phím, giảm chuyển động, riêng tư, số nền
PORT=3209 npx playwright test e2e/208/journeys.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3209 npx playwright test e2e/208/baseline.spec.ts --workers=1 --output=test-results/208-tmp   # khoảng 12 phút
# Bản debug ở 3208 (tắt 3209 trước): axe và chữ 200%, mạng và lưu trữ, việc cũ để lại
PORT=3208 npx playwright test e2e/208/a11y.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/network.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/leftovers.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/round2.spec.ts --workers=1 --output=test-results/208-tmp      # giữ Enter, chuyển trang, máy hẹp (khoảng 25 phút)
PORT=3208 npx playwright test e2e/195 e2e/211 --workers=1 --output=test-results/208-tmp                 # chín cảnh động; `195/labels` đo nhãn ở 7 cỡ màn (khoảng 16 phút)
```

## Chỗ cắm của các ticket

| Việc | File |
| --- | --- |
| Màn của một route | `src/features/<tên>/index.tsx` |
| Chữ mới | `src/features/<tên>/strings.json`, dạng `{"khoá": {"en": "…", "vi": "…"}}`, tham số `{0}` |
| Renderer trong bài | `src/features/<tên>/register.ts` (hợp đồng ở `features/lesson/registry.ts`) |
| Âm thanh thật | `createSpeech` trong `src/audio/index.ts` (hợp đồng `audio/types.ts`) |
| Lưu thật | `createProgressStore` trong `src/progress/index.ts` (hợp đồng `progress/types.ts`) |

Trong một bài: vỏ bài vẽ đầu trang và chọn renderer; renderer của bước tự đọc lúc mở bằng `useOpeningSpeech` (`features/lesson/use-opening-speech.ts`) và tự vẽ nút đi tiếp (đầu `registry.ts`).

Khoá sau SK-200: `registry.ts`, `use-opening-speech.ts`, `audio/types.ts`, `progress/types.ts`, `src/content/*`, `src/i18n/*`, `src/ui/*`, `src/services.tsx`, `src/app/**`, `package.json`, `next.config.ts`.

Trong màn: màu, chữ, bóng lấy từ biến `--sk-…` (`styles/tokens.css`), lớp chữ `sk-type-*`; mảnh giấy ở `src/ui`; chuyển động đặt trong `@media (prefers-reduced-motion: no-preference)`. Đặt `data-age` để đổi cỡ vùng chạm và bo góc (`PaperFrame age=…`).
