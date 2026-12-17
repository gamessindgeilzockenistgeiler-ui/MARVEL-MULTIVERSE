import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, GitBranch, ListOrdered, Sparkles } from 'lucide-react';
import { UNIVERSES, UNIVERSES_BY_ID, getUniverseBySlug } from '@/data/universes';
import { TITLES, TITLES_BY_ID } from '@/data/titles';
import { WATCH_ORDERS } from '@/data/orders';
import { SOURCES_BY_ID } from '@/data/sources';
import { matchesUniverse } from '@/lib/catalog';
import { CanonBadge } from '@/components/shell/StatusBadges';
import { TitleCard } from '@/components/catalog/TitleCard';
import { UniverseProgressBar } from '@/components/progress/UniverseProgressBar';
import { createPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return UNIVERSES.map((u) => ({ universeSlug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ universeSlug: string }>;
}): Promise<Metadata> {
  const { universeSlug } = await params;
  const universe = getUniverseBySlug(universeSlug);
  if (!universe) {
    return createPageMetadata({
      title: 'Universum nicht gefunden',
      description: 'Dieses Marvel-Universum ist im Katalog nicht vorhanden.',
      path: `/universes/${universeSlug}`,
      indexable: false,
    });
  }
  return createPageMetadata({
    title: `${universe.name} – Filme und Serien`,
    description: universe.summary,
    path: `/universes/${universe.slug}`,
  });
}

function UniverseDetailFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Universumdetails werden geladen"
      className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-10 w-52 animate-pulse rounded-lg bg-white/5" />
      <section className="panel-metal space-y-6 rounded-2xl p-6 sm:p-8">
        <div className="h-5 w-56 animate-pulse rounded bg-white/10" />
        <div className="h-12 max-w-2xl animate-pulse rounded bg-white/10" />
        <div className="h-16 max-w-3xl animate-pulse rounded bg-white/5" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="h-28 animate-pulse rounded-xl bg-white/5" />
          <div className="h-28 animate-pulse rounded-xl bg-white/5" />
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-64 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}

export default function UniverseDetailPage({
  params,
}: {
  params: Promise<{ universeSlug: string }>;
}) {
  return (
    <Suspense fallback={<UniverseDetailFallback />}>
      <UniverseDetailContent params={params} />
    </Suspense>
  );
}

