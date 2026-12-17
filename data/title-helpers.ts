import type {
  AbstractAssetMeta,
  CanonConfidence,
  DatePrecision,
  MediaMedium,
  PrerequisiteRef,
  RelationType,
  ReleaseRecord,
  ReleaseStatus,
  StorySegment,
  Title,
  TitleFormat,
  UniverseId,
} from '@/lib/types';
import { RESEARCH_CHECKED_AT } from './sources';

const UNIVERSE_PALETTES: Record<UniverseId, [string, string, string]> = {
  'mcu-main': ['#7f1d1d', '#dc2626', '#cbd5e1'],
  'fox-xmen': ['#78350f', '#f59e0b', '#94a3b8'],
  'spidey-raimi': ['#7f1d1d', '#ef4444', '#64748b'],
  'spidey-amazing': ['#0c4a6e', '#38bdf8', '#e2e8f0'],
  'spidey-mcu': ['#881337', '#f43f5e', '#e2e8f0'],
  'spidey-ssu': ['#1e293b', '#64748b', '#991b1b'],
  'spider-verse': ['#831843', '#fb7185', '#38bdf8'],
  'spider-noir': ['#18181b', '#71717a', '#e4e4e7'],
  'blade-snipes': ['#450a0a', '#b45309', '#d4d4d8'],
  'ghost-rider-cage': ['#431407', '#f97316', '#a1a1aa'],
  'punisher-films': ['#18181b', '#52525b', '#e4e4e7'],
  'defenders-saga': ['#4c0519', '#be123c', '#cbd5e1'],
  'fantastic-four-fox05': ['#1e3a8a', '#3b82f6', '#e2e8f0'],
  'fantastic-four-fox15': ['#172554', '#2563eb', '#94a3b8'],
  'fantastic-four-828': ['#0369a1', '#38bdf8', '#fde68a'],
  'legacy-marvel': ['#292524', '#78716c', '#d6d3d1'],
};

const UNIVERSE_MOTIFS: Record<UniverseId, AbstractAssetMeta['motif']> = {
  'mcu-main': 'reactor',
  'fox-xmen': 'helix',
  'spidey-raimi': 'web',
  'spidey-amazing': 'web',
  'spidey-mcu': 'web',
  'spidey-ssu': 'eclipse',
  'spider-verse': 'prism',
  'spider-noir': 'monolith',
  'blade-snipes': 'sigil',
  'ghost-rider-cage': 'eclipse',
  'punisher-films': 'monolith',
  'defenders-saga': 'sigil',
  'fantastic-four-fox05': 'prism',
  'fantastic-four-fox15': 'monolith',
  'fantastic-four-828': 'reactor',
  'legacy-marvel': 'archive',
};

export interface TitleInput {
  id: string;
  slug: string;
  originalTitle: string;
  titleDe?: string;
  aliases?: string[];
  characters?: string[];
  studios?: string[];
  castHighlight?: string[];
  format?: TitleFormat;
  medium?: MediaMedium;
  releaseStatus?: ReleaseStatus;
  statusNote?: string;
  date: string | null;
  datePrecision?: DatePrecision;
  market?: string;
  releaseMedium?: string;
  extraReleases?: ReleaseRecord[];
  primaryContinuityId: UniverseId;
  franchiseId: string;
  relatedContinuityIds?: UniverseId[];
  relationType?: RelationType;
  canonConfidence: CanonConfidence;
  canonNote: string;
  storySortValue?: number | null;
  storyDisplay?: string;
  storyPrecision?: Title['storyDate']['precision'];
  storySegments?: StorySegment[];
  mcuPhase?: string;
  saga?: string;
  runtimeMinutes?: number;
  seasonNumber?: number;
  episodeCount?: number;
  countsTowardProgress?: boolean;
  isArchiveOnly?: boolean;
  recommendedPrerequisites?: PrerequisiteRef[];
  spoilerLevel?: 'none' | 'mild' | 'major';
  spoilerWarning?: string;
  synopsis: string;
  dateSourceIds: string[];
  statusSourceIds?: string[];
  canonSourceIds?: string[];
  emblemCode?: string;
}

