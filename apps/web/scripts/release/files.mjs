// Shared by the release scripts.
import { readdirSync } from 'node:fs';

/** Every file under `dir`, as paths with "/" relative to it. */
export function walk(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`, `${prefix}${e.name}/`) : [`${prefix}${e.name}`]);
}
