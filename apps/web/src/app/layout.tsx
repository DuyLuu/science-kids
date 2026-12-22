import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/tokens.css';
import '../styles/fonts.css';
import '../styles/base.css';
import { BrowserCheck, NoScript } from './unsupported.tsx';
import { Providers } from './providers.tsx';

export const metadata: Metadata = {
  title: 'Science Kids',
  // Until Duy decides how public the web version is (web-plan.md 4).
  robots: { index: false, follow: false },
  icons: { icon: '/art/ArtMascot.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The check below may add a class before React hydrates.
    <html lang="vi" suppressHydrationWarning>
      <body>
        <BrowserCheck />
        <NoScript />
        <div id="sk-app">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
