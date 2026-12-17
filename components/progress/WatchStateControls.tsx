'use client';

import { useState } from 'react';
import { Bookmark, Check, Eye, Heart, RotateCcw, StickyNote } from 'lucide-react';
import { useWatchlist } from './WatchlistProvider';
import { WATCH_STATUS_META } from '@/lib/taxonomy';
import type { Title, WatchStatus } from '@/lib/types';

interface WatchStateControlsProps {
  title: Title;
  variant?: 'compact' | 'full';
}

export function WatchStateControls({
  title,
  variant = 'compact',
}: WatchStateControlsProps) {
  const { data, hydrated, setWatchStatus, setWatchNote, toggleFavorite } = useWatchlist();
  const current = hydrated ? data.watchStates[title.id] : undefined;
  const status: WatchStatus = current?.status ?? 'none';
  const isFav = hydrated ? data.favorites.titleIds.includes(title.id) : false;
  const seriesState = hydrated ? data.seriesProgress[title.id] : undefined;

  const [noteDraft, setNoteDraft] = useState(current?.note ?? '');
  const [noteOpen, setNoteOpen] = useState(false);

  const canMarkWatched = title.countsTowardProgress;

  const toggleQuickWatched = () => {
    if (!canMarkWatched) return;
    setWatchStatus(title.id, status === 'completed' ? 'none' : 'completed');
  };

  const togglePlanToWatch = () => {
    setWatchStatus(title.id, status === 'plan_to_watch' ? 'none' : 'plan_to_watch');
  };

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        {canMarkWatched ? (
          <button
            type="button"
            onClick={toggleQuickWatched}
            aria-pressed={status === 'completed' || status === 'rewatch'}
            aria-label={
              status === 'completed'
                ? `${title.titleDe}: als nicht gesehen markieren`
                : `${title.titleDe}: als gesehen markieren`
            }
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
              status === 'completed' || status === 'rewatch'
                ? 'border-emerald-400/55 bg-emerald-500/20 text-emerald-100'
                : 'border-white/15 bg-white/5 text-zinc-200 hover:border-emerald-400/45 hover:bg-emerald-950/35'
            }`}
          >
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{status === 'completed' ? 'Gesehen' : status === 'rewatch' ? 'Rewatch' : 'Gesehen'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={togglePlanToWatch}
            aria-pressed={status === 'plan_to_watch'}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
              status === 'plan_to_watch'
                ? 'border-sky-400/55 bg-sky-500/20 text-sky-100'
                : 'border-white/15 bg-white/5 text-zinc-200 hover:border-sky-400/45'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{status === 'plan_to_watch' ? 'Vorgemerkt' : 'Vormerken'}</span>
          </button>
        )}

        {canMarkWatched && (
          <button
            type="button"
            onClick={togglePlanToWatch}
            aria-pressed={status === 'plan_to_watch'}
            aria-label={`${title.titleDe}: auf Watchlist für später setzen`}
            title="Später ansehen"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
              status === 'plan_to_watch'
                ? 'border-sky-400/55 bg-sky-500/20 text-sky-100'
                : 'border-white/15 bg-white/5 text-zinc-300 hover:border-sky-400/45'
            }`}
          >
            <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">Später ansehen</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(title.id)}
          aria-pressed={isFav}
          aria-label={
            isFav
              ? `${title.titleDe} aus Favoriten entfernen`
              : `${title.titleDe} als Favorit markieren`
          }
          title={isFav ? 'Favorit entfernen' : 'Als Favorit markieren'}
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-2.5 py-2 transition ${
            isFav
              ? 'border-red-400/60 bg-red-500/20 text-red-200'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:border-red-400/50 hover:text-red-200'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-red-400 text-red-400' : ''}`} aria-hidden="true" />
        </button>

        {title.episodeCount && seriesState && seriesState.watchedEpisodes.length > 0 ? (
          <span className="w-full rounded bg-white/5 px-2 py-1 text-[11px] font-mono text-zinc-300">
            Folgen: {seriesState.watchedEpisodes.length} / {title.episodeCount}
          </span>
        ) : null}
      </div>
    );
  }

  // Full Detail Controls
  const states: { value: WatchStatus; label: string; icon: typeof Check; disabled?: boolean }[] = [
    { value: 'plan_to_watch', label: 'Später ansehen', icon: Bookmark },
    { value: 'in_progress', label: 'Begonnen', icon: Eye, disabled: !canMarkWatched },
    { value: 'completed', label: 'Gesehen', icon: Check, disabled: !canMarkWatched },
    { value: 'rewatch', label: 'Erneut ansehen', icon: RotateCcw, disabled: !canMarkWatched },
  ];

  return (
    <div className="panel-obsidian space-y-4 rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#f5f2eb]">Mein Watchlist-Status</h3>
          <p className="text-xs text-zinc-400">
            Lokal in diesem Browser gespeichert · aktuell:{' '}
            <strong className="text-zinc-200">{WATCH_STATUS_META[status].label}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(title.id)}
          aria-pressed={isFav}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            isFav
              ? 'border-red-400/60 bg-red-500/20 text-red-100'
              : 'border-white/15 bg-white/5 text-zinc-200 hover:border-red-400/50'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-red-400 text-red-400' : ''}`} aria-hidden="true" />
          <span>{isFav ? 'Favorit gespeichert' : 'Zu Favoriten'}</span>
        </button>
      </div>

      {!canMarkWatched && (
        <p className="rounded-xl border border-amber-400/30 bg-amber-950/30 px-3 py-2 text-xs text-amber-100">
          Dieser Eintrag ist noch nicht regulär veröffentlicht oder dient als Archiv-/Berichtseintrag.
          Er kann vorgemerkt werden, zählt aber nicht als gesehener Release.
        </p>
      )}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {states.map((item) => {
          const Icon = item.icon;
          const active = status === item.value;
          return (
            <button
              key={item.value}
              type="button"
              disabled={item.disabled}
              onClick={() => setWatchStatus(title.id, active ? 'none' : item.value)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                item.disabled
                  ? 'cursor-not-allowed border-white/5 bg-white/[0.02] text-zinc-600'
                  : active
                  ? 'border-red-400/65 bg-red-600/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                  : 'border-white/15 bg-white/5 text-zinc-200 hover:border-white/30'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Private local device note */}
      <div className="border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => {
            setNoteDraft(current?.note ?? '');
            setNoteOpen((prev) => !prev);
          }}
          aria-expanded={noteOpen}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white"
        >
          <StickyNote className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <span>
            {current?.note
              ? `Private Notiz bearbeiten („${current.note.slice(0, 32)}${current.note.length > 32 ? '…' : ''}“)`
              : 'Private Notiz hinzufügen (bleibt nur auf diesem Gerät)'}
          </span>
        </button>

        {noteOpen && (
          <div className="mt-2.5 space-y-2">
            <label htmlFor={`note-${title.id}`} className="sr-only">
              Private Notiz zu {title.titleDe}
            </label>
            <textarea
              id={`note-${title.id}`}
              rows={2}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="z. B. mit Freunden geschaut, Rewatch vor Doomsday…"
              className="w-full rounded-xl border border-white/15 bg-black/50 p-3 text-sm text-[#f5f2eb] placeholder:text-zinc-500"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setWatchNote(title.id, noteDraft.trim());
                  setNoteOpen(false);
                }}
                className="min-h-[44px] rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
              >
                Notiz speichern
              </button>
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                className="min-h-[44px] rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs text-zinc-300"
              >
                Abbrechen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
