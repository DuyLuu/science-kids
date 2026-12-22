// Port of `KeyPointPictures` in `LessonRecap.swift` (vector key-point-pictures).

const STOP_WORDS = new Set(
  (
    "the a an and or but of to in on at by for with from is are was were be been it its this " +
    "that these those your our you we they them their there here some many very just more most " +
    "also only can could will would than then when what which who how why not no yes all each " +
    "every other another into out over under too like have has had do does did one two three four five"
  ).split(" "),
);

function stem(word: string): string {
  for (const ending of ["ies", "es", "s", "ed", "ing"]) {
    if (word.endsWith(ending) && word.length - ending.length >= 3) {
      word = word.slice(0, word.length - ending.length) + (ending === "ies" ? "y" : "");
      break;
    }
  }
  return word.endsWith("e") && word.length > 3 ? word.slice(0, -1) : word;
}

function words(text: string): Set<string> {
  const out = new Set<string>();
  for (const word of text.toLowerCase().split(/[^a-z]+/)) {
    if (word.length > 2 && !STOP_WORDS.has(word)) out.add(stem(word));
  }
  return out;
}

export interface KeyPointGroup {
  label: string;
  sentence: string;
}

/** For each key point (EN), the index of the group whose picture it takes; `null` when none left. */
export function matchKeyPointPictures(keyPoints: readonly string[], groups: readonly KeyPointGroup[]): (number | null)[] {
  const groupWords = groups.map((g) => words(`${g.label} ${g.sentence}`));
  const scores = keyPoints.map((point) => {
    const pointWords = [...words(point)];
    return groupWords.map((g) => pointWords.filter((w) => g.has(w)).length);
  });
  const own = (i: number) => (i < groups.length ? scores[i]![i]! : 0);
  const pairs: { score: number; i: number; j: number }[] = [];
  scores.forEach((row, i) =>
    row.forEach((score, j) => {
      if (score >= 2 && (j === i || score > own(i))) pairs.push({ score, i, j });
    }),
  );
  pairs.sort((a, b) => b.score - a.score || Math.abs(a.i - a.j) - Math.abs(b.i - b.j) || a.i - b.i || b.j - a.j);
  const result: (number | null)[] = keyPoints.map(() => null);
  const used = new Set<number>();
  for (const { i, j } of pairs) {
    if (result[i] === null && !used.has(j)) {
      result[i] = j;
      used.add(j);
    }
  }
  keyPoints.forEach((_, i) => {
    if (result[i] !== null) return;
    let j = i < groups.length && !used.has(i) ? i : groups.findIndex((_, k) => !used.has(k));
    if (j < 0) return;
    result[i] = j;
    used.add(j);
  });
  return result;
}

/** The first sentence of a paragraph, up to `.`, `!` or `?` followed by white space or the end. */
export function leadSentence(text: string): string {
  const trimmed = text.trim();
  return (/^[\s\S]*?[.!?](?=\s|$)/.exec(trimmed)?.[0] ?? trimmed).trim();
}
