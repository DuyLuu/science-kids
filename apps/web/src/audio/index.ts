// One per page (services.tsx). Web Audio: see `web-backend.ts`.
import { createPlayer } from './player.ts';
import type { Speech } from './types.ts';
import { createWebBackend } from './web-backend.ts';

const debug = process.env.NEXT_PUBLIC_SK_DEBUG === '1';

export function createSpeech(): Speech {
  // Debug builds: `localStorage['sk.mute'] = '1'` runs everything with the output at zero.
  const player = createPlayer(createWebBackend({ muted: () => debug && localStorage.getItem('sk.mute') === '1' }));
  // The export renders once without a browser; nothing above touches it until a clip is used.
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => document.hidden && player.stop());
    window.addEventListener('pagehide', () => player.stop());
    // Set by whichever player is fed: React may make a spare one in development.
    if (debug) {
      const { addSources } = player;
      player.addSources = (sources) => {
        (window as unknown as { __skSpeech?: unknown }).__skSpeech = player.stats;
        addSources(sources);
      };
    }
  }
  return player;
}
