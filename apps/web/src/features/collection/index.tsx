'use client';

// `/cards`, `/badges`, `/words`: the three collection tabs inside the tab frame.
import { Suspense } from 'react';
import { TabShell } from '../nav/tab-shell.tsx';
import { Badges } from './badges.tsx';
import { Cards } from './cards.tsx';
import { Words } from './words.tsx';

export function Collection({ tab }: { tab: 'cards' | 'badges' | 'words' }) {
  return (
    <TabShell tab={tab}>
      {tab === 'badges' && <Badges />}
      {/* The new card and the deck are in the address, which an export only knows in the browser. */}
      <Suspense>
        {tab === 'cards' && <Cards />}
        {tab === 'words' && <Words />}
      </Suspense>
    </TabShell>
  );
}
