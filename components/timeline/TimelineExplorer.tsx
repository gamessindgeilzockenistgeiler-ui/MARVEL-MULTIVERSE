'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Clock3,
  Eye,
  Film,
  GitBranch,
  Tv,
} from 'lucide-react';
import { TITLES } from '@/data/titles';
import {
  buildTimelineData,
  isSeriesFormat,
  type TimelineMediaFilter,
  type TimelineMode,
} from '@/lib/chronology';
import { FORMAT_LABELS, formatReleaseDate } from '@/lib/taxonomy';
import { CanonBadge, ReleaseStatusBadge, WatchStatusBadge } from '@/components/shell/StatusBadges';
import { WatchStateControls } from '@/components/progress/WatchStateControls';
import { useWatchlist } from '@/components/progress/WatchlistProvider';
import type { Title } from '@/lib/types';

const MEDIA_FILTERS: { id: TimelineMediaFilter; label: string; icon: typeof Film }[] = [
  { id: 'all', label: 'ALLE', icon: GitBranch },
  { id: 'films', label: 'NUR FILME', icon: Film },
  { id: 'series', label: 'NUR SERIEN', icon: Tv },
];

function parseMediaFilter(value: string | null): TimelineMediaFilter {
  if (value === 'films' || value === 'series') return value;
  return 'all';
}

function getSeriesDetail(title: Title): string | null {
  if (!isSeriesFormat(title.format)) return null;
  const season = title.seasonNumber ? `Staffel ${title.seasonNumber}` : FORMAT_LABELS[title.format];
  const episodes = title.episodeCount
    ? `${title.episodeCount} ${title.episodeCount === 1 ? 'Folge' : 'Folgen'}`
    : null;
  return episodes ? `${season} · ${episodes}` : season;
}

function formatSegmentYear(year: number): string {
  if (year < 0) return `${Math.abs(year)} v. Chr.`;
  return String(year);
}

