// SK-150: "terms taught elsewhere": the bold words and Từ vựng terms of lessons, so that a lesson using one of them
// without bold is seen to teach it (analyzeLesson, addUnboldTerms). Pure apart from groupLessons (group.ts) reading files.
import { boldPhrases, termMentions, textItems } from "./collect.ts";
import { GROUP_RANK, groupLessons, type GroupLesson } from "./group.ts";
import { loadWordLists, phraseKeys, type WordLists } from "./words.ts";

/** A bold phrase longer than this is a sentence, not a term (analyze.ts reads phrases up to the same length). */
export const KNOWN_TERM_MAX_WORDS = 4;

/**
 * Where the terms come from (pm 09/12 asked for "ở chỗ khác trong kho"; measured on HEAD e23590c, ticket SK-150 Thảo luận):
 *   topic (default): bold / Từ vựng terms of the lessons of the SAME topic (same group). Narrow: a term the topic itself
 *                    teaches, used without bold before (or beside) the lesson that marks it.
 *   group:           the whole age group. all: the three groups (a word in bold anywhere, so also "air", "light", "shell").
 *   off:             no unbold terms (the count of SK-149).
 */
export type UnboldScope = "off" | "topic" | "group" | "all";
export const UNBOLD_SCOPES: readonly UnboldScope[] = ["off", "topic", "group", "all"];
export const DEFAULT_UNBOLD_SCOPE: UnboldScope = "topic";

/**
 * Stem keys (joined by " ") of the bold phrases and Từ vựng terms of `lessons`. Archived lessons are not in the list
 * groupLessons returns (never published, so the child never meets their terms). Card / group labels are NOT terms
 * here ("Mum cat", "Two kinds" are labels of one lesson). Phrases whose every word is common or non-concept are left out.
 */
export function knownTerms(lessons: readonly GroupLesson[], lists: WordLists): Set<string> {
  const out = new Set<string>();
  const add = (phrase: string) => {
    const keys = phraseKeys(phrase, lists.sameRoot);
    if (keys.length === 0 || keys.length > KNOWN_TERM_MAX_WORDS) return;
    if (keys.every((key) => lists.common.has(key) || lists.nonConcept.has(key))) return;
    out.add(keys.join(" "));
  };
  for (const { doc } of lessons) {
    for (const item of textItems(doc)) for (const phrase of boldPhrases(item.raw)) add(phrase);
    for (const mention of termMentions(doc)) if (mention.source === "vocab") add(mention.phrase);
  }
  return out;
}

/** Lessons of the three groups under `root`, learning order inside each group (read once, shared by the K14 analysis and the terms of other lessons). */
export function readGroups(root: string, display: (file: string) => string, extraTopicDirs: string[] = []): Map<string, GroupLesson[]> {
  return new Map(GROUP_RANK.map((group) => [group, groupLessons(root, group, display, extraTopicDirs)]));
}

/** The word lists plus the terms to look for without bold, from the lessons of all three groups (`byGroup`, see readGroups). */
export function listsWithKnownTerms(byGroup: ReadonlyMap<string, readonly GroupLesson[]>, scope: UnboldScope = DEFAULT_UNBOLD_SCOPE, base: WordLists = loadWordLists()): WordLists {
  if (scope === "off") return base;
  if (scope === "all") return { ...base, known: knownTerms([...byGroup.values()].flat(), base) };
  const cache = new Map<string, Set<string>>();
  const knownBy = (group: string, topicSlug: string): Set<string> => {
    const key = scope === "group" ? group : `${group}/${topicSlug}`;
    let known = cache.get(key);
    if (!known) {
      known = knownTerms((byGroup.get(group) ?? []).filter((lesson) => scope === "group" || lesson.topicSlug === topicSlug), base);
      cache.set(key, known);
    }
    return known;
  };
  return { ...base, known: new Set(), knownBy };
}