export function buildTitle(input: TitleInput): Title {
  const precision: DatePrecision =
    input.datePrecision ??
    (input.date === null
      ? 'unknown'
      : input.date.length === 4
      ? 'year'
      : input.date.length === 7
      ? 'month'
      : 'day');

  const releaseStatus: ReleaseStatus = input.releaseStatus ?? 'released';
  const primaryRelease: ReleaseRecord = {
    date: input.date,
    precision,
    market: input.market ?? 'US',
    medium: input.releaseMedium ?? (input.format === 'series' || input.format === 'season' ? 'Streaming/TV' : 'Kino'),
  };

  const primaryYear =
    input.date && /^\d{4}/.test(input.date) ? Number(input.date.slice(0, 4)) : null;

  const isCountableDefault =
    releaseStatus === 'released' &&
    input.canonConfidence !== 'unreleased_or_archive' &&
    !input.isArchiveOnly;

  const emblemCode =
    input.emblemCode ??
    input.originalTitle
      .replace(/[^A-Za-z0-9 ]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');

  return {
    id: input.id,
    slug: input.slug,
    originalTitle: input.originalTitle,
    titleDe: input.titleDe ?? input.originalTitle,
    aliases: input.aliases ?? [],
    characters: input.characters ?? [],
    studios: input.studios ?? [],
    castHighlight: input.castHighlight,
    format: input.format ?? 'film',
    medium: input.medium ?? 'live_action',
    releaseStatus,
    statusNote:
      input.statusNote ??
      (releaseStatus === 'released'
        ? 'Am Stichtag 17.12.2026 regulär veröffentlicht.'
        : 'Status gemäß redaktioneller Quellenprüfung (17.12.2026).'),
    releases: [primaryRelease, ...(input.extraReleases ?? [])],
    primaryReleaseDate: input.date,
    primaryReleaseYear: primaryYear,
    primaryContinuityId: input.primaryContinuityId,
    franchiseId: input.franchiseId,
    relatedContinuityIds: input.relatedContinuityIds ?? [],
    relationType: input.relationType ?? 'mainline',
    canonConfidence: input.canonConfidence,
    canonNote: input.canonNote,
    storyDate: {
      sortValue: input.storySortValue ?? null,
      display: input.storyDisplay ?? 'Unbekannt / Nicht exakt datiert',
      precision: input.storyPrecision ?? (input.storySortValue !== undefined && input.storySortValue !== null ? 'exact' : 'unknown'),
    },
    storySegments: input.storySegments,
    mcuPhase: input.mcuPhase,
    saga: input.saga,
    runtimeMinutes: input.runtimeMinutes,
    seasonNumber: input.seasonNumber,
    episodeCount: input.episodeCount,
    countsTowardProgress: input.countsTowardProgress ?? isCountableDefault,
    isArchiveOnly: input.isArchiveOnly ?? input.canonConfidence === 'unreleased_or_archive',
    recommendedPrerequisites: input.recommendedPrerequisites ?? [],
    spoilerLevel: input.spoilerLevel ?? 'none',
    spoilerWarning: input.spoilerWarning,
    synopsis: input.synopsis,
    checkedAt: RESEARCH_CHECKED_AT,
    claims: {
      dateSourceIds: input.dateSourceIds,
      statusSourceIds: input.statusSourceIds ?? input.dateSourceIds,
      canonSourceIds: input.canonSourceIds ?? ['disney-mcu-order'],
    },
    asset: {
      kind: 'abstract-multiverse',
      palette: UNIVERSE_PALETTES[input.primaryContinuityId],
      motif: UNIVERSE_MOTIFS[input.primaryContinuityId],
      emblemCode: emblemCode || 'MM',
      licenseStatus: 'original-procedural',
      credit: 'MARVEL MULTIVERSE — Prozedurales geometrisches Motiv',
      allowedUse: 'Eigene abstrakte Geometrie ohne geschützte Filmstills, Logos oder Poster.',
      checkedAt: RESEARCH_CHECKED_AT,
    },
  };
}
