import { UNIVERSES_BY_ID } from '@/data/universes';
import type { Title, Universe } from './types';

export type TimelineMode = 'release' | 'story';
export type TimelineMediaFilter = 'all' | 'films' | 'series';

export interface TimelineEntry {
  title: Title;
  primaryUniverse: Universe;
  sortKey: number;
  yearBucket: string;
  uncertaintyTag: string | null;
}

export interface TimelineBucket {
  key: string;
  label: string;
  subtitle?: string;
  isUncertainGroup: boolean;
  entries: TimelineEntry[];
}

export interface MasterTimeline {
  /** One globally sorted list; continuity is metadata, never a lane. */
  entries: TimelineEntry[];
  /** Date labels group the shared list without splitting it by universe. */
  buckets: TimelineBucket[];
  totalEntries: number;
}

const EPISODIC_FORMATS = new Set<Title['format']>(['series', 'season', 'serial']);

export function isSeriesFormat(format: Title['format']): boolean {
  return EPISODIC_FORMATS.has(format);
}

function releaseSortKey(title: Title): number {
  const date = title.primaryReleaseDate;
  if (!date) return Number.POSITIVE_INFINITY;

  const [year = '9999', month = '06', day = '15'] = date.split('-');
  return Number(year) * 10000 + Number(month) * 100 + Number(day);
}

function storyYearBucket(title: Title): { label: string; tag: string | null } {
  const { sortValue, precision } = title.storyDate;

  if (precision === 'multiversal') {
    return { label: 'Multiversal / außerhalb linearer Zeit', tag: 'Multiversale Zeit' };
  }
  if (precision === 'branch' && sortValue === null) {
    return { label: 'Alternative Zeitlinien und Zweige', tag: 'Zeitlinien-Zweig' };
  }
  if (precision === 'unknown' || sortValue === null) {
    return { label: 'Storyposition unbekannt / nicht belegt', tag: 'Storydatum offen' };
  }
  const precisionTag = precision === 'branch'
    ? 'Zeitlinien-Zweig'
    : precision === 'span'
      ? 'Zeitspanne'
      : precision === 'approximate'
        ? 'Näherung'
        : null;
  if (sortValue < 1940) return { label: 'Vor 1940', tag: precisionTag };
  if (sortValue < 1970) return { label: '1940er – 1960er', tag: precisionTag };
  if (sortValue < 2000) return { label: '1970er – 1990er', tag: precisionTag };

  return {
    label: String(Math.floor(sortValue)),
    tag: precisionTag,
  };
}

function releaseYearBucket(title: Title): { label: string; tag: string | null } {
  if (!title.primaryReleaseYear) {
    return {
      label: title.releaseStatus === 'announced' ? 'Angekündigt · Startdatum offen' : 'Startdatum unbekannt',
      tag: title.releaseStatus === 'announced' ? 'Angekündigt' : 'Datum offen',
    };
  }

  return {
    label: String(title.primaryReleaseYear),
    tag: title.releaseStatus === 'announced' ? 'Angekündigt' : null,
  };
}

function isNonLinearStoryGroup(title: Title): boolean {
  return (
    title.storyDate.precision === 'multiversal' ||
    title.storyDate.precision === 'unknown' ||
    title.storyDate.sortValue === null
  );
}

function compareEntries(a: TimelineEntry, b: TimelineEntry): number {
  if (a.sortKey !== b.sortKey) return a.sortKey - b.sortKey;

  // Keep different universes visibly mixed while making otherwise equal dates stable.
  const releaseDateOrder = (a.title.primaryReleaseDate ?? '9999').localeCompare(
    b.title.primaryReleaseDate ?? '9999'
  );
  if (releaseDateOrder !== 0) return releaseDateOrder;

  const continuityOrder = a.title.primaryContinuityId.localeCompare(b.title.primaryContinuityId);
  if (continuityOrder !== 0) return continuityOrder;
  return a.title.titleDe.localeCompare(b.title.titleDe, 'de');
}

export function buildTimelineData(
  titles: Title[],
  mode: TimelineMode,
  mediaFilter: TimelineMediaFilter
): MasterTimeline {
  const eligible = titles.filter((title) => {
    // The master timeline shows actual released works and official announcements. Rumours,
    // cancellations, and unreleased archive records are kept out of the story chronology.
    if (title.releaseStatus === 'reported' || title.releaseStatus === 'rumored') return false;
    if (title.releaseStatus === 'inactive_uncertain' || title.releaseStatus === 'cancelled') return false;
    if (title.canonConfidence === 'unreleased_or_archive') return false;

    const isSeries = isSeriesFormat(title.format);
    if (mediaFilter === 'films' && isSeries) return false;
    if (mediaFilter === 'series' && !isSeries) return false;
    return true;
  });

  const entries = eligible.map((title): TimelineEntry => {
    const storyValue = title.storyDate.sortValue;
    const chronologicalUnknown = mode === 'story' && (storyValue === null || isNonLinearStoryGroup(title));
    const sortKey = mode === 'story'
      ? chronologicalUnknown
        ? Number.POSITIVE_INFINITY
        : storyValue ?? Number.POSITIVE_INFINITY
      : releaseSortKey(title);
    const bucket = mode === 'story' ? storyYearBucket(title) : releaseYearBucket(title);

    return {
      title,
      primaryUniverse: UNIVERSES_BY_ID[title.primaryContinuityId],
      sortKey,
      yearBucket: bucket.label,
      uncertaintyTag: bucket.tag,
    };
  });

  entries.sort(compareEntries);

  const bucketMap = new Map<string, TimelineBucket>();
  for (const entry of entries) {
    const existing = bucketMap.get(entry.yearBucket);
    if (existing) {
      existing.entries.push(entry);
      continue;
    }

    const isUncertainGroup =
      entry.yearBucket.includes('unbekannt') ||
      entry.yearBucket.includes('nicht belegt') ||
      entry.yearBucket.includes('außerhalb linearer Zeit') ||
      entry.yearBucket.includes('Alternative Zeitlinien') ||
      entry.yearBucket.includes('Zeitspanne') ||
      entry.yearBucket.startsWith('Angekündigt');

    bucketMap.set(entry.yearBucket, {
      key: entry.yearBucket,
      label: entry.yearBucket,
      subtitle:
        entry.yearBucket === 'Storyposition unbekannt / nicht belegt'
          ? 'Diese Einordnungen bleiben am Ende der gemeinsamen Erzählzeitlinie. Ein Kinostartdatum wird nicht als Handlungsdatum verwendet.'
          : entry.yearBucket === 'Alternative Zeitlinien und Zweige'
            ? 'Zeitreisen, Resets und alternative Realitäten sind markiert; ihre einzelnen Abschnitte stehen auf den Karten.'
            : entry.yearBucket === 'Multiversal / außerhalb linearer Zeit'
              ? 'Diese Geschichten verlaufen außerhalb einer gemeinsamen Kalenderzeit.'
              : entry.yearBucket === 'Mehrere Epochen / Zeitspanne'
                ? 'Der Datensatz umfasst mehrere Storyjahre und wird nicht auf einen einzelnen Tag festgelegt.'
                : undefined,
      isUncertainGroup,
      entries: [entry],
    });
  }

  return {
    entries,
    buckets: Array.from(bucketMap.values()),
    totalEntries: entries.length,
  };
}
