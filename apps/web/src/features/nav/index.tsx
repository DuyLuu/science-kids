'use client';

// `/`: to the journey when this browser has a profile, else to Welcome.
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loading } from '../../content/gate.tsx';
import { PaperFrame } from '../../ui/index.ts';
import { useBrowserData } from './use-browser.ts';

export function Start() {
  const data = useBrowserData();
  const router = useRouter();
  const to = data && (data.profile ? '/home/' : '/welcome/');
  useEffect(() => {
    if (to) router.replace(to);
  }, [to, router]);
  return (
    <PaperFrame>
      <Loading />
    </PaperFrame>
  );
}
