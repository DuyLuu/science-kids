// The lesson (parsed markdown) that goes with a selection file content/images/<age_group>/<topic>/<lesson>.json
// is content/<age_group>/<topic>/<nn>-<lesson>.md. Shared by the shape/usage report (aspect-report.ts, SK-043/069)
// and the key report (keys.ts, SK-178): the markdown of a topic is parsed once per finder.
import { existsSync } from "node:fs";
import path from "node:path";
import { checkMarkdown } from "../markdown/check.ts";
import { TOPIC_FILE } from "../markdown/files.ts";
import { DEFAULT_RULES_FILE } from "../paths.ts";

type Checked = ReturnType<typeof checkMarkdown>;
type Topic = Extract<Checked, { ok: true }>["topics"][number];
export type FoundLesson = {
  ageGroup: string;
  /** Selection root (content/images). */
  root: string;
  topicSlug: string;
  topic: Topic | undefined;
  /** Undefined when the markdown is not valid up to the step that builds the data, or has no such lesson. */
  lesson: Topic["lessons"][number] | undefined;
};

export class LessonFinder {
  private readonly topics = new Map<string, Checked | undefined>();
  private readonly rulesFile: string;
  private readonly display: (file: string) => string;
  constructor(rulesFile: string = DEFAULT_RULES_FILE, display: (file: string) => string = (file) => file) {
    this.rulesFile = rulesFile;
    this.display = display;
  }

  /** Undefined: there is no markdown topic next to this selection root (tests, copies). */
  find(selectionFile: string): FoundLesson | undefined {
    const absolute = path.resolve(selectionFile);
    const topicDirInImages = path.dirname(absolute);
    const topicSlug = path.basename(topicDirInImages);
    const ageGroup = path.basename(path.dirname(topicDirInImages));
    const root = path.dirname(path.dirname(topicDirInImages));
    const topicDir = path.join(path.dirname(root), ageGroup, topicSlug);
    if (!existsSync(path.join(topicDir, TOPIC_FILE))) return undefined;
    let markdown = this.topics.get(topicDir);
    if (!this.topics.has(topicDir)) {
      try {
        markdown = checkMarkdown({ inputs: [topicDir], rulesFile: this.rulesFile, minAppVersion: "0.1.0", display: this.display, idsCommand: (target) => `ids ${target}` });
      } catch {
        markdown = undefined;
      }
      this.topics.set(topicDir, markdown);
    }
    const topic = markdown?.ok ? markdown.topics[0] : undefined;
    const slug = path.basename(absolute, ".json").replace(/^\d{2}-/, "");
    const lesson = topic && topic.stepReached >= 3 ? topic.lessons.find((candidate) => (candidate.data as { slug?: string }).slug === slug) : undefined;
    return { ageGroup, root, topicSlug, topic, lesson };
  }
}
