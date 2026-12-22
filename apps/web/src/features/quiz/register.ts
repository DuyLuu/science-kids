import type { Registration } from '../lesson/registry.ts';
import { BarChart } from './chart.tsx';
import { MultiChoice, SingleChoice, TrueFalse } from './choices.tsx';
import { FillBlank } from './fill.tsx';
import { Question } from './frame.tsx';
import { OrderSequence } from './order.tsx';
import { Recap } from './recap/recap.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). `arrange_board` is SK-206's. */
export const register: Registration = {
  question: Question,
  questionBody: {
    single_choice: SingleChoice,
    multi_choice: MultiChoice,
    true_false: TrueFalse,
    fill_blank_bank: FillBlank,
    order_sequence: OrderSequence,
    picture_bar_chart: BarChart,
  },
  steps: { recap: Recap },
};
