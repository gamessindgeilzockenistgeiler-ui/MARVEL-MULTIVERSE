'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Compass, HardDrive, Heart, Sparkles } from 'lucide-react';
import { TITLES } from '@/data/titles';
import { UNIVERSES } from '@/data/universes';
import { computeUniverseProgress } from '@/lib/catalog';
import { useWatchlist } from './WatchlistProvider';
import { TitleCard } from '@/components/catalog/TitleCard';
import { ExportImportPanel } from './ExportImportPanel';
import type { WatchStatus } from '@/lib/types';

type ListTab = 'all_tracked' | 'plan_to_watch' | 'in_progress' | 'completed' | 'rewatch' | 'favorites';

export function MyListDashboard() {
  const { data, hydrated, storageModeLabel, storageError } = useWatchlist();
  const [activeTab, setActiveTab] = useState<ListTab>('all_tracked');

  const countableTitles = useMemo(() => TITLES.filter((t) => t.countsTowardProgress), []);

  const stats = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    let planned = 0;
    let rewatch = 0;

    for (const t of countableTitles) {
      const s: WatchStatus = data.watchStates[t.id]?.status ?? 'none';
      if (s === 'completed') completed++;
      else if (s === 'in_progress') inProgress++;
      else if (s === 'plan_to_watch') planned++;
      else if (s === 'rewatch') rewatch++;
    }

    // Include planned upcoming (announced) titles separately in planned count
    const upcomingPlanned = TITLES.filter(
      (t) => !t.countsTowardProgress && data.watchStates[t.id]?.status === 'plan_to_watch'
    ).length;

    const totalReleased = countableTitles.length;
    const totalSeen = completed + rewatch;
    const percent = totalReleased > 0 ? Math.round((totalSeen / totalReleased) * 100) : 0;

    return {
      totalReleased,
      totalSeen,
      inProgress,
      planned: planned + upcomingPlanned,
      rewatch,
      favorites: data.favorites.titleIds.length,
      percent,
    };
  }, [countableTitles, data]);

  const universeSummaries = useMemo(
    () =>
      UNIVERSES.map((u) => computeUniverseProgress(u, TITLES, data)).filter(
        (s) => s.releasedTotal > 0
      ),
    [data]
  );

  const visibleTitles = useMemo(() => {
    const favSet = new Set(data.favorites.titleIds);
    return TITLES.filter((t) => {
      const status = data.watchStates[t.id]?.status ?? 'none';
      const hasSeries = (data.seriesProgress[t.id]?.watchedEpisodes.length ?? 0) > 0;
      const isFav = favSet.has(t.id);

      if (activeTab === 'favorites') return isFav;
      if (activeTab === 'plan_to_watch') return status === 'plan_to_watch';
      if (activeTab === 'in_progress') return status === 'in_progress' || (hasSeries && status === 'none');
      if (activeTab === 'completed') return status === 'completed';
      if (activeTab === 'rewatch') return status === 'rewatch';
      return status !== 'none' || isFav || hasSeries;
    }).sort((a, b) => {
      const ua = data.watchStates[a.id]?.updatedAt ?? '';
      const ub = data.watchStates[b.id]?.updatedAt ?? '';
      return ub.localeCompare(ua);
    });
  }, [activeTab, data]);

  const tabs: { id: ListTab; label: string }[] = [
    { id: 'all_tracked', label: 'Alle Markierten' },
    { id: 'in_progress', label: 'Begonnen' },
    { id: 'plan_to_watch', label: 'Später ansehen' },
    { id: 'completed', label: 'Gesehen' },
    { id: 'rewatch', label: 'Rewatch' },
    { id: 'favorites', label: `Favoriten (${stats.favorites})` },
  ];

  return (
    <div className="space-y-8">
      {/* Honest Local Storage Banner */}
      <div className="panel-metal flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <HardDrive className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[#f5f2eb]">{storageModeLabel}</p>
            <p className="text-xs text-zinc-300">
              Kein Konto erforderlich. Unveröffentlichte, angekündigte oder nur berichtete Titel
              fließen nicht in Prozentwerte für gesehene Veröffentlichungen ein.
            </p>
            {storageError ? (
              <p role="alert" className="mt-2 text-xs font-medium text-red-200">
                {storageError}
              </p>
            ) : null}
          </div>
        </div>
        <Link
          href="#export-import"
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-3.5 text-xs font-semibold text-zinc-100 hover:border-red-400/50"
        >
          Export / Import ↓
        </Link>
      </div>

      {/* Overview Stats */}
      <section aria-label="Persönliche Statistik" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="panel-obsidian rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Erschienene Titel gesehen</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f5f2eb]">
            {hydrated ? `${stats.totalSeen} / ${stats.totalReleased}` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-emerald-300">{hydrated ? `${stats.percent}%` : 'Lädt…'}</p>
        </div>

        <div className="panel-obsidian rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Gerade begonnen</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f5f2eb]">
            {hydrated ? stats.inProgress : '—'}
          </p>
          <p className="mt-1 text-[11px] text-amber-200">Laufende Filme/Staffeln</p>
        </div>

        <div className="panel-obsidian rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Später ansehen</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f5f2eb]">
            {hydrated ? stats.planned : '—'}
          </p>
          <p className="mt-1 text-[11px] text-sky-200">Auf der Watchlist</p>
        </div>

        <div className="panel-obsidian rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Favoriten</p>
          <p className="mt-1 flex items-center gap-2 font-mono text-2xl font-bold text-[#f5f2eb]">
            <span>{hydrated ? stats.favorites : '—'}</span>
            <Heart className="h-4 w-4 text-red-400" aria-hidden="true" />
          </p>
          <p className="mt-1 text-[11px] text-zinc-400">Unabhängig vom Status</p>
        </div>
      </section>

      {/* Tracked Items Tabs & Grid */}
      <section aria-labelledby="tracked-items-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="tracked-items-heading" className="text-xl font-bold text-[#f5f2eb]">
            Deine Titel &amp; Serienstände
          </h2>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Watchlist-Ansichten">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-xl border px-3 text-xs font-medium transition ${
                  activeTab === tab.id
                    ? 'border-red-500 bg-red-700/80 text-white'
                    : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {!hydrated ? (
          <div className="panel-obsidian rounded-2xl p-8 text-sm text-zinc-400">
            Lokaler Watchlist-Stand wird geladen…
          </div>
        ) : visibleTitles.length === 0 ? (
          <div className="panel-obsidian flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
            <Sparkles className="mb-3 h-7 w-7 text-red-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#f5f2eb]">
              In dieser Kategorie ist noch kein Titel gespeichert
            </h3>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
              Markiere im Katalog oder auf einer Universumsseite Filme als gesehen, merke kommende
              Veröffentlichungen vor oder speichere deinen Episodenstand.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Link
                href="/watchlist"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-red-700 px-5 text-xs font-semibold text-white hover:bg-red-600"
              >
                Katalog entdecken
              </Link>
              <Link
                href="/universes"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-medium text-zinc-200"
              >
                Universen wählen
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTitles.map((title) => (
              <TitleCard key={title.id} title={title} />
            ))}
          </div>
        )}
      </section>

      {/* Progress per Universe */}
      <section aria-labelledby="universe-progress-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-red-400" aria-hidden="true" />
          <h2 id="universe-progress-heading" className="text-xl font-bold text-[#f5f2eb]">
            Fortschritt nach Universum &amp; Reihe
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {universeSummaries.map((s) => (
            <div key={s.universe.id} className="panel-obsidian rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/universes/${s.universe.slug}`}
                  className="text-sm font-bold text-[#f5f2eb] hover:text-red-300"
                >
                  {s.universe.shortName}
                </Link>
                <span className="font-mono text-xs text-zinc-300">
                  {hydrated ? `${s.completedCount}/${s.releasedTotal} (${s.completionPercent}%)` : '—'}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: hydrated ? `${s.completionPercent}%` : '0%',
                    backgroundColor: s.universe.accentHex,
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span>
                  {s.inProgressCount} begonnen · {s.plannedCount} geplant
                </span>
                <Link
                  href={`/watchlist?universe=${s.universe.id}&watch=open_released`}
                  className="text-red-300 hover:underline"
                >
                  Offene ansehen →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ExportImportPanel />
    </div>
  );
}
