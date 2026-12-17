import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://marvel-multiverse-nine.vercel.app';

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
  absoluteTitle?: boolean;
};

function conciseDescription(value: string): string {
  const normalized = value.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 160) return normalized;

  const shortened = normalized.slice(0, 157);
  const lastSpace = shortened.lastIndexOf(' ');
  return `${shortened.slice(0, lastSpace > 120 ? lastSpace : shortened.length).trimEnd()}…`;
}

export function createPageMetadata({
  title,
  description,
  path,
  indexable = true,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = new URL(path, SITE_ORIGIN).toString();
  const safeDescription = conciseDescription(description);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: safeDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'de_DE',
      siteName: 'MARVEL MULTIVERSE',
      title,
      description: safeDescription,
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: safeDescription,
    },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
  };
}
