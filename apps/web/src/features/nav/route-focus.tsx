'use client';

// Moving to another page by keyboard: the focus goes to its title, not to the top of the document.
// A page that places the focus itself keeps it; a lesson does it for every step (`carryFocus`).
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { usedKeyboard } from '../quiz/keys.ts';

export function RouteFocus() {
  const path = usePathname();
  const from = useRef(path);
  useEffect(() => {
    if (from.current === path) return;
    from.current = path;
    if (!usedKeyboard() || path.startsWith('/lesson')) return;
    let tries = 0;
    // The content of a page comes a moment after it.
    const timer = setInterval(() => {
      // The one on screen: a page may draw it twice, once per layout.
      const title = [...document.querySelectorAll<HTMLElement>('#sk-app h1')].find((h) => h.getClientRects().length > 0);
      if (!title && ++tries < 60) return;
      clearInterval(timer);
      if (!title) return;
      // After the effects of the page that drew it.
      setTimeout(() => {
        if (document.activeElement !== document.body || !title.isConnected) return;
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
      }, 50);
    }, 50);
    return () => clearInterval(timer);
  }, [path]);
  return null;
}
