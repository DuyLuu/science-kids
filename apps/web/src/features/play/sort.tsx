'use client';

import type { SortIntoGroups } from '@science-kids/content-schema';
import { sortOneAtATime } from '@science-kids/lesson-engine';
import type { LessonContext } from '../lesson/registry.ts';
import { AllBaskets } from './all-baskets.tsx';
import { OneBasket } from './one-basket.tsx';

/** `play_mode: one_group_at_a_time` shows one basket at a time, else every basket at once. */
export function Sort({ block, ctx }: { block: SortIntoGroups; ctx: LessonContext }) {
  const Screen = sortOneAtATime(ctx.session) ? OneBasket : AllBaskets;
  return <Screen block={block} ctx={ctx} />;
}
