// SK-166: `images check` and same_as. Two findings, both resolved exactly as `build` does (SelectionSet):
//  - error: a same_as that points nowhere (no file, no key, a chain build refuses, a file that does not load);
//  - warning same_as_chain: a same_as of another lesson whose target is itself a same_as (build follows one more
//    hop, so it works, but it hides where the picture comes from): the suggested root is printed.
import path from "node:path";
import { findKey, isComposed, isSameAs, SelectionSet, type Entry, type SameAs } from "./selection.ts";

export type SameAsReport = { errors: string[]; chains: string[] };

/** Every same_as of an entry: the entry itself, or the same_as parts of a composed picture. */
function refsOf(entry: Entry): SameAs[] {
  if (isSameAs(entry)) return [entry];
  if (isComposed(entry)) return entry.composed.parts.filter(isSameAs);
  return [];
}

/** Selection files live in <root>/<age_group>/<topic>/<lesson>.json. */
export function sameAsReport(files: string[], display: (file: string) => string): SameAsReport {
  const report: SameAsReport = { errors: [], chains: [] };
  const sets = new Map<string, SelectionSet>();
  for (const file of files) {
    const absolute = path.resolve(file);
    const topicDir = path.dirname(absolute);
    const ageGroup = path.basename(path.dirname(topicDir));
    const root = path.dirname(path.dirname(topicDir));
    const set = sets.get(root) ?? new SelectionSet(root);
    sets.set(root, set);
    const loaded = set.load(absolute);
    const where = display(absolute);
    if (!loaded.selection) {
      for (const error of loaded.errors) {
        const key = /^\/images\/([^/]+)/.exec(error.pointer)?.[1] ?? "";
        report.errors.push(`${where}:${key} / ${error.pointer || "/"} ${error.message}`);
      }
      continue;
    }
    for (const [key, entry] of Object.entries(loaded.selection.images)) {
      const refs = refsOf(entry);
      if (refs.length === 0) continue;
      const resolved = set.resolve(loaded.selection, key, ageGroup, display);
      if (resolved && "error" in resolved) report.errors.push(`${where}:${key} / same_as chết: ${resolved.error}`);
      for (const ref of refs) {
        if (ref.lesson === undefined) continue;
        const other = set.load(set.fileOf(ageGroup, ref.lesson));
        if (!other.selection) continue;
        const targetKey = findKey(other.selection.images, ref.same_as);
        const target = targetKey === undefined ? undefined : other.selection.images[targetKey];
        if (target === undefined || !isSameAs(target) || target.lesson !== undefined) continue;
        const rootKey = findKey(other.selection.images, target.same_as) ?? target.same_as;
        report.chains.push(`${where}:${key} / same_as_chain cảnh báo: ${ref.lesson} ${targetKey} lại là same_as tới ${rootKey}; trỏ thẳng ${ref.lesson} ${rootKey}`);
      }
    }
  }
  return report;
}
