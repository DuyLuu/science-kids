import type { Registration } from '../lesson/registry.ts';
import { Learn } from './learn.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). Scientist's Đọc is SK-210's. */
export const register: Registration = { learn: { explore_groups: Learn, word_list: Learn } };
