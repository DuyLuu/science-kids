import type { Registration } from '../lesson/registry.ts';
import { Experiment } from './experiment.tsx';
import { OpenResponse } from './open-response.tsx';
import { Read } from './read.tsx';

/** Renderers of this feature (see features/lesson/registry.ts). Đọc draws its word list itself. */
export const register: Registration = { learn: { read_passage: Read }, steps: { experiment: Experiment, open_response: OpenResponse } };
