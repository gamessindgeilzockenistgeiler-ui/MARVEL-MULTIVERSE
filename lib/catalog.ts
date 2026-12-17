import { TITLES } from '@/data/titles';
import { UNIVERSES, UNIVERSES_BY_ID } from '@/data/universes';
import type {
  CanonConfidence,
  MediaMedium,
  ReleaseStatus,
  Title,
  TitleFormat,
  Universe,
  UniverseId,
  UserWatchlistPayload,
  WatchStatus,
} from './types';

export type CatalogSort =
  | 'release-desc'
  | 'release-asc'
  | 'story-asc'
  | 'title-asc'
  | 'personal';

export interface CatalogFilterState {
  q: string;
  universe: UniverseId | 'all';
  franchise: string | 'all';
  format: TitleFormat | 'all';
  medium: MediaMedium | 'all';
  status: ReleaseStatus | 'all';
  canon: CanonConfidence | 'all';
  year: string; // '' or '2026' or '2020s'
  storyEra: 'all' | 'historical' | '2000-2015' | '2016-2023' | '2024-plus' | 'branch-multiverse' | 'unknown';
  watch: WatchStatus | 'favorites' | 'open_released' | 'all';
  includeArchive: boolean;
  includeSpeculative: boolean;
  sort: CatalogSort;
}

export const DEFAULT_CATALOG_FILTER: CatalogFilterState = {
  q: '',
  universe: 'all',
  franchise: 'all',
  format: 'all',
  medium: 'all',
  status: 'all',
  canon: 'all',
  year: '',
  storyEra: 'all',
  watch: 'all',
  includeArchive: false,
  includeSpeculative: false,
  sort: 'release-desc',
};

export function parseCatalogSearchParams(
  raw: Record<string, string | string[] | undefined>
): CatalogFilterState {
  const getOne = (key: string): string => {
    const val = raw[key];
    return Array.isArray(val) ? (val[0] ?? '') : (val ?? '');
  };

  const q = getOne('q').trim();
  const universe = (getOne('universe') || 'all') as CatalogFilterState['universe'];
  const franchise = getOne('franchise') || 'all';
  const format = (getOne('format') || 'all') as CatalogFilterState['format'];
  const medium = (getOne('medium') || 'all') as CatalogFilterState['medium'];
  const status = (getOne('status') || 'all') as CatalogFilterState['status'];
  const canon = (getOne('canon') || 'all') as CatalogFilterState['canon'];
  const year = getOne('year').trim();
  const storyEra = (getOne('era') || 'all') as CatalogFilterState['storyEra'];
  const watch = (getOne('watch') || 'all') as CatalogFilterState['watch'];
  const includeArchive = getOne('archive') === '1' || canon === 'unreleased_or_archive';
  const includeSpeculative =
    getOne('speculative') === '1' ||
    status === 'reported' ||
    status === 'rumored' ||
    status === 'inactive_uncertain';
  const sort = (getOne('sort') || 'release-desc') as CatalogSort;

  return {
    q,
    universe,
    franchise,
    format,
    medium,
    status,
    canon,
    year,
    storyEra,
    watch,
    includeArchive,
    includeSpeculative,
    sort,
  };
}

export function serializeCatalogSearchParams(state: CatalogFilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.universe !== 'all') params.set('universe', state.universe);
  if (state.franchise !== 'all') params.set('franchise', state.franchise);
  if (state.format !== 'all') params.set('format', state.format);
  if (state.medium !== 'all') params.set('medium', state.medium);
  if (state.status !== 'all') params.set('status', state.status);
  if (state.canon !== 'all') params.set('canon', state.canon);
  if (state.year) params.set('year', state.year);
  if (state.storyEra !== 'all') params.set('era', state.storyEra);
  if (state.watch !== 'all') params.set('watch', state.watch);
  if (state.includeArchive) params.set('archive', '1');
  if (state.includeSpeculative) params.set('speculative', '1');
  if (state.sort !== 'release-desc') params.set('sort', state.sort);
  return params;
}

export function matchesUniverse(title: Title, universeId: UniverseId): boolean {
  return (
    title.primaryContinuityId === universeId ||
    title.relatedContinuityIds.includes(universeId)
  );
}

export function matchesSearchQuery(title: Title, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const universe = UNIVERSES_BY_ID[title.primaryContinuityId];
  const haystack = [
    title.originalTitle,
    title.titleDe,
    title.franchiseId,
    title.primaryReleaseYear?.toString() ?? '',
    universe?.name ?? '',
    universe?.shortName ?? '',
    ...title.aliases,
    ...title.characters,
    ...title.studios,
    ...(title.castHighlight ?? []),
  ]
    .join(' ')
    .toLowerCase();

  const terms = normalized.split(/\s+/).filter(Boolean);
  return terms.every((term) => haystack.includes(term));
}