async function UniverseDetailContent({
  params,
}: {
  params: Promise<{ universeSlug: string }>;
}) {
  const { universeSlug } = await params;
  const universe = getUniverseBySlug(universeSlug);
  if (!universe) notFound();

  const allUniverseTitles = TITLES.filter((t) => matchesUniverse(t, universe.id)).sort((a, b) =>
    (a.primaryReleaseDate ?? '9999').localeCompare(b.primaryReleaseDate ?? '9999')
  );

  const primaryTitles = allUniverseTitles.filter(
    (t) =>
      t.primaryContinuityId === universe.id &&
      t.releaseStatus !== 'reported' &&
      t.releaseStatus !== 'rumored'
  );
  const linkedCrossTitles = allUniverseTitles.filter(
    (t) => t.primaryContinuityId !== universe.id
  );
  const speculativeTitles = allUniverseTitles.filter(
    (t) => t.releaseStatus === 'reported' || t.releaseStatus === 'rumored'
  );

  const orders = WATCH_ORDERS.filter((o) => o.universeIds.includes(universe.id));
  const sources = universe.sourceIds.map((id) => SOURCES_BY_ID[id]).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <Link
          href="/universes"
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück zu allen Universen</span>
        </Link>
      </div>

      {/* Hero Header */}
      <header className="panel-metal rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: universe.accentHex }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-300">
                {universe.studioLabel} · {universe.eraLabel}
              </span>
              <CanonBadge confidence={universe.canonBadge} />
            </div>

            <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
              {universe.name}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
              {universe.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/watchlist?universe=${universe.id}&sort=release-asc`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
            >
              <span>Im Katalog filtern</span>
            </Link>
            <Link
              href={`/timeline?universe=${universe.id}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-[#f5f2eb] hover:border-white/40"
            >
              <GitBranch className="h-4 w-4 text-red-400" aria-hidden="true" />
              <span>Timeline dieses Universums</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-1.5">
            <h2 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Kanon- &amp; Kontinuitätslage
            </h2>
            <p className="text-sm leading-relaxed text-zinc-200">{universe.canonSummary}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2">
            <h2 className="text-xs font-semibold tracking-wider text-red-300 uppercase">
              Empfohlener Einstieg
            </h2>
            <p className="text-sm leading-relaxed text-zinc-200">{universe.recommendedEntry}</p>
            <UniverseProgressBar universeId={universe.id} />
          </div>
        </div>

        {universe.relatedUniverseIds.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-zinc-400">Verbundene Universen:</span>
            {universe.relatedUniverseIds.map((relId) => {
              const rel = UNIVERSES_BY_ID[relId];
              if (!rel) return null;
              return (
                <Link
                  key={rel.id}
                  href={`/universes/${rel.slug}`}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-zinc-200 hover:border-red-400/50"
                >
                  {rel.shortName}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Curated Watch Orders */}
      {orders.length > 0 && (
        <section aria-labelledby="watch-orders-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <ListOrdered className="h-5 w-5 text-red-400" aria-hidden="true" />
            <h2 id="watch-orders-heading" className="text-xl font-bold text-[#f5f2eb]">
              Redaktionelle Reihenfolgen &amp; Empfehlungen
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {orders.map((order) => (
              <div key={order.id} className="panel-obsidian rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#f5f2eb]">{order.name}</h3>
                  <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    Sicherheit: {order.confidence === 'high' ? 'Hoch' : order.confidence === 'medium' ? 'Mittel' : 'Niedrig / Verzweigt'}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-300">{order.description}</p>
                <ol className="space-y-2 pt-1">
                  {order.items.map((item) => {
                    const t = TITLES_BY_ID[item.titleId];
                    if (!t) return null;
                    return (
                      <li
                        key={`${order.id}-${item.step}`}
                        className="flex items-start gap-3 rounded-xl border border-white/8 bg-black/35 p-2.5 text-xs"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-red-900/60 font-mono text-[11px] font-bold text-white">
                          {item.step}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/titles/${t.slug}`}
                              className="font-semibold text-[#f5f2eb] hover:text-red-300"
                            >
                              {t.titleDe}
                            </Link>
                            {item.branchTag ? (
                              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">
                                {item.branchTag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 text-zinc-400">{item.rationale}</p>
                          {item.uncertaintyNote ? (
                            <p className="mt-1 text-amber-200/90">Hinweis: {item.uncertaintyNote}</p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Primary Titles */}
      <section aria-labelledby="primary-titles-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="primary-titles-heading" className="text-xl font-bold text-[#f5f2eb]">
            Titel in diesem Universum ({primaryTitles.length})
          </h2>
          <span className="text-xs text-zinc-400">Sortiert nach erstem Veröffentlichungsdatum</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {primaryTitles.map((title) => (
            <TitleCard key={title.id} title={title} />
          ))}
        </div>
      </section>

      {/* Cross-Universe Linked Titles (Not Duplicated!) */}
      {linkedCrossTitles.length > 0 && (
        <section aria-labelledby="linked-titles-heading" className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
              <h2 id="linked-titles-heading" className="text-xl font-bold text-[#f5f2eb]">
                Verknüpfte Kooperationen &amp; Multiversum-Crossover ({linkedCrossTitles.length})
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Diese Werke besitzen ihr Primäruniversum in einer anderen Reihe und werden hier
              verknüpft angezeigt, ohne im Gesamtkatalog doppelt gezählt zu werden.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {linkedCrossTitles.map((title) => (
              <TitleCard key={title.id} title={title} />
            ))}
          </div>
        </section>
      )}

      {/* Reported / Rumored Monitoring if present */}
      {speculativeTitles.length > 0 && (
        <section aria-labelledby="speculative-heading" className="space-y-3">
          <h2 id="speculative-heading" className="text-lg font-bold text-zinc-200">
            Branchenberichte &amp; Gerüchte im Umfeld dieser Reihe ({speculativeTitles.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {speculativeTitles.map((title) => (
              <TitleCard key={title.id} title={title} />
            ))}
          </div>
        </section>
      )}

      {/* Universe Sources */}
      {sources.length > 0 && (
        <section className="panel-obsidian rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#f5f2eb]">Belegte Quellen für dieses Universum</h2>
          <ul className="space-y-2 text-xs text-zinc-300">
            {sources.map((src) => (
              <li key={src.id} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/5 pb-2 last:border-0">
                <div>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-red-300 hover:underline"
                  >
                    {src.title}
                  </a>
                  <span className="ml-2 text-zinc-400">({src.publisher})</span>
                  <p className="text-zinc-400">{src.covers}</p>
                </div>
                <span className="font-mono text-[11px] text-zinc-500">Geprüft: {src.checkedAt}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
