// SK-128: the lessons of an age group in learning order (the order "đã học" is counted in).
//   Every group: topic `order`, then lesson number. `order` of _topic.md IS the learning position
//   (syllabus.md section 5 "Thứ tự học" column; Scientist: 5 Vòng đời, 6 Đa dạng sự sống, 7 Lịch sử
//   Trái Đất, 8 Di truyền). The old 1, 2, 3, 4, 7, 8, 5, 6, 9 list was the topic CODE (#), not `order` (SK-153).
//   Archived topics and lessons are left out (never published, never learnt).
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { AGE_GROUPS } from "../build/rules.ts";
import { isArchived, LESSON_NAME, lessonFilesOf, readParsed, TOPIC_FILE, topicDirsUnder } from "../markdown/files.ts";
import type { ParsedMd } from "../markdown/syntax.ts";

/** Optional per-group list of `order` values in learning order, for a group whose `order` is not the learning position. None today (SK-153). */
export const LEARNING_ORDER: Readonly<Record<string, readonly number[]>> = {};

/** Groups from the youngest, as the app lists them ("below" = the ones before). */
export const GROUP_RANK: readonly string[] = ["explorer", "discoverer", "scientist"];

export type GroupLesson = {
  group: string;
  topicSlug: string;
  /** `order` of the topic. */
  topicOrder: number;
  /** Position of the topic in learning order, from 1. */
  topicRank: number;
  lessonOrder: number;
  file: string;
  doc: ParsedMd;
};

const frontValue = (doc: ParsedMd, name: string) => doc.frontmatter?.fields.find((field) => field.name === name && field.value !== "")?.value;

/** Position of a topic `order` in the group's learning order; orders not listed go last, by `order`. */
export function learningRank(group: string, order: number): number {
  const list = LEARNING_ORDER[group];
  const at = list ? list.indexOf(order) : -1;
  return at === -1 ? (list?.length ?? 0) + order : at + 1;
}

/** Lessons of `group` under `root`, learning order. `extraTopicDirs`: topic folders outside the root that the call names. */
export function groupLessons(root: string, group: string, display: (file: string) => string, extraTopicDirs: string[] = []): GroupLesson[] {
  const dirs = existsSync(root) && statSync(root).isDirectory() ? topicDirsUnder(root) : [];
  for (const extra of extraTopicDirs) if (!dirs.includes(extra)) dirs.push(extra);
  const out: GroupLesson[] = [];
  for (const dir of dirs) {
    const topicDoc = readParsed(path.join(dir, TOPIC_FILE), display);
    const topicGroup = frontValue(topicDoc, "age_group") ?? path.basename(path.dirname(dir));
    if (topicGroup !== group || isArchived(topicDoc)) continue;
    const topicOrder = Number(frontValue(topicDoc, "order"));
    const topicSlug = frontValue(topicDoc, "slug") ?? path.basename(dir);
    for (const file of lessonFilesOf(dir).lessons) {
      const doc = readParsed(file, display);
      if (isArchived(doc)) continue;
      out.push({ group, topicSlug, topicOrder, topicRank: learningRank(group, topicOrder), lessonOrder: Number(LESSON_NAME.exec(path.basename(file))![1]), file, doc });
    }
  }
  return out.sort((a, b) => a.topicRank - b.topicRank || a.topicSlug.localeCompare(b.topicSlug) || a.lessonOrder - b.lessonOrder);
}

export const knownGroup = (group: string) => (AGE_GROUPS as readonly string[]).includes(group);
