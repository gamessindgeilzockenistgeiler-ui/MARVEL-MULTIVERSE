import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Entdecken & Katalog',
  description:
    'Durchsuche und filtere alle kuratierten Marvel-Adaptionen nach Universum, Format, Status, Erzählzeitraum, Kanon-Sicherheit und persönlichem Fortschritt.',
};

export default function WatchlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 space-y-2">
        <p className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
          Kuratierter Gesamtkatalog
        </p>
        <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
          Entdecken &amp; Watchlist-Katalog
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          Jeder Titel erscheint exakt einmal im Katalog – auch Crossover wie{' '}
          <em>Deadpool &amp; Wolverine</em> oder <em>Spider-Man: No Way Home</em>. Filterkombinationen
          bleiben direkt über die Adresszeile teilbar.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="panel-obsidian rounded-2xl p-8 text-sm text-zinc-400">
            Katalog wird geladen…
          </div>
        }
      >
        <CatalogExplorer />
      </Suspense>
    </div>
  );
}
