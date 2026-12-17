'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { TITLES } from '@/data/titles';
import { UNIVERSES, UNIVERSES_BY_ID } from '@/data/universes';
import {
  DEFAULT_CATALOG_FILTER,
  filterAndSortTitles,
  getAllFranchises,
  getAllYearsAndDecades,
  parseCatalogSearchParams,
  serializeCatalogSearchParams,
  type CatalogFilterState,
  type CatalogSort,
} from '@/lib/catalog';
import {
  CANON_CONFIDENCE_META,
  FORMAT_LABELS,
  MEDIUM_LABELS,
  RELEASE_STATUS_META,
} from '@/lib/taxonomy';
import { useBackToClose } from '@/lib/use-back-to-close';
import { useWatchlist } from '@/components/progress/WatchlistProvider';
import { TitleCard } from './TitleCard';
import type {
  CanonConfidence,
  MediaMedium,
  ReleaseStatus,
  TitleFormat,
  UniverseId,
} from '@/lib/types';

export function CatalogExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const { data: userData, hydrated } = useWatchlist();

  // Derive current filter directly from URL searchParams
  const urlFilter = useMemo<CatalogFilterState>(() => {
    const obj: Record<string, string | string[] | undefined> = {};
    searchParams.forEach((value, key) => {
      obj[key] = value;
    });
    return parseCatalogSearchParams(obj);
  }, [searchParams]);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [sheetDraft, setSheetDraft] = useState<CatalogFilterState>(urlFilter);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);

  useBackToClose(mobileSheetOpen, () => setMobileSheetOpen(false), 'catalog-filter-sheet');

  useEffect(() => {
    if (mobileSheetOpen) {
      sheetCloseRef.current?.focus();
    }
  }, [mobileSheetOpen]);

  const applyFilter = (next: CatalogFilterState) => {
    const params = serializeCatalogSearchParams(next);
    const qs = params.toString();
    router.replace(qs ? `/watchlist?${qs}` : '/watchlist', { scroll: false });
  };

  const updateField = <K extends keyof CatalogFilterState>(
    key: K,
    value: CatalogFilterState[K]
  ) => {
    const next = { ...urlFilter, [key]: value };
    if (key === 'canon' && value === 'unreleased_or_archive') {
      next.includeArchive = true;
    }
    if (
      key === 'status' &&
      (value === 'reported' || value === 'rumored' || value === 'inactive_uncertain')
    ) {
      next.includeSpeculative = true;
    }
    applyFilter(next);
  };

  const franchises = useMemo(() => getAllFranchises(), []);
  const years = useMemo(() => getAllYearsAndDecades(), []);

  const results = useMemo(
    () => filterAndSortTitles(TITLES, urlFilter, hydrated ? userData : undefined),
    [urlFilter, hydrated, userData]
  );

  // Active Filter Chips
  const activeChips = useMemo(() => {
    const chips: { label: string; onClear: () => void }[] = [];
    if (urlFilter.q) {
      chips.push({
        label: `Suche: „${urlFilter.q}“`,
        onClear: () => updateField('q', ''),
      });
    }
    if (urlFilter.universe !== 'all') {
      chips.push({
        label: `Universum: ${UNIVERSES_BY_ID[urlFilter.universe]?.shortName ?? urlFilter.universe}`,
        onClear: () => updateField('universe', 'all'),
      });
    }
    if (urlFilter.franchise !== 'all') {
      const f = franchises.find((item) => item.id === urlFilter.franchise);
      chips.push({
        label: `Reihe: ${f?.label ?? urlFilter.franchise}`,
        onClear: () => updateField('franchise', 'all'),
      });
    }
    if (urlFilter.format !== 'all') {
      chips.push({
        label: `Format: ${FORMAT_LABELS[urlFilter.format]}`,
        onClear: () => updateField('format', 'all'),
      });
    }
    if (urlFilter.medium !== 'all') {
      chips.push({
        label: `Medium: ${MEDIUM_LABELS[urlFilter.medium]}`,
        onClear: () => updateField('medium', 'all'),
      });
    }
    if (urlFilter.status !== 'all') {
      chips.push({
        label: `Status: ${RELEASE_STATUS_META[urlFilter.status].shortLabel}`,
        onClear: () => updateField('status', 'all'),
      });
    }
    if (urlFilter.canon !== 'all') {
      chips.push({
        label: `Kanon: ${CANON_CONFIDENCE_META[urlFilter.canon].shortLabel}`,
        onClear: () => updateField('canon', 'all'),
      });
    }
    if (urlFilter.year) {
      chips.push({
        label: `Jahr: ${urlFilter.year}`,
        onClear: () => updateField('year', ''),
      });
    }
    if (urlFilter.storyEra !== 'all') {
      chips.push({
        label: `Erzählzeit: ${urlFilter.storyEra}`,
        onClear: () => updateField('storyEra', 'all'),
      });
    }
    if (urlFilter.watch !== 'all') {
      chips.push({
        label: `Watchlist-Filter: ${urlFilter.watch}`,
        onClear: () => updateField('watch', 'all'),
      });
    }
    if (urlFilter.includeSpeculative) {
      chips.push({
        label: 'Inkl. Berichte & Gerüchte',
        onClear: () => updateField('includeSpeculative', false),
      });
    }
    if (urlFilter.includeArchive) {
      chips.push({
        label: 'Inkl. unveröffentlichtes Archiv',
        onClear: () => updateField('includeArchive', false),
      });
    }
    return chips;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlFilter, franchises]);

  const resetAll = () => {
    setSheetDraft(DEFAULT_CATALOG_FILTER);
    applyFilter(DEFAULT_CATALOG_FILTER);
  };

  return (
    <div className="space-y-6">
      {/* Top Search & Controls Bar */}
      <div className="panel-obsidian rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="catalog-search" className="sr-only">
              Katalog durchsuchen nach Titel, Figur, Jahr, Studio oder Reihe
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={urlFilter.q}
              onChange={(e) => updateField('q', e.target.value)}
              placeholder="Titel, Figur, Schauspieler, Studio, Jahr oder Reihe suchen…"
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-black/50 pr-10 pl-10 text-sm text-[#f5f2eb] placeholder:text-zinc-500 focus:border-red-500/60 focus:outline-none"
            />
            {urlFilter.q ? (
              <button
                type="button"
                onClick={() => updateField('q', '')}
                aria-label="Suchtext löschen"
                className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => {
                setSheetDraft(urlFilter);
                setMobileSheetOpen(true);
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/45 bg-red-950/40 px-4 py-2 text-xs font-semibold text-[#f5f2eb] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-red-400" aria-hidden="true" />
              <span>Filter ({activeChips.length})</span>
            </button>

            <label htmlFor="catalog-sort" className="sr-only">
              Sortierung wählen
            </label>
            <select
              id="catalog-sort"
              value={urlFilter.sort}
              onChange={(e) => updateField('sort', e.target.value as CatalogSort)}
              className="min-h-[44px] rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs font-medium text-[#f5f2eb]"
            >
              <option value="release-desc">Release: Neu → Alt</option>
              <option value="release-asc">Release: Alt → Neu</option>
              <option value="story-asc">Erzählchronologie (wo belegt)</option>
              <option value="title-asc">Titel: A → Z</option>
              <option value="personal">Mein Watchlist-Status</option>
            </select>

            <div className="inline-flex rounded-xl border border-white/15 bg-zinc-900 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Kartenansicht"
                className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg px-2.5 text-xs ${
                  viewMode === 'grid'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="Kompakte Listenansicht"
                className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg px-2.5 text-xs ${
                  viewMode === 'list'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Filter Grid */}
        <div className="mt-4 hidden gap-3 border-t border-white/10 pt-4 lg:grid lg:grid-cols-4 xl:grid-cols-5">
          <div>
            <label htmlFor="f-universe" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Universum / Kontinuität
            </label>
            <select
              id="f-universe"
              value={urlFilter.universe}
              onChange={(e) => updateField('universe', e.target.value as UniverseId | 'all')}
              className="min-h-[40px] w-full rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-[#f5f2eb]"
            >
              <option value="all">Alle Universen</option>
              {UNIVERSES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName} — {u.eraLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="f-format" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Format &amp; Medium
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <select
                id="f-format"
                value={urlFilter.format}
                onChange={(e) => updateField('format', e.target.value as TitleFormat | 'all')}
                className="min-h-[40px] rounded-lg border border-white/15 bg-zinc-900 px-2 text-xs text-[#f5f2eb]"
              >
                <option value="all">Alle Formate</option>
                {Object.entries(FORMAT_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
              <select
                aria-label="Medium"
                value={urlFilter.medium}
                onChange={(e) => updateField('medium', e.target.value as MediaMedium | 'all')}
                className="min-h-[40px] rounded-lg border border-white/15 bg-zinc-900 px-2 text-xs text-[#f5f2eb]"
              >
                <option value="all">Alle Medien</option>
                <option value="live_action">Live-Action</option>
                <option value="animation">Animation</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="f-status" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Veröffentlichungsstatus
            </label>
            <select
              id="f-status"
              value={urlFilter.status}
              onChange={(e) => updateField('status', e.target.value as ReleaseStatus | 'all')}
              className="min-h-[40px] w-full rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-[#f5f2eb]"
            >
              <option value="all">Alle regulären Status</option>
              {Object.values(RELEASE_STATUS_META).map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="f-canon" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Kanon-Sicherheit
            </label>
            <select
              id="f-canon"
              value={urlFilter.canon}
              onChange={(e) => updateField('canon', e.target.value as CanonConfidence | 'all')}
              className="min-h-[40px] w-full rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-[#f5f2eb]"
            >
              <option value="all">Alle Kanon-Stufen</option>
              {Object.values(CANON_CONFIDENCE_META).map((c) => (
                <option key={c.value} value={c.value}>
                  {c.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="f-watch" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Watchlist &amp; Jahr
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <select
                id="f-watch"
                value={urlFilter.watch}
                onChange={(e) =>
                  updateField('watch', e.target.value as CatalogFilterState['watch'])
                }
                className="min-h-[40px] rounded-lg border border-white/15 bg-zinc-900 px-2 text-xs text-[#f5f2eb]"
              >
                <option value="all">Mein Stand: Alle</option>
                <option value="open_released">Offen (Erschienen)</option>
                <option value="plan_to_watch">Später ansehen</option>
                <option value="in_progress">Begonnen</option>
                <option value="completed">Gesehen</option>
                <option value="rewatch">Rewatch</option>
                <option value="favorites">Favoriten</option>
              </select>
              <select
                aria-label="Jahr oder Dekade"
                value={urlFilter.year}
                onChange={(e) => updateField('year', e.target.value)}
                className="min-h-[40px] rounded-lg border border-white/15 bg-zinc-900 px-2 text-xs text-[#f5f2eb]"
              >
                <option value="">Alle Jahre</option>
                <option value="2020s">2020er</option>
                <option value="2010s">2010er</option>
                <option value="2000s">2000er</option>
                <option value="1990s">1990er &amp; früher</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="f-franchise" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Franchise / Figur
            </label>
            <select
              id="f-franchise"
              value={urlFilter.franchise}
              onChange={(e) => updateField('franchise', e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-[#f5f2eb]"
            >
              <option value="all">Alle Franchises</option>
              {franchises.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label} ({f.count})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="f-era" className="mb-1 block text-[11px] font-medium text-zinc-400">
              Erzählzeitraum
            </label>
            <select
              id="f-era"
              value={urlFilter.storyEra}
              onChange={(e) =>
                updateField('storyEra', e.target.value as CatalogFilterState['storyEra'])
              }
              className="min-h-[40px] w-full rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-[#f5f2eb]"
            >
              <option value="all">Alle Erzählzeiträume</option>
              <option value="historical">Historisch (vor 2000)</option>
              <option value="2000-2015">2000 – 2015</option>
              <option value="2016-2023">2016 – 2023</option>
              <option value="2024-plus">Ab 2024</option>
              <option value="branch-multiverse">Zweige / Multiversum</option>
              <option value="unknown">Unbekannt / Strittig</option>
            </select>
          </div>

          <div className="flex flex-col justify-end gap-1.5 lg:col-span-2 xl:col-span-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={urlFilter.includeSpeculative}
                  onChange={(e) => updateField('includeSpeculative', e.target.checked)}
                  className="h-4 w-4 rounded border-white/25 bg-zinc-900 accent-red-600"
                />
                <span>Berichte &amp; Gerüchte anzeigen</span>
              </label>

              <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={urlFilter.includeArchive}
                  onChange={(e) => updateField('includeArchive', e.target.checked)}
                  className="h-4 w-4 rounded border-white/25 bg-zinc-900 accent-red-600"
                />
                <span>Unveröffentlichtes Archiv (z. B. FF 1994)</span>
              </label>

              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:border-red-400/50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurücksetzen</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Chips + Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-zinc-300">
            <strong className="text-[#f5f2eb]">{results.length}</strong> Treffer (einmalig gezählt)
          </span>

          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onClear}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-red-500/40 bg-red-950/40 px-3 py-1 text-xs text-red-100 hover:bg-red-900/50"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="text-xs font-medium text-red-300 underline-offset-4 hover:underline"
          >
            Alle Filter löschen
          </button>
        )}
      </div>

      {/* Results Grid / List / Empty State */}
      {results.length === 0 ? (
        <div className="panel-obsidian flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
          <Filter className="mb-3 h-8 w-8 text-zinc-500" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#f5f2eb]">Keine passenden Titel gefunden</h2>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Die aktuelle Kombination aus Suche und Filtern liefert keine Einträge. Gerüchte,
            Branchenberichte und unveröffentlichte Archivobjekte sind standardmäßig ausgeblendet.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Filter zurücksetzen</span>
            </button>
            {!urlFilter.includeSpeculative && (
              <button
                type="button"
                onClick={() => updateField('includeSpeculative', true)}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200"
              >
                Berichte &amp; Gerüchte einschließen
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((title) => (
            <TitleCard key={title.id} title={title} view="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((title) => (
            <TitleCard key={title.id} title={title} view="list" />
          ))}
        </div>
      )}

      {/* Mobile Touch Filter Sheet / Panel */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Katalog-Filter"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
              onClick={() => setMobileSheetOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
              className="panel-obsidian absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col rounded-t-2xl border-t border-white/20"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <h2 className="text-base font-bold text-[#f5f2eb]">Filter auswählen</h2>
                  <p className="text-xs text-zinc-400">URL wird beim Anwenden aktualisiert</p>
                </div>
                <button
                  ref={sheetCloseRef}
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Schließen"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-200"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <div>
                  <label htmlFor="m-universe" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                    Universum / Kontinuität
                  </label>
                  <select
                    id="m-universe"
                    value={sheetDraft.universe}
                    onChange={(e) =>
                      setSheetDraft((d) => ({
                        ...d,
                        universe: e.target.value as UniverseId | 'all',
                      }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                  >
                    <option value="all">Alle Universen</option>
                    {UNIVERSES.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="m-format" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      Format
                    </label>
                    <select
                      id="m-format"
                      value={sheetDraft.format}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          format: e.target.value as TitleFormat | 'all',
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                    >
                      <option value="all">Alle</option>
                      {Object.entries(FORMAT_LABELS).map(([k, lbl]) => (
                        <option key={k} value={k}>
                          {lbl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="m-medium" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      Medium
                    </label>
                    <select
                      id="m-medium"
                      value={sheetDraft.medium}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          medium: e.target.value as MediaMedium | 'all',
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                    >
                      <option value="all">Alle</option>
                      <option value="live_action">Realfilm</option>
                      <option value="animation">Animation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="m-status" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                    Veröffentlichungsstatus
                  </label>
                  <select
                    id="m-status"
                    value={sheetDraft.status}
                    onChange={(e) =>
                      setSheetDraft((d) => ({
                        ...d,
                        status: e.target.value as ReleaseStatus | 'all',
                      }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                  >
                    <option value="all">Alle regulären Status</option>
                    {Object.values(RELEASE_STATUS_META).map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="m-canon" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                    Kanon-Sicherheit
                  </label>
                  <select
                    id="m-canon"
                    value={sheetDraft.canon}
                    onChange={(e) =>
                      setSheetDraft((d) => ({
                        ...d,
                        canon: e.target.value as CanonConfidence | 'all',
                      }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                  >
                    <option value="all">Alle Kanon-Stufen</option>
                    {Object.values(CANON_CONFIDENCE_META).map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="m-watch" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      Mein Status
                    </label>
                    <select
                      id="m-watch"
                      value={sheetDraft.watch}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          watch: e.target.value as CatalogFilterState['watch'],
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                    >
                      <option value="all">Alle</option>
                      <option value="open_released">Offen</option>
                      <option value="plan_to_watch">Später</option>
                      <option value="in_progress">Begonnen</option>
                      <option value="completed">Gesehen</option>
                      <option value="favorites">Favoriten</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="m-era" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      Erzählzeitraum
                    </label>
                    <select
                      id="m-era"
                      value={sheetDraft.storyEra}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          storyEra: e.target.value as CatalogFilterState['storyEra'],
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                    >
                      <option value="all">Alle</option>
                      <option value="historical">Vor 2000</option>
                      <option value="2000-2015">2000–2015</option>
                      <option value="2016-2023">2016–2023</option>
                      <option value="2024-plus">Ab 2024</option>
                      <option value="branch-multiverse">Zweige / Multiversum</option>
                      <option value="unknown">Unbekannt</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="m-franchise" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                    Franchise
                  </label>
                  <select
                    id="m-franchise"
                    value={sheetDraft.franchise}
                    onChange={(e) =>
                      setSheetDraft((d) => ({ ...d, franchise: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-zinc-900 px-3 text-sm text-[#f5f2eb]"
                  >
                    <option value="all">Alle Franchises</option>
                    {franchises.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label} ({f.count})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2.5 rounded-xl border border-white/10 bg-black/40 p-3.5">
                  <label className="flex min-h-[44px] items-center gap-3 text-sm text-zinc-200">
                    <input
                      type="checkbox"
                      checked={sheetDraft.includeSpeculative}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          includeSpeculative: e.target.checked,
                        }))
                      }
                      className="h-5 w-5 rounded accent-red-600"
                    />
                    <span>Berichte &amp; Gerüchte einschließen</span>
                  </label>

                  <label className="flex min-h-[44px] items-center gap-3 text-sm text-zinc-200">
                    <input
                      type="checkbox"
                      checked={sheetDraft.includeArchive}
                      onChange={(e) =>
                        setSheetDraft((d) => ({
                          ...d,
                          includeArchive: e.target.checked,
                        }))
                      }
                      className="h-5 w-5 rounded accent-red-600"
                    />
                    <span>Unveröffentlichtes Archiv (z. B. FF 1994)</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 bg-black/60 px-5 py-3">
                <button
                  type="button"
                  onClick={() => setSheetDraft(DEFAULT_CATALOG_FILTER)}
                  className="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-200"
                >
                  Zurücksetzen
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  className="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-300"
                >
                  Schließen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = { ...sheetDraft, q: urlFilter.q.trim() };
                    applyFilter(next);
                    setMobileSheetOpen(false);
                  }}
                  className="min-h-[44px] rounded-xl bg-red-700 px-3 text-xs font-semibold text-white hover:bg-red-600"
                >
                  Anwenden
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
