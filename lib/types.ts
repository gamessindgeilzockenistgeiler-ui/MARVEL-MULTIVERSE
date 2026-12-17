export type UniverseId =
  | 'mcu-main'
  | 'fox-xmen'
  | 'spidey-raimi'
  | 'spidey-amazing'
  | 'spidey-mcu'
  | 'spidey-ssu'
  | 'spider-verse'
  | 'spider-noir'
  | 'blade-snipes'
  | 'ghost-rider-cage'
  | 'punisher-films'
  | 'defenders-saga'
  | 'fantastic-four-fox05'
  | 'fantastic-four-fox15'
  | 'fantastic-four-828'
  | 'legacy-marvel';

export type TitleFormat =
  | 'film'
  | 'series'
  | 'season'
  | 'special'
  | 'short'
  | 'tv_movie'
  | 'serial';

export type MediaMedium = 'live_action' | 'animation';

export type ReleaseStatus =
  | 'released'
  | 'announced'
  | 'reported'
  | 'rumored'
  | 'delayed'
  | 'inactive_uncertain'
  | 'cancelled'
  | 'unknown';

export type CanonConfidence =
  | 'official_mainline'
  | 'official_timeline'
  | 'alternate_continuity'
  | 'crossover'
  | 'legacy_unconfirmed'
  | 'uncertain'
  | 'unreleased_or_archive';

export type RelationType =
  | 'mainline'
  | 'co_production'
  | 'crossover'
  | 'spin_off'
  | 'reboot'
  | 'sequel'
  | 'standalone'
  | 'archive';

export type DatePrecision = 'day' | 'month' | 'year' | 'unknown';

export interface ReleaseRecord {
  date: string | null;
  precision: DatePrecision;
  market: string;
  medium: string;
  note?: string;
}

export interface StorySegment {
  label: string;
  yearStart?: number;
  yearEnd?: number;
  precision: 'exact' | 'approximate' | 'span' | 'branch' | 'multiversal' | 'unknown';
  branchLabel?: string;
  note: string;
}

export interface PrerequisiteRef {
  titleId: string;
  level: 'essential' | 'recommended' | 'optional_context';
  note: string;
}

export interface Source {
  id: string;
  title: string;
  publisher: string;
  sourceType: 'primary' | 'industry' | 'database';
  url: string;
  publishedAt?: string;
  checkedAt: string;
  covers: string;
}

export interface AbstractAssetMeta {
  kind: 'abstract-multiverse';
  palette: [string, string, string];
  motif:
    | 'reactor'
    | 'prism'
    | 'helix'
    | 'web'
    | 'sigil'
    | 'monolith'
    | 'eclipse'
    | 'archive';
  emblemCode: string;
  licenseStatus: 'original-procedural';
  credit: string;
  allowedUse: string;
  checkedAt: string;
}

export interface Universe {
  id: UniverseId;
  slug: string;
  name: string;
  shortName: string;
  studioLabel: string;
  eraLabel: string;
  summary: string;
  canonSummary: string;
  recommendedEntry: string;
  canonBadge: CanonConfidence;
  relatedUniverseIds: UniverseId[];
  accentHex: string;
  checkedAt: string;
  sourceIds: string[];
}

export interface Title {
  id: string;
  slug: string;
  originalTitle: string;
  titleDe: string;
  aliases: string[];
  characters: string[];
  studios: string[];
  castHighlight?: string[];
  format: TitleFormat;
  medium: MediaMedium;
  releaseStatus: ReleaseStatus;
  statusNote: string;
  releases: ReleaseRecord[];
  primaryReleaseDate: string | null;
  primaryReleaseYear: number | null;
  primaryContinuityId: UniverseId;
  franchiseId: string;
  relatedContinuityIds: UniverseId[];
  relationType: RelationType;
  canonConfidence: CanonConfidence;
  canonNote: string;
  storyDate: {
    sortValue: number | null;
    display: string;
    precision: 'exact' | 'approximate' | 'span' | 'branch' | 'multiversal' | 'unknown';
  };
  storySegments?: StorySegment[];
  mcuPhase?: string;
  saga?: string;
  runtimeMinutes?: number;
  seasonNumber?: number;
  episodeCount?: number;
  countsTowardProgress: boolean;
  isArchiveOnly?: boolean;
  recommendedPrerequisites: PrerequisiteRef[];
  spoilerLevel: 'none' | 'mild' | 'major';
  spoilerWarning?: string;
  synopsis: string;
  checkedAt: string;
  claims: {
    dateSourceIds: string[];
    statusSourceIds: string[];
    canonSourceIds: string[];
  };
  asset: AbstractAssetMeta;
}

export interface WatchOrderItem {
  titleId: string;
  step: number;
  branchTag?: string;
  uncertaintyNote?: string;
  rationale: string;
}

export interface WatchOrder {
  id: string;
  name: string;
  universeIds: UniverseId[];
  orderType: 'release' | 'story' | 'recommended';
  confidence: 'high' | 'medium' | 'low';
  description: string;
  sourceIds: string[];
  checkedAt: string;
  items: WatchOrderItem[];
}

// --- Personal Watchlist & Storage Types (Local MVP, Sync-Ready Boundary) ---

export type WatchStatus = 'none' | 'plan_to_watch' | 'in_progress' | 'completed' | 'rewatch';

export interface WatchState {
  titleId: string;
  status: WatchStatus;
  updatedAt: string;
  note?: string;
}

export interface SeriesProgress {
  titleId: string;
  watchedEpisodes: number[];
  totalEpisodes?: number;
  updatedAt: string;
}

export interface FavoritesState {
  titleIds: string[];
  updatedAt: string;
}

export interface UserWatchlistPayload {
  schemaVersion: 1;
  deviceScope: 'local-browser-only';
  exportedAt?: string;
  watchStates: Record<string, WatchState>;
  seriesProgress: Record<string, SeriesProgress>;
  favorites: FavoritesState;
}

export type ConflictResolutionChoice = 'keep_local' | 'use_imported' | 'merge_episodes';

export interface ImportConflict {
  id: string;
  kind: 'watch_state' | 'series_progress';
  titleId: string;
  titleName: string;
  localSummary: string;
  importedSummary: string;
  localUpdatedAt: string;
  importedUpdatedAt: string;
  recommendedChoice: ConflictResolutionChoice;
}

export interface ImportPreview {
  payload: UserWatchlistPayload;
  newWatchCount: number;
  newSeriesCount: number;
  addedFavoritesCount: number;
  conflicts: ImportConflict[];
  warnings: string[];
}

export interface StorageAdapter {
  readonly mode: 'local';
  readonly syncSupported: boolean;
  load(): Promise<UserWatchlistPayload>;
  save(payload: UserWatchlistPayload): Promise<void>;
  exportJson(payload: UserWatchlistPayload): string;
  parseAndPreviewImport(
    rawJson: string,
    current: UserWatchlistPayload,
    resolveTitleName: (titleId: string) => string
  ): ImportPreview;
  applyImport(
    current: UserWatchlistPayload,
    preview: ImportPreview,
    resolutions: Record<string, ConflictResolutionChoice>
  ): UserWatchlistPayload;
}
