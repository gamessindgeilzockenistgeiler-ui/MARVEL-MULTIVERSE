import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { TITLES, TITLES_BY_ID, getTitleBySlug } from '@/data/titles';
import { UNIVERSES_BY_ID } from '@/data/universes';
import { SOURCES_BY_ID } from '@/data/sources';
import {
  CANON_CONFIDENCE_META,
  FORMAT_LABELS,
  MEDIUM_LABELS,
  RELEASE_STATUS_META,
  formatReleaseDate,
  formatRuntime,
} from '@/lib/taxonomy';
import { AbstractPoster } from '@/components/visual/AbstractPoster';
import { CanonBadge, ReleaseStatusBadge } from '@/components/shell/StatusBadges';
import { WatchStateControls } from '@/components/progress/WatchStateControls';
import { EpisodeTracker } from '@/components/progress/EpisodeTracker';
import { createPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return TITLES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = getTitleBySlug(slug);
  if (!title) {
    return createPageMetadata({
      title: 'Titel nicht gefunden',
      description: 'Dieser Marvel-Titel ist im Katalog nicht vorhanden.',
      path: `/titles/${slug}`,
      indexable: false,
    });
  }
  return createPageMetadata({
    title: `${title.titleDe} – Film- und Seriendetails`,
    description: title.synopsis,
    path: `/titles/${title.slug}`,
    indexable: !['reported', 'rumored', 'inactive_uncertain', 'unknown'].includes(
      title.releaseStatus
    ),
  });
}

function TitleDetailFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Titeldetails werden geladen"
      className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-10 w-44 animate-pulse rounded-lg bg-white/5" />
      <section className="panel-metal flex flex-col gap-6 rounded-2xl p-5 sm:flex-row sm:p-8">
        <div className="mx-auto aspect-[3/4] w-44 animate-pulse rounded-xl bg-white/5 sm:w-52" />
        <div className="flex-1 space-y-4 py-2">
          <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
          <div className="h-10 max-w-xl animate-pulse rounded bg-white/10" />
          <div className="h-20 max-w-2xl animate-pulse rounded bg-white/5" />
          <div className="h-16 max-w-2xl animate-pulse rounded bg-white/5" />
        </div>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-36 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-36 animate-pulse rounded-2xl bg-white/5" />
      </div>
    </div>
  );
}

export default function TitleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<TitleDetailFallback />}>
      <TitleDetailContent params={params} />
    </Suspense>
  );
}

