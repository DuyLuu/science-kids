// SK-204 replaces the body of `createSpeech` with the real player. One per page (services.tsx).
import { createSilentSpeech } from './silent.ts';
import type { Speech } from './types.ts';

export const createSpeech = (): Speech => createSilentSpeech();
