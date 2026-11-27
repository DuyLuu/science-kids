// SK-069 mục 7: the picture of each key point card on the Tổng kết screen, as the iOS app picks it
// (`enum KeyPointPictures` in apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift).
// Copied from the Swift code, not from TEMPLATE.md; packages/content-schema/test-vectors/
// key-point-pictures.json holds both sides to the same results. Keep as is (SK-069 decisions 6, 7):
// "where" is not a stop word (it becomes "wher"), "flies" becomes "fli" (not "fly").
// Pure: no I/O.

/** `KeyPointPictures.stopWords`, same order as the Swift literal. */
export const KEY_POINT_STOP_WORDS: ReadonlySet<string> = new Set(
  (
    "the a an and or but of to in on at by for with from is are was were be been it its this " +
    "that these those your our you we they them their there here some many very just more most " +
    "also only can could will would than then when what which who how why not no yes all each " +
    "every other another into out over under too like have has had do does did one two three four five"
  ).split(" "),
);

/** `KeyPointPictures.stem`: first ending of ies (→ y), es, s, ed, ing that leaves ≥ 3 letters; then a final e when > 3 letters are left. */
export function keyPointStem(word: string): string {
  let out = word;
  for (const ending of ["ies", "es", "s", "ed", "ing"]) {
    if (out.endsWith(ending) && out.length - ending.length >= 3) {
      out = out.slice(0, -ending.length) + (ending === "ies" ? "y" : "");
      break;
    }
  }
  if (out.endsWith("e") && out.length > 3) out = out.slice(0, -1);
  return out;
}

/** `KeyPointPictures.words` (step 1): lower case, runs of a–z, drop ≤ 2 letters and stop words, stem. */
export function keyPointWords(text: string): Set<string> {
  const words = new Set<string>();
  // Swift lowercases the String (Unicode) and keeps only the scalars a–z: "é" splits a word.
  for (const run of text.toLowerCase().split(/[^a-z]+/)) {
    if (run.length > 2 && !KEY_POINT_STOP_WORDS.has(run)) words.add(keyPointStem(run));
  }
  return words;
}

export type KeyPointGroup = { label: string; sentence: string };

/** Step 2: scores[i][j] = words shared by key point i and label + " " + sentence of group j. */
export function keyPointScores(keyPoints: string[], groups: KeyPointGroup[]): number[][] {
  const groupWords = groups.map((group) => keyPointWords(`${group.label} ${group.sentence}`));
  return keyPoints.map((point) => {
    const words = keyPointWords(point);
    return groupWords.map((other) => [...words].filter((word) => other.has(word)).length);
  });
}

type Pair = { score: number; i: number; j: number };

/** Step 3 candidates: score ≥ 2 and (j = i, or above the score of group i for key point i), in the app's order. */
function candidatePairs(scores: number[][], groupCount: number): Pair[] {
  const pairs: Pair[] = [];
  scores.forEach((row, i) => {
    const own = i < groupCount ? row[i]! : 0;
    row.forEach((score, j) => {
      if (score >= 2 && (j === i || score > own)) pairs.push({ score, i, j });
    });
  });
  return pairs.sort((a, b) => b.score - a.score || Math.abs(a.i - a.j) - Math.abs(b.i - b.j) || a.i - b.i || b.j - a.j);
}

/** `KeyPointPictures.match`: for each key point, the index of its group (null when none is left). */
export function keyPointPictures(keyPoints: string[], groups: KeyPointGroup[]): (number | null)[] {
  const scores = keyPointScores(keyPoints, groups);
  const result: (number | null)[] = keyPoints.map(() => null);
  const used = new Set<number>();
  for (const pair of candidatePairs(scores, groups.length)) {
    if (result[pair.i] === null && !used.has(pair.j)) {
      result[pair.i] = pair.j;
      used.add(pair.j);
    }
  }
  keyPoints.forEach((_, i) => {
    if (result[i] !== null) return;
    const j = i < groups.length && !used.has(i) ? i : groups.findIndex((_, k) => !used.has(k));
    result[i] = j === -1 ? null : j;
    if (j !== -1) used.add(j);
  });
  return result;
}

export type KeyPointWarnings = {
  /** Key points (index from 0) that share fewer than two words with every group: max_j S[i][j] < 2. */
  no_shared_words: number[];
  /** Groups that are the best group of two or more key points (first step-3 pair of each key point). */
  same_best_group: { group: number; key_points: number[] }[];
};

/**
 * SK-069 decisions 5 and 8: both warnings come from the score matrix, not from `match` (which never
 * gives one group to two key points, and always gives a group while any is left).
 */
export function keyPointWarnings(scores: number[][], groupCount: number): KeyPointWarnings {
  const noShared = scores.flatMap((row, i) => (row.some((score) => score >= 2) ? [] : [i]));
  const pairs = candidatePairs(scores, groupCount);
  const byGroup = new Map<number, number[]>();
  scores.forEach((_, i) => {
    const best = pairs.find((pair) => pair.i === i);
    if (best) byGroup.set(best.j, [...(byGroup.get(best.j) ?? []), i]);
  });
  const same = [...byGroup.entries()].filter(([, points]) => points.length >= 2).sort(([a], [b]) => a - b).map(([group, points]) => ({ group, key_points: points }));
  return { no_shared_words: noShared, same_best_group: same };
}
