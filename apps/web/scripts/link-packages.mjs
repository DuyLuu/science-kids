#!/usr/bin/env node
// postinstall: the `file:` packages are symlinks, so their own dependencies (zod for
// content-schema) must be installed inside them. Does nothing when they already are.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REPO_DIR, WEB_DIR } from './lib/paths.mjs';

const web = JSON.parse(readFileSync(join(WEB_DIR, 'package.json'), 'utf8'));
for (const spec of Object.values(web.dependencies ?? {})) {
  if (!spec.startsWith('file:')) continue;
  const dir = join(WEB_DIR, spec.slice('file:'.length));
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const missing = Object.keys(pkg.dependencies ?? {}).filter((name) => !existsSync(join(dir, 'node_modules', name)));
  if (!missing.length) continue;
  console.log(`link-packages: cài ${missing.join(', ')} cho ${dir.slice(REPO_DIR.length + 1)}`);
  execFileSync('npm', ['ci', '--omit=dev', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: dir, stdio: 'inherit' });
}
