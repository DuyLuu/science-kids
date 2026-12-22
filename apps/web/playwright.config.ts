// UI tests with the Google Chrome of this machine (no browser download), muted.
// A ticket's tests live in src/features/<name>/ or e2e/<ticket number>/ as *.spec.ts
// (*.test.ts is node:test, `npm test`). PORT and SK_DIST_DIR keep agents apart (web-plan.md 9).
import { defineConfig } from '@playwright/test';

const port = Number(process.env.PORT ?? 3000);

export default defineConfig({
  testDir: '.',
  testMatch: ['src/features/**/*.spec.ts', 'e2e/**/*.spec.ts'],
  outputDir: 'test-results',
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome',
    headless: true,
    launchOptions: { args: ['--mute-audio'] },
  },
  webServer: {
    command: 'npm run dev',
    url: `http://localhost:${port}/`,
    reuseExistingServer: true,
    timeout: 180_000,
    env: { NEXT_PUBLIC_SK_DEBUG: '1', NEXT_TELEMETRY_DISABLED: '1' },
  },
});
