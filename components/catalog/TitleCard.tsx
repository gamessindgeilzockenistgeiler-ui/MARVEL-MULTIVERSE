import Link from 'next/link';
import { UNIVERSES_BY_ID } from '@/data/universes';
import { FORMAT_LABELS, formatReleaseDate, formatRuntime } from '@/lib/taxonomy';
import type { Title } from '@/lib/types';
import { AbstractPoster } from '@/components/visual/AbstractPoster';
import { CanonBadge, ReleaseStatusBadge } from '@/components/shell/StatusBadges';
import { WatchStateControls } from '@/components/progress/WatchStateControls';

interface TitleCardProps {
  title: Title;
  view?: 'grid' | 'list';
}

export function TitleCard({ title, view = 'grid' }: TitleCardProps) {
  const universe = UNIVERSES_BY_ID[title.primaryContinuityId];
  const primaryRelease = title.releases[0];
  const releaseStr = formatReleaseDate(primaryRelease);
  const runtimeStr = formatRuntime(title.runtimeMinutes);

  if (view === 'list') {
    return (
      <article className="panel-obsidian flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <Link href={`/titles/${title.slug}`} className="shrink-0">
            <AbstractPoster
              asset={title.asset}
              title={title.titleDe}
              yearLabel={title.primaryReleaseYear ? String(title.primaryReleaseYear) : undefined}
              className="h-24 w-18"
            />
          </Link>

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <Link
                href={`/universes/${universe.slug}`}
                className="text-[11px] font-semibold tracking-wider text-red-300 uppercase hover:underline"
              >
                {universe.shortName}
              </Link>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-[11px] text-zinc-400">
                {FORMAT_LABELS[title.format]}
                {title.medium === 'animation' ? ' · Animation' : ''}
              </span>
              {title.mcuPhase ? (
                <>
                  <span className="text-zinc-600" aria-hidden="true">•</span>
                  <span className="text-[11px] text-zinc-400">{title.mcuPhase}</span>
                </>
              ) : null}
            </div>

            <h3 className="text-base font-semibold text-[#f5f2eb] leading-snug">
              <Link href={`/titles/${title.slug}`} className="hover:text-red-300 transition">
                {title.titleDe}
              </Link>
            </h3>

            <div className="flex flex-wrap items-center gap-1.5">
              <ReleaseStatusBadge status={title.releaseStatus} compact />
              <CanonBadge confidence={title.canonConfidence} compact />
              <span className="font-mono text-[11px] text-zinc-400">
                {releaseStr} ({primaryRelease?.market ?? 'US'})
              </span>
            </div>
          </div>
        </div>

        <div className="sm:w-60 sm:shrink-0">
          <WatchStateControls title={title} variant="compact" />
        </div>
      </article>
    );
  }

  return (
    <article className="panel-obsidian group flex flex-col justify-between rounded-2xl p-4 transition hover:border-white/25">
      <div className="space-y-3">
        <div className="flex items-start gap-3.5">
          <Link href={`/titles/${title.slug}`} className="shrink-0">
            <AbstractPoster
              asset={title.asset}
              title={title.titleDe}
              yearLabel={title.primaryReleaseYear ? String(title.primaryReleaseYear) : undefined}
              className="h-28 w-20 sm:h-32 sm:w-22"
            />
          </Link>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <Link
                href={`/universes/${universe.slug}`}
                className="font-semibold tracking-wider text-red-300 uppercase hover:underline"
              >
                {universe.shortName}
              </Link>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-zinc-400">
                {FORMAT_LABELS[title.format]}
                {title.medium === 'animation' ? ' · Animation' : ''}
              </span>
            </div>

            <h3 className="text-base font-bold leading-snug text-[#f5f2eb]">
              <Link href={`/titles/${title.slug}`} className="hover:text-red-300 transition">
                {title.titleDe}
              </Link>
            </h3>

            {title.originalTitle !== title.titleDe && (
              <p className="truncate text-[11px] text-zinc-400">
                Original: {title.originalTitle}
              </p>
            )}

            <p className="font-mono text-[11px] text-zinc-300">
              {releaseStr} · {primaryRelease?.market ?? 'US'}
              {runtimeStr ? ` · ${runtimeStr}` : ''}
              {title.episodeCount ? ` · ${title.episodeCount} Folgen` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <ReleaseStatusBadge status={title.releaseStatus} compact />
          <CanonBadge confidence={title.canonConfidence} compact />
          {title.relatedContinuityIds.length > 0 && (
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300">
              +{title.relatedContinuityIds.length} Verknüpfung
              {title.relatedContinuityIds.length > 1 ? 'en' : ''}
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-zinc-300">
          {title.synopsis}
        </p>

        <div className="rounded-lg border border-white/8 bg-black/35 px-2.5 py-2 text-[11px] text-zinc-400">
          <span className="font-semibold text-zinc-300">Erzählzeit:</span>{' '}
          <span>{title.storyDate.display}</span>
        </div>
      </div>

      <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
        <WatchStateControls title={title} variant="compact" />
        <Link
          href={`/titles/${title.slug}`}
          className="inline-flex min-h-[38px] w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
        >
          Details, Kanonlage &amp; Quellen ansehen
        </Link>
      </div>
    </article>
  );
}
