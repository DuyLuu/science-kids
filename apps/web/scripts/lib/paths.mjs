// Repo paths shared by the web scripts.
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const WEB_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const REPO_DIR = resolve(WEB_DIR, '../..');
export const IOS_RESOURCES = resolve(REPO_DIR, 'apps/ios/ScienceKids/Resources');
export const CONTENT_OUT = resolve(WEB_DIR, '.content');

/** True when the module at `url` is the script Node was started with. */
export const isMain = (url) => process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(url);
