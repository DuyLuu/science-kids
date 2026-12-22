// What Thưởng reads besides the engine's summary. Pure.
import type { AttemptRecord, Rules, Stars } from '@science-kids/lesson-engine';
import type { ContentIndex, LessonEntry } from '../../content/types.ts';
import { totalsOf } from '../home/journey.ts';

/** The lesson after this one in its topic; `null` on the topic's last lesson (no jump into the next topic). */
export function nextLesson(index: ContentIndex, topicKey: string, lessonId: string): LessonEntry | null {
  const lessons = index.groups.flatMap((g) => g.topics).find((t) => t.key === topicKey)?.lessons ?? [];
  const at = lessons.findIndex((l) => l.id === lessonId);
  return at < 0 ? null : (lessons[at + 1] ?? null);
}

/** The Home chip's streak, with the attempt just finished even while it is still being written. */
export function streakWith(
  history: readonly AttemptRecord[], record: AttemptRecord, rules: Pick<Rules, 'rest_days_per_week'>,
  timeZone: string, now: number,
): number {
  return totalsOf([...history.filter((r) => r.id !== record.id), record], rules, timeZone, now).streakDays;
}

/** Explorer's line under the stars (`ExplorerRewardStep.starsHint`): the next star, never the score. */
export function starsHint(stars: Stars['stars'], masteryGapDays: number): { key: string; params?: number[] } {
  if (stars >= 3) return { key: 'lesson.reward.hint_mastered' };
  if (stars === 2) {
    return masteryGapDays === 1
      ? { key: 'lesson.reward.hint_tomorrow' }
      : { key: 'lesson.reward.hint_days', params: [masteryGapDays] };
  }
  return { key: 'lesson.explorer.reward.hint_again' };
}
