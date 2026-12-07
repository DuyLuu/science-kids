// SK-128: the K14 analysis of a lesson inside `validate`: the whole group is read once, in learning
// order, so a lesson is judged against the lessons before it even when the call names one file.
import { realpathSync } from "node:fs";
import { analyzeLesson, SeenText, type LessonTerms } from "./analyze.ts";
import { groupLessons } from "./group.ts";
import { analyzeGroup } from "./report.ts";
import { loadWordLists } from "./words.ts";
import type { ParsedMd } from "../markdown/syntax.ts";

export class TermsContext {
  private readonly groups = new Map<string, Map<string, LessonTerms>>();

  private readonly root: string;
  private readonly display: (file: string) => string;
  private readonly extraTopicDirs: string[];

  /** `extraTopicDirs`: topic folders of the call that may sit outside the root. */
  constructor(root: string, display: (file: string) => string, extraTopicDirs: string[]) {
    this.root = root;
    this.display = display;
    this.extraTopicDirs = extraTopicDirs;
  }

  /** Analysis of one lesson; a lesson the group listing does not contain (archived, wrong folder) is read alone. */
  forLesson(group: string, doc: ParsedMd): LessonTerms {
    let byFile = this.groups.get(group);
    if (!byFile) {
      byFile = new Map(analyzeGroup(groupLessons(this.root, group, this.display, this.extraTopicDirs)).map(({ lesson, terms }) => [realpathSync(lesson.file), terms]));
      this.groups.set(group, byFile);
    }
    return byFile.get(realpathSync(doc.path)) ?? analyzeLesson(doc, new SeenText(), loadWordLists());
  }
}
