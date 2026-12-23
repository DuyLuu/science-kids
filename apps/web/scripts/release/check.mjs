#!/usr/bin/env node
// `npm run release:check` (SK-209): the checks of the repo, a clean release build, then a look at
// the export. Stops at the first red step. Uploads nothing.
//   --local   content from http://localhost: a trial that must not be uploaded
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { REPO_DIR, WEB_DIR } from '../lib/paths.mjs';
import { buildRelease, clearRelease, releaseSettings } from './build.mjs';
import { inspectExport, report } from './inspect.mjs';

const local = process.argv.includes('--local');
const run = (name, cwd, args) => {
  console.log(`\nrelease:check · ${name}`);
  execFileSync('npm', args, { cwd, stdio: 'inherit' });
};

try {
  clearRelease(WEB_DIR, { local });
  releaseSettings(process.env, { local }); // fail before the slow steps
  run('check:css', join(REPO_DIR, 'packages/design-tokens'), ['run', 'check:css']);
  run('export-strings --check', WEB_DIR, ['run', 'check:strings']);
  run('typecheck', WEB_DIR, ['run', 'typecheck']);
  run('npm test', WEB_DIR, ['test']);
  console.log('\nrelease:check · build sạch');
  const { dist, dir } = buildRelease({ local });
  console.log('\nrelease:check · soát bản xuất');
  const result = inspectExport(dir, { local });
  report(dist, result);
  if (!result.ok) process.exitCode = 1;
  else console.log(local ? '\nrelease:check XANH (bản thử trên máy, KHÔNG đưa lên)' : '\nrelease:check XANH');
} catch (error) {
  console.error(`\nrelease:check ĐỎ: ${error.message.split('\n')[0]}`);
  process.exitCode = 1;
}
