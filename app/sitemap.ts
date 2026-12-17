import type { MetadataRoute } from 'next';
import { TITLES } from '@/data/titles';
import { UNIVERSES } from '@/data/universes';
import { SITE_ORIGIN } from '@/lib/seo';

// Verified source files and the legal draft pages were last edited on this date.
// Keep this date tied to a real content change; do not replace it with build time.
const CONTENT_LAST_MODIFIED = '2026-12-17';

const INDEXABLE_TITLE_STATUSES = new Set([
  'released',
  'announced',
  'delayed',
  'cancelled',
]);

const STATIC_PATHS = [
  '/',
  '/timeline',
  '/watchlist',
  '/universes',
  '/sources',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const titlePaths = TITLES.filter((title) => INDEXABLE_TITLE_STATUSES.has(title.releaseStatus))
    .map((title) => `/titles/${title.slug}`);
  const universePaths = UNIVERSES.map((universe) => `/universes/${universe.slug}`);
  const paths = Array.from(new Set([...STATIC_PATHS, ...universePaths, ...titlePaths]));

  return paths.map((path) => ({
    url: path === '/' ? SITE_ORIGIN : new URL(path, SITE_ORIGIN).toString(),
    lastModified: CONTENT_LAST_MODIFIED,
  }));
}
