import type { Metadata } from 'next';
import { MyListDashboard } from '@/components/progress/MyListDashboard';

export const metadata: Metadata = {
  title: 'Meine Liste & Fortschritt',
  description:
    'Verwalte deine persönliche Watchlist, Serienfortschritt pro Staffel und Episode, Favoriten sowie JSON Export & Import.',
};

export default function MyListPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-2">
        <p className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
          Persönlicher Watchlist-Stand
        </p>
        <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
          Meine Liste &amp; Fortschritt
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          Alle offenen, begonnenen und gesehenen Titel samt Serienfolgen und Favoriten – direkt
          im Browser gespeichert und jederzeit verlustfrei exportierbar.
        </p>
      </header>

      <MyListDashboard />
    </div>
  );
}