export function TimelineExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const { data: userData, hydrated } = useWatchlist();

  const mode: TimelineMode = searchParams.get('mode') === 'release' ? 'release' : 'story';
  const mediaFilter = parseMediaFilter(searchParams.get('type'));
  const [focusedTitle, setFocusedTitle] = useState<Title | null>(null);

  const syncUrl = (nextMode: TimelineMode, nextFilter: TimelineMediaFilter) => {
    const params = new URLSearchParams();
    if (nextMode !== 'story') params.set('mode', nextMode);
    if (nextFilter !== 'all') params.set('type', nextFilter);
    const query = params.toString();
    router.replace(query ? `/timeline?${query}` : '/timeline', { scroll: false });
  };

  const timeline = useMemo(
    () => buildTimelineData(TITLES, mode, mediaFilter),
    [mode, mediaFilter]
  );

  const visibleFocus = focusedTitle && timeline.entries.some((entry) => entry.title.id === focusedTitle.id)
    ? focusedTitle
    : null;

  return (
    <div className="space-y-6">
      <section aria-label="Master-Timeline-Einstellungen" className="panel-obsidian space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0 space-y-2">
            <p className="section-kicker">Eine Zeitlinie · viele Kontinuitäten</p>
            <h2 className="font-display text-xl font-bold text-[#f5f2eb] sm:text-2xl">
              Filtere die Master-Timeline
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Filme und Serien stehen gemeinsam nach ihrer dokumentierten Handlungszeit. Das
              Universum bleibt als Orientierung an jeder Karte markiert; es erzeugt keine eigene
              Spur. Alternative Zeitlinien und offene Datierungen werden transparent gekennzeichnet.
            </p>
          </div>

          <div className="min-w-0 space-y-2">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
              Inhalt
            </p>
            <div role="group" aria-label="Timeline-Inhalte auswählen" className="grid grid-cols-3 gap-1 rounded-xl border border-white/15 bg-black/55 p-1">
              {MEDIA_FILTERS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => syncUrl(mode, id)}
                  aria-pressed={mediaFilter === id}
                  className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[10px] font-bold tracking-wide transition sm:min-w-28 sm:px-3 sm:text-xs ${
                    mediaFilter === id
                      ? 'bg-gradient-to-br from-red-700 to-red-900 text-white shadow-[0_4px_18px_rgba(127,29,29,0.28)]'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
              Sortierung
            </span>
            <button
              type="button"
              onClick={() => syncUrl('story', mediaFilter)}
              aria-pressed={mode === 'story'}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                mode === 'story'
                  ? 'border-red-300/35 bg-red-950/60 text-red-100'
                  : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              Handlungszeit
            </button>
            <button
              type="button"
              onClick={() => syncUrl('release', mediaFilter)}
              aria-pressed={mode === 'release'}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                mode === 'release'
                  ? 'border-red-300/35 bg-red-950/60 text-red-100'
                  : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Veröffentlichungen
            </button>
          </div>

          <p aria-live="polite" className="font-mono text-[11px] text-zinc-400 sm:text-right">
            {timeline.totalEntries} {mediaFilter === 'series' ? 'Serien' : mediaFilter === 'films' ? 'Filme' : 'Einträge'} · eine gemeinsame Timeline
          </p>
        </div>

        {mode === 'story' && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-950/25 p-3 text-xs leading-relaxed text-amber-100/90">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <p>
              <strong>Chronologie mit Unsicherheiten:</strong> Bekannte und ungefähre Storyjahre
              erscheinen an ihrer zeitlichen Position. Multiversale Geschichten und Titel ohne
              belastbare Storydatierung stehen markiert am Ende. Serien werden anhand der erfassten
              Staffel- oder Serien-Datensätze sortiert; einzelne Folgen haben keine eigenen
              Storydaten in der vorhandenen Datenbank.
            </p>
          </div>
        )}
      </section>

      {timeline.totalEntries === 0 ? (
        <div className="panel-obsidian rounded-2xl p-8 text-center text-sm text-zinc-400">
          Für diese Auswahl gibt es keine Timeline-Einträge.
        </div>
      ) : (
        <div className={`grid min-w-0 gap-6 ${visibleFocus ? 'lg:grid-cols-[minmax(0,1fr)_21rem]' : 'grid-cols-1'}`}>
          <div className="relative min-w-0 space-y-8 pl-7 sm:pl-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-red-500/0 via-red-400/65 to-red-800/0 shadow-[0_0_12px_rgba(248,113,113,0.25)] sm:left-[13px]"
            />

            {timeline.buckets.map((bucket, bucketIndex) => (
              <motion.section
                key={bucket.key}
                aria-label={`Zeitabschnitt ${bucket.label}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.38, delay: reduceMotion ? 0 : Math.min(bucketIndex * 0.015, 0.15) }}
                className="space-y-3"
              >
                <div className="relative z-10 flex min-h-7 items-center gap-3">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border bg-[#09090c] ${bucket.isUncertainGroup ? 'border-amber-400/50 text-amber-300' : 'border-red-400/55 text-red-300'}`}>
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h2 className="font-display text-base font-bold text-[#f5f2eb] sm:text-lg">
                      {bucket.label}
                    </h2>
                    <span className="font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                      {bucket.entries.length} {bucket.entries.length === 1 ? 'Titel' : 'Titel'}
                    </span>
                  </div>
                </div>

                {bucket.subtitle ? (
                  <p className="ml-9 max-w-3xl text-[11px] leading-relaxed text-amber-200/75 sm:ml-11 sm:text-xs">
                    {bucket.subtitle}
                  </p>
                ) : null}

                <div className="space-y-3">
                  {bucket.entries.map((entry) => {
                    const title = entry.title;
                    const isFocused = visibleFocus?.id === title.id;
                    const watchStatus = hydrated
                      ? userData.watchStates[title.id]?.status ?? 'none'
                      : 'none';
                    const seriesDetail = getSeriesDetail(title);

                    return (
                      <article
                        key={title.id}
                        className="relative z-10 grid min-w-0 grid-cols-[24px_minmax(0,1fr)] items-stretch gap-3 sm:grid-cols-[28px_minmax(0,1fr)] sm:gap-4"
                      >
                        <div className="flex justify-center pt-5" aria-hidden="true">
                          <span className={`h-3 w-3 shrink-0 rounded-full border-2 border-[#09090c] ring-2 ${isFocused ? 'bg-red-200 ring-red-400/90' : entry.uncertaintyTag ? 'bg-amber-300 ring-amber-500/35' : 'bg-red-400 ring-red-500/30'}`} />
                        </div>

                        <div className={`panel-obsidian min-w-0 space-y-3 rounded-2xl border p-3.5 transition-colors sm:p-4 ${isFocused ? 'border-red-400/60 bg-red-950/20' : 'border-white/[0.09] hover:border-white/20'}`}>
                          <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-3 gap-y-2">
                            <div className="min-w-0 space-y-2">
                              <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-[10px] sm:gap-2 sm:text-[11px]">
                                <span
                                  className="h-2 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: entry.primaryUniverse.accentHex }}
                                  aria-hidden="true"
                                />
                                <Link
                                  href={`/universes/${entry.primaryUniverse.slug}`}
                                  className="max-w-full truncate rounded-full border border-white/10 bg-black/30 px-2 py-0.5 font-semibold tracking-[0.08em] text-red-200 uppercase hover:border-red-300/35 hover:text-white"
                                  title={entry.primaryUniverse.name}
                                >
                                  {entry.primaryUniverse.shortName}
                                </Link>
                                <span className="text-zinc-600" aria-hidden="true">·</span>
                                <span className="text-zinc-400">{seriesDetail ?? FORMAT_LABELS[title.format]}</span>
                                {entry.uncertaintyTag ? (
                                  <span className="rounded-full border border-amber-300/25 bg-amber-950/35 px-2 py-0.5 text-amber-100">
                                    {entry.uncertaintyTag}
                                  </span>
                                ) : null}
                              </div>

                              <h3 className="break-words font-display text-base font-bold leading-snug text-[#f5f2eb] sm:text-lg">
                                <Link href={`/titles/${title.slug}`} className="hover:text-red-200">
                                  {title.titleDe}
                                </Link>
                              </h3>
                            </div>

                            <WatchStatusBadge status={watchStatus} />
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            <ReleaseStatusBadge status={title.releaseStatus} compact />
                            <CanonBadge confidence={title.canonConfidence} compact />
                          </div>

                          <div className="grid min-w-0 gap-x-4 gap-y-1.5 text-[11px] text-zinc-300 sm:grid-cols-2 sm:text-xs">
                            <p className="min-w-0 break-words">
                              <span className="text-zinc-500">Erzählzeit:</span>{' '}
                              <span>{title.storyDate.display}</span>
                            </p>
                            <p className="min-w-0 break-words">
                              <span className="text-zinc-500">Veröffentlichung:</span>{' '}
                              <span className="font-mono">{formatReleaseDate(title.releases[0])}</span>
                            </p>
                          </div>

                          <p className="text-xs leading-relaxed text-zinc-400">{title.canonNote}</p>

                          {title.storySegments && title.storySegments.length > 0 ? (
                            <details className="rounded-xl border border-white/[0.08] bg-black/25 px-3 py-2 text-[11px]">
                              <summary className="min-h-7 cursor-pointer content-center font-semibold text-zinc-300 marker:text-red-300">
                                Zeitlinien-Ebenen und Storyspannen
                              </summary>
                              <div className="space-y-2 pb-1 pt-2">
                                {title.storySegments.map((segment, index) => (
                                  <p key={`${segment.label}-${index}`} className="break-words leading-relaxed text-zinc-400">
                                    <strong className="text-red-200">{segment.label}:</strong>{' '}
                                    {segment.yearStart !== undefined ? formatSegmentYear(segment.yearStart) : segment.branchLabel ?? 'Keine genaue Jahresangabe'}
                                    {segment.yearEnd !== undefined ? `–${formatSegmentYear(segment.yearEnd)}` : ''}
                                    {segment.note ? ` · ${segment.note}` : ''}
                                  </p>
                                ))}
                              </div>
                            </details>
                          ) : null}

                          <div className="flex flex-col gap-2 border-t border-white/[0.08] pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <WatchStateControls title={title} variant="compact" />
                            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                              <button
                                type="button"
                                onClick={() => setFocusedTitle(title)}
                                aria-pressed={isFocused}
                                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-[11px] font-medium text-zinc-300 hover:border-red-300/35 hover:text-white"
                              >
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                Details
                              </button>
                              <Link
                                href={`/titles/${title.slug}`}
                                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-red-300/20 bg-red-950/25 px-3 text-[11px] font-semibold text-red-100 hover:border-red-300/45 hover:bg-red-950/45"
                              >
                                Quellen <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </motion.section>
            ))}
          </div>

          {visibleFocus ? (
            <aside aria-label="Ausgewählter Timeline-Eintrag" className="hidden lg:block">
              <div className="panel-metal sticky top-20 space-y-4 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.15em] text-red-300 uppercase">
                      Master-Timeline · Fokus
                    </p>
                    <h2 className="mt-2 break-words text-lg font-bold text-[#f5f2eb]">
                      {visibleFocus.titleDe}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFocusedTitle(null)}
                    className="min-h-10 shrink-0 rounded-lg border border-white/15 px-3 text-xs text-zinc-300 hover:text-white"
                  >
                    Schließen
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <ReleaseStatusBadge status={visibleFocus.releaseStatus} />
                  <CanonBadge confidence={visibleFocus.canonConfidence} />
                </div>

                <p className="text-xs leading-relaxed text-zinc-200">{visibleFocus.synopsis}</p>

                <div className="space-y-2 rounded-xl border border-white/10 bg-black/40 p-3 text-xs">
                  <p><strong className="text-zinc-300">Universum:</strong> {visibleFocus.canonNote}</p>
                  <p><strong className="text-zinc-300">Erzählzeit:</strong> {visibleFocus.storyDate.display}</p>
                  <p><strong className="text-zinc-300">Veröffentlichung:</strong> {formatReleaseDate(visibleFocus.releases[0])}</p>
                </div>

                <WatchStateControls title={visibleFocus} variant="compact" />
                <Link
                  href={`/titles/${visibleFocus.slug}`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-800 px-4 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Vollständige Titelansicht <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          ) : null}
        </div>
      )}
    </div>
  );
}
