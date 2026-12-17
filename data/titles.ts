import type { Title } from '@/lib/types';
import { MCU_FILM_TITLES } from './titles-mcu';
import { MCU_AND_DEFENDERS_SERIES_TITLES } from './titles-series';
import { MULTIVERSE_AND_ARCHIVE_TITLES } from './titles-multiverse';

export const TITLES: Title[] = [
  ...MCU_FILM_TITLES,
  ...MCU_AND_DEFENDERS_SERIES_TITLES,
  ...MULTIVERSE_AND_ARCHIVE_TITLES,
];

export const TITLES_BY_ID: Record<string, Title> = Object.fromEntries(
  TITLES.map((title) => [title.id, title])
);

export const TITLES_BY_SLUG: Record<string, Title> = Object.fromEntries(
  TITLES.map((title) => [title.slug, title])
);

export function getTitleBySlug(slug: string): Title | undefined {
  return TITLES_BY_SLUG[slug];
}

export function getTitleById(id: string): Title | undefined {
  return TITLES_BY_ID[id];
}
