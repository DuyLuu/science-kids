'use client';

import type { ReactNode } from 'react';
import { I18nProvider } from '../i18n/react.tsx';
import { RouteFocus } from '../features/nav/route-focus.tsx';
import { ServicesProvider } from '../services.tsx';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <RouteFocus />
      <ServicesProvider>{children}</ServicesProvider>
    </I18nProvider>
  );
}
