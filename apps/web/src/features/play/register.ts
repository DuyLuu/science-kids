import type { Registration } from '../lesson/registry.ts';
import { Arrange } from './arrange.tsx';
import { ArrangeQuestion } from './question.tsx';
import { Sort } from './sort.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). */
export const register: Registration = {
  play: { sort_into_groups: Sort, arrange_board: Arrange },
  questionBody: { arrange_board: ArrangeQuestion },
};