function matchesStoryEra(title: Title, era: CatalogFilterState['storyEra']): boolean {
  if (era === 'all') return true;
  if (era === 'unknown') {
    return title.storyDate.precision === 'unknown' || title.storyDate.sortValue === null;
  }
  if (era === 'branch-multiverse') {
    return title.storyDate.precision === 'branch' || title.storyDate.precision === 'multiversal';
  }
  const val = title.storyDate.sortValue;
  if (val === null) return false;
  if (era === 'historical') return val < 2000;
  if (era === '2000-2015') return val >= 2000 && val < 2016;
  if (era === '2016-2023') return val >= 2016 && val < 2024;
  if (era === '2024-plus') return val >= 2024;
  return true;
}

export function filterAndSortTitles(
  titles: Title[],
  filter: CatalogFilterState,
  userData?: UserWatchlistPayload
): Title[] {
  const filtered = titles.filter((title) => {
    if (!filter.includeArchive && title.canonConfidence === 'unreleased_or_archive') {
      return false;
    }
    if (
      !filter.includeSpeculative &&
      (title.releaseStatus === 'reported' ||
        title.releaseStatus === 'rumored' ||
        title.releaseStatus === 'inactive_uncertain')
    ) {
      return false;
    }
    if (filter.universe !== 'all' && !matchesUniverse(title, filter.universe)) {
      return false;
    }
    if (filter.franchise !== 'all' && title.franchiseId !== filter.franchise) {
      return false;
    }
    if (filter.format !== 'all' && title.format !== filter.format) {
      return false;
    }
    if (filter.medium !== 'all' && title.medium !== filter.medium) {
      return false;
    }
    if (filter.status !== 'all' && title.releaseStatus !== filter.status) {
      return false;
    }
    if (filter.canon !== 'all' && title.canonConfidence !== filter.canon) {
      return false;
    }
    if (filter.year) {
      if (filter.year.endsWith('s') && filter.year.length === 5) {
        const decadeStart = Number(filter.year.slice(0, 4));
        if (
          !title.primaryReleaseYear ||
          title.primaryReleaseYear < decadeStart ||
          title.primaryReleaseYear >= decadeStart + 10
        ) {
          return false;
        }
      } else {
        const y = Number(filter.year);
        if (!Number.isNaN(y) && title.primaryReleaseYear !== y) {
          return false;
        }
      }
    }
    if (!matchesStoryEra(title, filter.storyEra)) {
      return false;
    }
    if (filter.watch !== 'all' && userData) {
      const watchStatus = userData.watchStates[title.id]?.status ?? 'none';
      const isFav = userData.favorites.titleIds.includes(title.id);
      if (filter.watch === 'favorites' && !isFav) return false;
      if (filter.watch === 'open_released') {
        if (!title.countsTowardProgress || watchStatus === 'completed') return false;
      } else if (filter.watch !== 'favorites' && watchStatus !== filter.watch) {
        return false;
      }
    }
    if (!matchesSearchQuery(title, filter.q)) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (filter.sort === 'title-asc') {
      return a.titleDe.localeCompare(b.titleDe, 'de');
    }
    if (filter.sort === 'release-asc') {
      const da = a.primaryReleaseDate ?? '9999-12-31';
      const db = b.primaryReleaseDate ?? '9999-12-31';
      return da.localeCompare(db);
    }
    if (filter.sort === 'release-desc') {
      const da = a.primaryReleaseDate ?? '0000-00-00';
      const db = b.primaryReleaseDate ?? '0000-00-00';
      return db.localeCompare(da);
    }
    if (filter.sort === 'story-asc') {
      const sa = a.storyDate.sortValue;
      const sb = b.storyDate.sortValue;
      if (sa === null && sb === null) return a.titleDe.localeCompare(b.titleDe, 'de');
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sa - sb;
    }
    if (filter.sort === 'personal' && userData) {
      const weight: Record<WatchStatus, number> = {
        in_progress: 0,
        plan_to_watch: 1,
        rewatch: 2,
        none: 3,
        completed: 4,
      };
      const wa = weight[userData.watchStates[a.id]?.status ?? 'none'];
      const wb = weight[userData.watchStates[b.id]?.status ?? 'none'];
      if (wa !== wb) return wa - wb;
      return (b.primaryReleaseDate ?? '').localeCompare(a.primaryReleaseDate ?? '');
    }
    return 0;
  });

  return sorted;
}

