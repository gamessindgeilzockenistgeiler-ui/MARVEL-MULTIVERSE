import { Suspense } from 'react';
import { TimelineExplorer } from '@/components/timeline/TimelineExplorer';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Marvel Master Timeline – Filme & Serien chronologisch',
  description:
    'Entdecke Marvel-Filme und Serien in einer gemeinsamen Timeline nach Handlungszeit oder Veröffentlichungsdatum, mit Universumslabels und markierten Unsicherheiten.',
  path: '/timeline',
});

export default function TimelinePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 space-y-2">
        <p className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
          EINE GEMEINSAME MARVEL-ZEITREISE
        </p>
        <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
          Marvel Master Timeline
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          Filme und Serien erscheinen in einem durchgehenden Strom nach ihrer belegten
          Handlungszeit. Universen kennzeichnen jede Geschichte, ohne sie aus der gemeinsamen
          Timeline herauszulösen. Unbekannte Storypositionen und alternative Realitäten bleiben
          ausdrücklich markiert. Du kannst dieselbe Liste auch nach Veröffentlichungsdatum ordnen.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="panel-obsidian rounded-2xl p-8 text-sm text-zinc-400">
            Timeline wird aufgebaut…
          </div>
        }
      >
        <TimelineExplorer />
      </Suspense>
    </div>
  );
}
