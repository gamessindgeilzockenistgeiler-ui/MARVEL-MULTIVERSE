import type { Metadata, Viewport } from 'next';
import './globals.css';
import { WatchlistProvider } from '@/components/progress/WatchlistProvider';
import { IntroProvider } from '@/components/visual/IntroController';
import { SiteHeader } from '@/components/shell/SiteHeader';
import { MobileBottomNav } from '@/components/shell/MobileBottomNav';
import { SiteFooter } from '@/components/shell/SiteFooter';
import { SITE_ORIGIN } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'MARVEL MULTIVERSE — Redaktionelle Watchlist, Universen & Timeline',
    template: '%s · MARVEL MULTIVERSE',
  },
  description:
    'Unabhängige, quellengebundene Watchlist für Marvel-Adaptionen über getrennte Universen, Veröffentlichungs- und Erzählreihenfolgen sowie persönlichen Fortschritt.',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: 'MARVEL MULTIVERSE',
    title: 'MARVEL MULTIVERSE — Marvel-Filme, Serien & Watchlist',
    description:
      'Unabhängige, quellengebundene Watchlist für Marvel-Adaptionen, Universen und chronologische Zeitlinien.',
    url: SITE_ORIGIN,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MARVEL MULTIVERSE — Marvel-Filme, Serien & Watchlist',
    description:
      'Unabhängige, quellengebundene Watchlist für Marvel-Adaptionen, Universen und chronologische Zeitlinien.',
  },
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