export interface UniverseProgressSummary {
  universe: Universe;
  releasedTotal: number;
  completedCount: number;
  inProgressCount: number;
  plannedCount: number;
  upcomingAnnouncedCount: number;
  completionPercent: number;
}

export function computeUniverseProgress(
  universe: Universe,
  titles: Title[],
  userData: UserWatchlistPayload
): UniverseProgressSummary {
  const universeTitles = titles.filter((t) => matchesUniverse(t, universe.id));
  const countableReleased = universeTitles.filter((t) => t.countsTowardProgress);
  const upcomingAnnounced = universeTitles.filter((t) => t.releaseStatus === 'announced');

  let completedCount = 0;
  let inProgressCount = 0;
  let plannedCount = 0;

  for (const t of countableReleased) {
    const status = userData.watchStates[t.id]?.status ?? 'none';
    if (status === 'completed' || status === 'rewatch') completedCount++;
    else if (status === 'in_progress') inProgressCount++;
    else if (status === 'plan_to_watch') plannedCount++;
  }

  const releasedTotal = countableReleased.length;
  const completionPercent =
    releasedTotal > 0 ? Math.round((completedCount / releasedTotal) * 100) : 0;

  return {
    universe,
    releasedTotal,
    completedCount,
    inProgressCount,
    plannedCount,
    upcomingAnnouncedCount: upcomingAnnounced.length,
    completionPercent,
  };
}

export function getAllFranchises(): { id: string; label: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const t of TITLES) {
    counts.set(t.franchiseId, (counts.get(t.franchiseId) ?? 0) + 1);
  }
  const labelMap: Record<string, string> = {
    avengers: 'Avengers',
    'iron-man': 'Iron Man',
    'captain-america': 'Captain America',
    thor: 'Thor',
    hulk: 'Hulk',
    guardians: 'Guardians of the Galaxy',
    'ant-man': 'Ant-Man & Wasp',
    'doctor-strange': 'Doctor Strange',
    'black-panther': 'Black Panther',
    'captain-marvel': 'Captain Marvel',
    'spider-man': 'Spider-Man',
    'spider-verse': 'Spider-Verse',
    'spider-noir': 'Spider-Noir',
    venom: 'Venom',
    'x-men': 'X-Men / Mutanten',
    deadpool: 'Deadpool',
    'fantastic-four': 'Fantastic Four',
    daredevil: 'Daredevil',
    punisher: 'The Punisher',
    blade: 'Blade',
    'ghost-rider': 'Ghost Rider',
    defenders: 'The Defenders',
    'jessica-jones': 'Jessica Jones',
    'luke-cage': 'Luke Cage',
    'iron-fist': 'Iron Fist',
    loki: 'Loki',
    'scarlet-witch': 'WandaVision / Scarlet Witch',
    hawkeye: 'Hawkeye',
    'moon-knight': 'Moon Knight',
    'ms-marvel': 'Ms. Marvel',
    'black-widow': 'Black Widow',
    'shang-chi': 'Shang-Chi',
    eternals: 'Eternals',
    thunderbolts: 'Thunderbolts*',
    'what-if': 'What If…? / Zombies',
    'one-shots': 'Marvel One-Shots',
    'agents-of-shield': 'Agents of S.H.I.E.L.D.',
    runaways: 'Runaways / Cloak & Dagger',
    inhumans: 'Inhumans',
    'solo-legacy': 'Einzelfiguren & Sonderwelten',
    'werewolf-by-night': 'Werewolf by Night',
    'nick-fury': 'Nick Fury',
    'wonder-man': 'Wonder Man',
    morbius: 'Morbius',
    'madame-web': 'Madame Web',
    kraven: 'Kraven the Hunter',
    nova: 'Nova (Bericht)',
    zodiac: 'Zodiac',
    monitoring: 'Gerüchte-Monitoring',
  };

  return Array.from(counts.entries())
    .map(([id, count]) => ({ id, label: labelMap[id] ?? id, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'de'));
}

export function getAllYearsAndDecades(): string[] {
  const years = new Set<string>();
  for (const t of TITLES) {
    if (t.primaryReleaseYear) years.add(String(t.primaryReleaseYear));
  }
  return Array.from(years).sort((a, b) => Number(b) - Number(a));
}

export function getAllUniversesWithCounts(): Array<Universe & { totalCount: number; releasedCount: number }> {
  return UNIVERSES.map((u) => {
    const related = TITLES.filter((t) => matchesUniverse(t, u.id));
    return {
      ...u,
      totalCount: related.length,
      releasedCount: related.filter((t) => t.countsTowardProgress).length,
    };
  });
}
