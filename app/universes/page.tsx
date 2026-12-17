import Link from 'next/link';
import { ArrowRight, Compass, Info } from 'lucide-react';
import { getAllUniversesWithCounts } from '@/lib/catalog';
import { CANON_CONFIDENCE_META } from '@/lib/taxonomy';
import { CanonBadge } from '@/components/shell/StatusBadges';
import { UniverseProgressBar } from '@/components/progress/UniverseProgressBar';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Marvel-Universen & Filmkontinuitäten',
  description:
    'Entdecke Marvel-Film- und Serienuniversen mit getrennten Kontinuitäten und transparent markierten Kanon-Zuordnungen.',
  path: '/universes',
});

export default function UniversesPage() {
  const universes = getAllUniversesWithCounts();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <p className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
          Getrennte Kontinuitäten
        </p>
        <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
          Universen &amp; Filmreihen
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          MARVEL MULTIVERSE behauptet keine gemeinsame Kontinuität, wo Quellen sie nicht belegen.
          Cameos oder Multiversum-Crossover werden separat ausgewiesen, ohne frühere Reihen
          pauschal umzudeuten.
        </p>
      </header>

      {/* Universe Grid */}
      <section aria-label="Universumsregister" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {universes.map((u) => (
          <article
            key={u.id}
            className="panel-obsidian flex flex-col justify-between rounded-2xl p-5 transition hover:border-white/25"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-8 w-1.5 rounded-full"
                    style={{ backgroundColor: u.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-zinc-400">{u.eraLabel}</p>
                    <h2 className="text-lg font-bold leading-snug text-[#f5f2eb]">
                      <Link href={`/universes/${u.slug}`} className="hover:text-red-300 transition">
                        {u.name}
                      </Link>
                    </h2>
                  </div>
                </div>
                <CanonBadge confidence={u.canonBadge} compact />
              </div>

              <p className="text-xs font-medium text-zinc-400">{u.studioLabel}</p>
              <p className="text-sm leading-relaxed text-zinc-300">{u.summary}</p>

              <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-xs leading-relaxed text-zinc-300">
                <span className="font-semibold text-red-300">Empfohlener Einstieg: </span>
                {u.recommendedEntry}
              </div>

              <UniverseProgressBar universeId={u.id} />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
              <span className="font-mono text-xs text-zinc-400">
                {u.totalCount} Einträge ({u.releasedCount} erschienen)
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/timeline?universe=${u.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:border-white/30"
                >
                  Timeline
                </Link>
                <Link
                  href={`/universes/${u.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-800/80 px-3 text-xs font-semibold text-white hover:bg-red-700"
                >
                  <span>Öffnen</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Canon & Uncertainty Legend */}
      <section
        aria-labelledby="canon-legend-heading"
        className="panel-metal rounded-2xl p-5 sm:p-7"
      >
        <div className="mb-4 flex items-center gap-2.5">
          <Info className="h-5 w-5 text-red-400" aria-hidden="true" />
          <h2 id="canon-legend-heading" className="text-lg font-bold text-[#f5f2eb]">
            Kanon- und Unsicherheitslegende
          </h2>
        </div>
        <p className="mb-5 text-sm text-zinc-300">
          Farben allein übermitteln niemals den Kanonstatus – jedes Label trägt Symbol,
          eindeutigen Text und Begründung am jeweiligen Eintrag.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(CANON_CONFIDENCE_META).map((meta) => (
            <div
              key={meta.value}
              className="rounded-xl border border-white/10 bg-black/45 p-3.5 space-y-2"
            >
              <CanonBadge confidence={meta.value} />
              <p className="text-xs leading-relaxed text-zinc-300">{meta.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-4 w-4 text-red-400" aria-hidden="true" />
            <span>Alle Zuordnungen folgen der Methodik in Quellen &amp; Methodik.</span>
          </span>
          <Link href="/sources" className="font-semibold text-red-300 hover:underline">
            Zur vollständigen Quellenmethodik →
          </Link>
        </div>
      </section>
    </div>
  );
}
