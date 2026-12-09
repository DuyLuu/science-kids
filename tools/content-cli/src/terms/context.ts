// SK-128: the K14 analysis of a lesson inside `validate`: the whole group is read once, in learning
// order, so a lesson is judged against the lessons before it even when the call names one file.
import { realpathSync } from "node:fs";
import { analyzeLesson, SeenText, type LessonTerms } from "./analyze.ts";
import { analyzeGroup } from "./report.ts";
import type { GroupLesson } from "./group.ts";
import { listsWithKnownTerms, readGroups } from "./lexicon.ts";
import type { WordLists } from "./words.ts";
import type { ParsedMd } from "../markdown/syntax.ts";

export class TermsContext {
  private readonly groups = new Map<string, Map<string, LessonTerms>>();

  private readonly root: string;
  private readonly display: (file: string) => string;
  private readonly extraTopicDirs: string[];
  /** Lessons of the three groups and the word lists with the terms of other lessons (SK-150), read on first use. */
  private all: { byGroup: Map<string, GroupLesson[]>; lists: WordLists } | undefined;

  /** `extraTopicDirs`: topic folders of the call that may sit outside the root. */
  constructor(root: string, display: (file: string) => string, extraTopicDirs: string[]) {
    this.root = root;
    this.display = display;
    this.extraTopicDirs = extraTopicDirs;
  }

  private loaded() {
    if (!this.all) {
      const byGroup = readGroups(this.root, this.display, this.extraTopicDirs);
      this.all = { byGroup, lists: listsWithKnownTerms(byGroup) };
    }
    return this.all;
  }

  /** Analysis of one lesson; a lesson the group listing does not contain (archived, wrong folder) is read alone. */
  forLesson(group: string, doc: ParsedMd): LessonTerms {
    let byFile = this.groups.get(group);
    if (!byFile) {
      byFile = new Map(analyzeGroup(this.loaded().byGroup.get(group) ?? [], this.loaded().lists).map(({ lesson, terms }) => [realpathSync(lesson.file), terms]));
      this.groups.set(group, byFile);
    }
    return byFile.get(realpathSync(doc.path)) ?? analyzeLesson(doc, new SeenText(this.loaded().lists.sameRoot), this.loaded().lists);
  }
}
