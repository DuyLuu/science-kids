import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { WEB_DIR } from '../scripts/lib/paths.mjs';

test('the baked paper tile stays small', () => {
  const { size } = statSync(join(WEB_DIR, 'src/styles/paper.webp'));
  assert.ok(size > 1000 && size < 60_000, `${size} byte`);
});