async function TitleDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = getTitleBySlug(slug);
  if (!title) notFound();

  const primaryUniverse = UNIVERSES_BY_ID[title.primaryContinuityId];
  const relatedUniverses = title.relatedContinuityIds
    .map((id) => UNIVERSES_BY_ID[id])
    .filter(Boolean);
  const runtimeStr = formatRuntime(title.runtimeMinutes);
  const statusMeta = RELEASE_STATUS_META[title.releaseStatus];
  const canonMeta = CANON_CONFIDENCE_META[title.canonConfidence];

  const resolveSources = (ids: string[]) =>
    ids.map((id) => SOURCES_BY_ID[id]).filter(Boolean);

  const dateSources = resolveSources(title.claims.dateSourceIds);
  const statusSources = resolveSources(title.claims.statusSourceIds);
  const canonSources = resolveSources(title.claims.canonSourceIds);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <Link
          href="/watchlist"
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück zum Katalog</span>
        </Link>
      </div>

      {/* Main Title Card */}
      <article className="panel-metal rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="mx-auto w-44 shrink-0 sm:w-52 md:mx-0">
            <AbstractPoster
              asset={title.asset}
              title={title.titleDe}
              yearLabel={title.primaryReleaseYear ? String(title.primaryReleaseYear) : undefined}
              decorative={false}
              className="aspect-[3/4] w-full"
            />
            <p className="mt-2 text-center text-[10px] text-zinc-400">
              {title.asset.credit}
            </p>
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                href={`/universes/${primaryUniverse.slug}`}
                className="font-semibold tracking-wider text-red-300 uppercase hover:underline"
              >
                {primaryUniverse.name}
              </Link>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-zinc-300">{FORMAT_LABELS[title.format]}</span>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-zinc-300">{MEDIUM_LABELS[title.medium]}</span>
              {title.mcuPhase ? (
                <>
                  <span className="text-zinc-600" aria-hidden="true">•</span>
                  <span className="text-zinc-300">{title.mcuPhase}</span>
                </>
              ) : null}
            </div>

            <div>
              <h1 className="font-display text-2xl font-bold text-[#f5f2eb] sm:text-4xl">
                {title.titleDe}
              </h1>
              {title.originalTitle !== title.titleDe && (
                <p className="mt-1 text-sm text-zinc-400">Originaltitel: {title.originalTitle}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <ReleaseStatusBadge status={title.releaseStatus} />
              <CanonBadge confidence={title.canonConfidence} />
            </div>

            <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
              {title.synopsis}
            </p>

            {title.spoilerLevel !== 'none' && title.spoilerWarning && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-950/35 p-3 text-xs text-amber-100">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <div>
                  <span className="font-semibold">Spoilerhinweis: </span>
                  {title.spoilerWarning}
                </div>
              </div>
            )}

            <dl className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-zinc-400">Erstveröffentlichung (Datenbasis)</dt>
                <dd className="mt-0.5 font-mono text-sm text-[#f5f2eb]">
                  {formatReleaseDate(title.releases[0])} ({title.releases[0]?.market ?? 'US'} ·{' '}
                  {title.releases[0]?.medium})
                </dd>
              </div>
              <div>
                <dt className="text-zinc-400">Erzählzeit / Story-Einordnung</dt>
                <dd className="mt-0.5 text-sm font-medium text-[#f5f2eb]">
                  {title.storyDate.display}
                </dd>
              </div>
              {runtimeStr && (
                <div>
                  <dt className="text-zinc-400">Laufzeit</dt>
                  <dd className="mt-0.5 font-mono text-sm text-[#f5f2eb]">{runtimeStr}</dd>
                </div>
              )}
              {title.studios.length > 0 && (
                <div>
                  <dt className="text-zinc-400">Produktion / Studio</dt>
                  <dd className="mt-0.5 text-sm text-[#f5f2eb]">{title.studios.join(', ')}</dd>
                </div>
              )}
              {title.castHighlight && title.castHighlight.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-zinc-400">Bekannte Besetzung / Stimmen</dt>
                  <dd className="mt-0.5 text-sm text-zinc-200">{title.castHighlight.join(' · ')}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </article>

      {/* Personal Watchlist Controls & Episode Tracker */}
      <WatchStateControls title={title} variant="full" />
      <EpisodeTracker title={title} />

      {/* Canon, Status & Story Segments Explanation */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="panel-obsidian rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-red-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#f5f2eb]">Kanonlage &amp; Kontinuität</h2>
          </div>
          <p className="text-xs font-semibold text-zinc-300">{canonMeta.label}</p>
          <p className="text-sm leading-relaxed text-zinc-200">{title.canonNote}</p>

          {relatedUniverses.length > 0 && (
            <div className="pt-2">
              <p className="mb-1.5 text-xs text-zinc-400">Verknüpfte Kontinuitäten:</p>
              <div className="flex flex-wrap gap-2">
                {relatedUniverses.map((u) => (
                  <Link
                    key={u.id}
                    href={`/universes/${u.slug}`}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 hover:border-red-400/50"
                  >
                    {u.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="panel-obsidian rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-red-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#f5f2eb]">Status &amp; Märkte</h2>
          </div>
          <p className="text-xs font-semibold text-zinc-300">{statusMeta.label}</p>
          <p className="text-sm leading-relaxed text-zinc-200">{title.statusNote}</p>

          <div className="space-y-1.5 pt-2">
            <p className="text-xs font-semibold text-zinc-400">Dokumentierte Releases:</p>
            <ul className="space-y-1.5 text-xs text-zinc-300">
              {title.releases.map((rel, i) => (
                <li key={i} className="rounded-lg border border-white/10 bg-black/35 px-3 py-2">
                  <span className="font-mono font-semibold text-[#f5f2eb]">
                    {formatReleaseDate(rel)}
                  </span>{' '}
                  · {rel.market} · {rel.medium}
                  {rel.note ? <p className="mt-0.5 text-zinc-400">{rel.note}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Story Segments (Time Jumps / Branches) */}
      {title.storySegments && title.storySegments.length > 0 && (
        <section className="panel-obsidian rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-red-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#f5f2eb]">
              Zeitliche Ebenen &amp; Zeitsprünge innerhalb des Werks
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {title.storySegments.map((seg, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#f5f2eb]">{seg.label}</span>
                  {seg.yearStart !== undefined && (
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-200">
                      {seg.yearStart < 0 ? `${Math.abs(seg.yearStart)} v. Chr.` : seg.yearStart}
                      {seg.yearEnd ? `–${seg.yearEnd}` : ''}
                    </span>
                  )}
                </div>
                {seg.branchLabel ? (
                  <p className="text-[11px] font-semibold text-amber-200">{seg.branchLabel}</p>
                ) : null}
                <p className="text-xs text-zinc-300">{seg.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prerequisites ("Was muss ich vorher gesehen haben?") */}
      {title.recommendedPrerequisites.length > 0 && (
        <section className="panel-obsidian rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-bold text-[#f5f2eb]">
            Empfohlene Vorgänger vor dem Ansehen
          </h2>
          <p className="text-xs text-zinc-400">
            Unterscheidet zwischen direkter Handlungsgrundlage und optionalem Multiversum-Kontext.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {title.recommendedPrerequisites.map((pre) => {
              const target = TITLES_BY_ID[pre.titleId];
              if (!target) return null;
              return (
                <Link
                  key={pre.titleId}
                  href={`/titles/${target.slug}`}
                  className="flex flex-col justify-between rounded-xl border border-white/12 bg-black/40 p-3.5 transition hover:border-red-400/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#f5f2eb]">{target.titleDe}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        pre.level === 'essential'
                          ? 'bg-red-900/60 text-red-100'
                          : pre.level === 'recommended'
                          ? 'bg-amber-900/50 text-amber-100'
                          : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {pre.level === 'essential'
                        ? 'Wichtig'
                        : pre.level === 'recommended'
                        ? 'Empfohlen'
                        : 'Optional'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">{pre.note}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Per-Claim Source Attribution */}
      <section className="panel-obsidian rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#f5f2eb]">
            Quellenbelege pro Aussage
          </h2>
          <span className="font-mono text-xs text-zinc-400">
            Letzter Prüfstand: {title.checkedAt}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { heading: 'Veröffentlichungsdatum', list: dateSources },
            { heading: 'Projekt- & Release-Status', list: statusSources },
            { heading: 'Kanon- & Timeline-Einordnung', list: canonSources },
          ].map((group) => (
            <div key={group.heading} className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2">
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                {group.heading}
              </h3>
              {group.list.length === 0 ? (
                <p className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Keine Zusatzquelle hinterlegt.</span>
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {group.list.map((src) => (
                    <li key={src.id} className="space-y-0.5">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1 font-medium text-red-300 hover:underline"
                      >
                        <span>{src.publisher}: {src.title}</span>
                        <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-[11px] text-zinc-400">Abruf: {src.checkedAt}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
