'use client';

import type { ReactNode } from 'react';
import { I18nProvider } from '../i18n/react.tsx';
import { ServicesProvider } from '../services.tsx';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <ServicesProvider>{children}</ServicesProvider>
    </I18nProvider>
  );
}
