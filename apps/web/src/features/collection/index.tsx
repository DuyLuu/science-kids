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
      {tab === 'cards' && <Cards />}
      {tab === 'badges' && <Badges />}
      {/* The deck is in the address, which an export only knows in the browser. */}
      {tab === 'words' && (
        <Suspense>
          <Words />
        </Suspense>
      )}
    </TabShell>
  );
}
