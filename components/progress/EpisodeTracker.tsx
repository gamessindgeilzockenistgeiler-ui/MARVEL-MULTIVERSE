'use client';

import { CheckSquare, Square } from 'lucide-react';
import { useWatchlist } from './WatchlistProvider';
import type { Title } from '@/lib/types';

export function EpisodeTracker({ title }: { title: Title }) {
  const { data, hydrated, toggleEpisode, setAllEpisodesWatched } = useWatchlist();

  if (!title.episodeCount || title.episodeCount <= 0) {
    return null;
  }

  const total = title.episodeCount;
  const watchedList = hydrated ? data.seriesProgress[title.id]?.watchedEpisodes ?? [] : [];
  const watchedSet = new Set(watchedList);
  const percent = Math.round((watchedList.length / total) * 100);
  const allWatched = watchedList.length >= total;

  return (
    <section
      aria-labelledby="episode-progress-heading"
      className="panel-obsidian space-y-4 rounded-2xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="episode-progress-heading" className="text-sm font-semibold text-[#f5f2eb]">
            Folgenfortschritt ({title.seasonNumber ? `Staffel ${title.seasonNumber} · ` : ''}{total} Episoden)
          </h3>
          <p className="text-xs text-zinc-400">
            {watchedList.length} von {total} Folgen als gesehen markiert ({percent}%)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAllEpisodesWatched(title.id, total, !allWatched)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-emerald-400/50"
        >
          {allWatched ? (
            <CheckSquare className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          ) : (
            <Square className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          )}
          <span>{allWatched ? 'Alle abwählen' : 'Alle Folgen gesehen'}</span>
        </button>
      </div>

      {/* Progress meter */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-600 to-emerald-400 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Episode buttons — touch-friendly 44px minimum height */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
        {Array.from({ length: total }, (_, idx) => idx + 1).map((ep) => {
          const done = watchedSet.has(ep);
          return (
            <button
              key={ep}
              type="button"
              onClick={() => toggleEpisode(title.id, ep, total)}
              aria-pressed={done}
              aria-label={`Folge ${ep} von ${title.titleDe} ${done ? 'als ungesehen markieren' : 'als gesehen markieren'}`}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border px-2 py-2 font-mono text-xs font-semibold transition ${
                done
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                  : 'border-white/12 bg-white/[0.04] text-zinc-300 hover:border-white/30'
              }`}
            >
              {done ? `✓ F${ep}` : `Folge ${ep}`}
            </button>
          );
        })}
      </div>
    </section>
  );
}
