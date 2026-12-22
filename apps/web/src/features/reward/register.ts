import type { Registration } from '../lesson/registry.ts';
import { Reward } from './reward.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). */
export const register: Registration = { steps: { reward: Reward } };
