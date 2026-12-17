import type { Metadata, Viewport } from 'next';
import './globals.css';
import { WatchlistProvider } from '@/components/progress/WatchlistProvider';
import { IntroProvider } from '@/components/visual/IntroController';
import { SiteHeader } from '@/components/shell/SiteHeader';
import { MobileBottomNav } from '@/components/shell/MobileBottomNav';
import { SiteFooter } from '@/components/shell/SiteFooter';

export const metadata: Metadata = {
  title: {
    default: 'MARVEL MULTIVERSE — Redaktionelle Watchlist, Universen & Timeline',
    template: '%s · MARVEL MULTIVERSE',
  },
  description:
    'Unabhängige, quellengebundene Watchlist für Marvel-Adaptionen über getrennte Universen, Veröffentlichungs- und Erzählreihenfolgen sowie persönlichen Fortschritt.',
};

export const viewport: Viewport = {
  themeColor: '#070709',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col bg-[#070709] text-[#f5f2eb]">
        <a href="#main-content" className="skip-link">
          Zum Hauptinhalt springen
        </a>

        <WatchlistProvider>
          <IntroProvider>
            <SiteHeader />
            <main id="main-content" className="flex-1 pb-safe-nav">
              {children}
            </main>
            <SiteFooter />
            <MobileBottomNav />
          </IntroProvider>
        </WatchlistProvider>
      </body>
    </html>
  );
}
