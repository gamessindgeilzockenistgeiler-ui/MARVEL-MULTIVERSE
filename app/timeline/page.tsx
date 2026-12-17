import { Suspense } from 'react';
import type { Metadata } from 'next';
import { TimelineExplorer } from '@/components/timeline/TimelineExplorer';

export const metadata: Metadata = {
  title: 'Marvel Master Timeline',
  description:
    'Eine gemeinsame, quellenbewusste Marvel-Zeitlinie mit Filmen und Serien, getrennten Kontinuitätsmarkierungen, Storyzweigen und transparenten Unsicherheiten.',
};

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
