import Link from 'next/link';
import { ArrowDownRight, ArrowRight, Clock3, Film, GitBranch, Layers3 } from 'lucide-react';
import { UNIVERSES } from '@/data/universes';
import { TITLES } from '@/data/titles';
import { CanonBadge, ReleaseStatusBadge } from '@/components/shell/StatusBadges';
import { AbstractPoster } from '@/components/visual/AbstractPoster';
import { HomeHero } from '@/components/home/HomeHero';
import { DesktopDownloads } from '@/components/downloads/DesktopDownloads';
import { FORMAT_LABELS, formatReleaseDate } from '@/lib/taxonomy';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'MARVEL MULTIVERSE',
  description:
    'Entdecke Marvel-Adaptionen mit belegten Quellen, getrennten Filmuniversen, zwei Timeline-Ansichten und deiner persönlichen Watchlist.',
  path: '/',
  absoluteTitle: true,
});

const FEATURED_UNIVERSE_IDS = [
  'mcu-main',
  'fox-xmen',
  'spidey-raimi',
  'spider-verse',
  'defenders-saga',
  'fantastic-four-828',
] as const;

const featuredUniverses = FEATURED_UNIVERSE_IDS.map((id) =>
  UNIVERSES.find((universe) => universe.id === id)
).filter((universe) => universe !== undefined);

const latestReleases = [...TITLES]
  .filter((title) => title.releaseStatus === 'released' && title.countsTowardProgress)
  .sort((a, b) => (b.primaryReleaseDate ?? '').localeCompare(a.primaryReleaseDate ?? ''))
  .slice(0, 4);

const announcedTitles = TITLES.filter((title) => title.releaseStatus === 'announced')
  .sort((a, b) => (a.primaryReleaseDate ?? '9999').localeCompare(b.primaryReleaseDate ?? '9999'))
  .slice(0, 3);

export default function Home() {
  return (
    <div className="pb-10">
      <HomeHero />

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section aria-labelledby="universes-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="section-kicker">Finde deinen Einstieg</p>
              <h2 id="universes-heading" className="font-display text-2xl font-bold sm:text-3xl">
                Jedes Universum erzählt anders
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                Getrennte Kontinuitäten, nachvollziehbare Crossover und klare Hinweise dort, wo
                Quellen keine eindeutige Zuordnung erlauben.
              </p>
            </div>
            <Link href="/universes" className="quiet-link">
              Alle Universen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {featuredUniverses.map((universe, index) => (
              <Link
                key={universe.id}
                href={`/universes/${universe.slug}`}
                className="universe-feature-card group"
              >
                <span
                  className="universe-feature-card__index"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className="universe-feature-card__glow"
                  style={{ backgroundColor: universe.accentHex }}
                  aria-hidden="true"
                />
                <span className="relative z-10 flex min-w-0 flex-1 flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                    {universe.studioLabel}
                  </span>
                  <span className="font-display text-lg font-bold leading-snug text-zinc-100 transition group-hover:text-white sm:text-xl">
                    {universe.name}
                  </span>
                  <span className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {universe.summary}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-red-300">
                    Einstieg: {universe.recommendedEntry}
                    <ArrowDownRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
                  </span>
                </span>
                <span className="relative z-10 hidden sm:block">
                  <CanonBadge confidence={universe.canonBadge} compact />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="latest-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="section-kicker">Der Katalog wächst</p>
              <h2 id="latest-heading" className="font-display text-2xl font-bold sm:text-3xl">
                Zuletzt erschienen
              </h2>
              <p className="text-sm text-zinc-400">Nach dokumentiertem Veröffentlichungsdatum sortiert.</p>
            </div>
            <Link href="/watchlist?sort=release_desc" className="quiet-link">
              Gesamten Katalog öffnen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {latestReleases.map((title) => (
              <article key={title.id} className="home-title-card group">
                <Link href={`/titles/${title.slug}`} className="block">
                  <AbstractPoster
                    asset={title.asset}
                    title={title.titleDe}
                    yearLabel={title.primaryReleaseYear ? String(title.primaryReleaseYear) : undefined}
                    className="aspect-[4/3] rounded-xl transition duration-500 group-hover:scale-[1.015]"
                  />
                  <div className="space-y-2 px-1 pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-400">
                        {formatReleaseDate(title.releases[0])}
                      </span>
                      <span className="text-zinc-700" aria-hidden="true">·</span>
                      <span className="text-[10px] text-zinc-400">{FORMAT_LABELS[title.format]}</span>
                    </div>
                    <h3 className="line-clamp-2 min-h-11 font-semibold leading-snug text-zinc-100 group-hover:text-red-200">
                      {title.titleDe}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      <ReleaseStatusBadge status={title.releaseStatus} compact />
                      <CanonBadge confidence={title.canonConfidence} compact />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="timeline-home-heading" className="home-timeline-panel">
          <div className="home-timeline-panel__art" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <p className="section-kicker">Zwei Wege durch die Geschichte</p>
            <h2 id="timeline-home-heading" className="font-display text-2xl font-bold sm:text-4xl">
              Erst nach Startdatum. Oder nach Erzählzeit.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
              Vergleiche Veröffentlichungsreihenfolge und Chronologie, ohne Zeitlinienzweige,
              Rückblicke oder offene Fragen glattzubügeln.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/timeline?mode=release" className="primary-button">
                <Film className="h-4 w-4" aria-hidden="true" />
                Timeline öffnen
              </Link>
              <Link href="/timeline?mode=story" className="secondary-button">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                Erzählchronologie
              </Link>
            </div>
          </div>
          <div className="home-timeline-panel__mark" aria-hidden="true">
            <GitBranch className="h-20 w-20 sm:h-28 sm:w-28" strokeWidth={0.7} />
          </div>
        </section>

        <section aria-labelledby="upcoming-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="section-kicker">Status bleibt unterscheidbar</p>
              <h2 id="upcoming-heading" className="font-display text-2xl font-bold sm:text-3xl">
                Offiziell angekündigt
              </h2>
              <p className="text-sm text-zinc-400">
                Der Katalog trennt Studioankündigungen von Branchenberichten und Gerüchten.
              </p>
            </div>
            <Link href="/watchlist?status=announced" className="quiet-link">
              Status filtern <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            {announcedTitles.map((title) => (
              <Link key={title.id} href={`/titles/${title.slug}`} className="announced-card group">
                <span className="announced-card__icon" aria-hidden="true">
                  <Layers3 className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="block font-semibold text-zinc-100 group-hover:text-red-200">
                    {title.titleDe}
                  </span>
                  <span className="block text-xs text-zinc-400">
                    {title.statusNote || 'Termin und Projektstatus laut verlinkter Quelle.'}
                  </span>
                </span>
                <ReleaseStatusBadge status={title.releaseStatus} compact />
              </Link>
            ))}
          </div>
        </section>

        <DesktopDownloads />
      </div>
    </div>
  );
}
