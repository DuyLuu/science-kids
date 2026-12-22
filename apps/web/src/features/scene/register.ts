import type { Registration } from '../lesson/registry.ts';
import { ScenePage } from './scene-page.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). */
export const register: Registration = { learn: { motion_scene: ScenePage } };
