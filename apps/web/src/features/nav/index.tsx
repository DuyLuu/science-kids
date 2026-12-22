'use client';

// `/`, placeholder. SK-203: go to /home when there is a profile, else /welcome.
import Link from 'next/link';
import { PaperCard, PaperFrame } from '../../ui/index.ts';

export function Start() {
  return (
    <PaperFrame>
      <h1 className="sk-type-title-l">Science Kids</h1>
      <PaperCard>
        <ul>
          {['welcome', 'home', 'cards', 'badges', 'words', 'settings', 'credits'].map((route) => (
            <li key={route}>
              <Link href={`/${route}/`}>/{route}</Link>
            </li>
          ))}
        </ul>
      </PaperCard>
    </PaperFrame>
  );
}
