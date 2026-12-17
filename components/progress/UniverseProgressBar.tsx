'use client';

import { TITLES } from '@/data/titles';
import { UNIVERSES_BY_ID } from '@/data/universes';
import { computeUniverseProgress } from '@/lib/catalog';
import { useWatchlist } from './WatchlistProvider';
import type { UniverseId } from '@/lib/types';

export function UniverseProgressBar({ universeId }: { universeId: UniverseId }) {
  const { data, hydrated } = useWatchlist();
  const universe = UNIVERSES_BY_ID[universeId];
  const summary = computeUniverseProgress(universe, TITLES, data);

  if (!hydrated) {
    return (
      <div className="space-y-1.5 pt-2">
        <div className="flex justify-between text-[11px] font-mono text-zinc-400">
          <span>Erschienene Titel: {summary.releasedTotal}</span>
          <span>Lokal gespeichert</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10" />
      </div>
    );
  }

  return (
    <div className="space-y-1.5 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-300">
        <span>
          {summary.completedCount} / {summary.releasedTotal} gesehen ({summary.completionPercent}%)
        </span>
        {summary.upcomingAnnouncedCount > 0 ? (
          <span className="text-amber-200/80">
            +{summary.upcomingAnnouncedCount} angekündigt
          </span>
        ) : null}
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={summary.completionPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Fortschritt in ${universe.shortName}: ${summary.completionPercent} Prozent`}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${summary.completionPercent}%`,
            backgroundColor: universe.accentHex,
          }}
        />
      </div>
    </div>
  );
}
