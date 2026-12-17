import type {
  CanonConfidence,
  MediaMedium,
  ReleaseRecord,
  ReleaseStatus,
  TitleFormat,
  WatchStatus,
} from './types';

export interface StatusMeta {
  value: ReleaseStatus;
  label: string;
  shortLabel: string;
  description: string;
  symbol: 'check' | 'calendar' | 'newspaper' | 'alert' | 'clock' | 'pause' | 'ban' | 'help';
  toneClass: string;
  isConfirmedUpcoming: boolean;
}

export const RELEASE_STATUS_META: Record<ReleaseStatus, StatusMeta> = {
  released: {
    value: 'released',
    label: 'Veröffentlicht',
    shortLabel: 'Erschienen',
    description: 'Titel ist bis zum aktuellen Prüfstichtag (17.12.2026) öffentlich erschienen.',
    symbol: 'check',
    toneClass: 'border-emerald-500/35 bg-emerald-500/12 text-emerald-200',
    isConfirmedUpcoming: false,
  },
  announced: {
    value: 'announced',
    label: 'Offiziell angekündigt',
    shortLabel: 'Angekündigt',
    description: 'Rechteinhaber oder Studio hat das Projekt oder ein Datum selbst bestätigt.',
    symbol: 'calendar',
    toneClass: 'border-amber-400/40 bg-amber-500/14 text-amber-100',
    isConfirmedUpcoming: true,
  },
  reported: {
    value: 'reported',
    label: 'Branchenbericht',
    shortLabel: 'Berichtet',
    description: 'Glaubwürdige Branchenberichte deuten auf Entwicklung hin – keine offizielle Studioankündigung.',
    symbol: 'newspaper',
    toneClass: 'border-sky-400/35 bg-sky-500/12 text-sky-100',
    isConfirmedUpcoming: false,
  },
  rumored: {
    value: 'rumored',
    label: 'Gerücht / Unbestätigt',
    shortLabel: 'Gerücht',
    description: 'Unbestätigte Spekulation oder Social-Media-Gerücht. Zählt nicht als bevorstehender Release.',
    symbol: 'alert',
    toneClass: 'border-rose-400/35 bg-rose-500/12 text-rose-200',
    isConfirmedUpcoming: false,
  },
  delayed: {
    value: 'delayed',
    label: 'Verschoben',
    shortLabel: 'Verschoben',
    description: 'Ein früherer Termin wurde verschoben oder ist verstrichen.',
    symbol: 'clock',
    toneClass: 'border-orange-400/35 bg-orange-500/12 text-orange-100',
    isConfirmedUpcoming: false,
  },
  inactive_uncertain: {
    value: 'inactive_uncertain',
    label: 'Früher angekündigt · Unklar',
    shortLabel: 'Unklar / Pausiert',
    description: 'Einst angekündigt, zuletzt stark infrage gestellt oder ohne aktuellen Starttermin.',
    symbol: 'pause',
    toneClass: 'border-zinc-400/40 bg-zinc-500/15 text-zinc-200',
    isConfirmedUpcoming: false,
  },
  cancelled: {
    value: 'cancelled',
    label: 'Abgebrochen',
    shortLabel: 'Abgebrochen',
    description: 'Ausdrücklich vom Studio oder Rechteinhaber eingestellt.',
    symbol: 'ban',
    toneClass: 'border-red-500/40 bg-red-950/50 text-red-200',
    isConfirmedUpcoming: false,
  },
  unknown: {
    value: 'unknown',
    label: 'Archiv / Unbekannt',
    shortLabel: 'Unbekannt',
    description: 'Kein regulärer öffentlicher Kinostart oder unklarer Veröffentlichungsstatus.',
    symbol: 'help',
    toneClass: 'border-stone-500/40 bg-stone-800/70 text-stone-200',
    isConfirmedUpcoming: false,
  },
};

export interface CanonMeta {
  value: CanonConfidence;
  label: string;
  shortLabel: string;
  description: string;
  symbol: 'shield' | 'list' | 'split' | 'layers' | 'compass' | 'help' | 'archive';
  toneClass: string;
}

export const CANON_CONFIDENCE_META: Record<CanonConfidence, CanonMeta> = {
  official_mainline: {
    value: 'official_mainline',
    label: 'Bestätigte Hauptkontinuität',
    shortLabel: 'Bestätigt',
    description: 'Primärquelle ordnet das Werk explizit der Hauptkontinuität dieses Universums zu.',
    symbol: 'shield',
    toneClass: 'border-red-500/45 bg-red-950/45 text-red-100',
  },
  official_timeline: {
    value: 'official_timeline',
    label: 'Offizielle Timeline',
    shortLabel: 'Offizielle Timeline',
    description: 'In der offiziellen Disney+-/Marvel-Timeline gelistet (Aufnahme ist datiert und kann sich ändern).',
    symbol: 'list',
    toneClass: 'border-amber-400/40 bg-amber-950/35 text-amber-100',
  },
  crossover: {
    value: 'crossover',
    label: 'Multiversum-Crossover',
    shortLabel: 'Crossover',
    description: 'Verbindet Figuren oder Universen, ohne frühere Filmreihen pauschal zur Hauptkontinuität zu erklären.',
    symbol: 'split',
    toneClass: 'border-fuchsia-400/40 bg-fuchsia-950/35 text-fuchsia-100',
  },
  alternate_continuity: {
    value: 'alternate_continuity',
    label: 'Eigenständige Reihe',
    shortLabel: 'Eigenständig',
    description: 'Getrennte Kontinuität oder bestätigte Alternativwelt außerhalb der MCU-Hauptwelt.',
    symbol: 'layers',
    toneClass: 'border-slate-400/40 bg-slate-800/70 text-slate-100',
  },
  legacy_unconfirmed: {
    value: 'legacy_unconfirmed',
    label: 'Legacy · Ohne Hauptkanon-Beleg',
    shortLabel: 'Legacy / Unbelegt',
    description: 'Ältere oder separat produzierte Marvel-Adaption ohne festgeschriebene moderne Hauptkontinuität.',
    symbol: 'compass',
    toneClass: 'border-zinc-500/40 bg-zinc-900/80 text-zinc-200',
  },
  uncertain: {
    value: 'uncertain',
    label: 'Unklar / Widersprüchlich',
    shortLabel: 'Unklar',
    description: 'Retcons, widersprüchliche Aussagen oder lose Post-Credit-Andeutungen verhindern eine sichere Einordnung.',
    symbol: 'help',
    toneClass: 'border-orange-400/45 bg-orange-950/40 text-orange-100',
  },
  unreleased_or_archive: {
    value: 'unreleased_or_archive',
    label: 'Außerhalb des Erzählkanons (Archiv)',
    shortLabel: 'Archiv / Unveröffentlicht',
    description: 'Unveröffentlichte Produktion oder Archivmaterial – zählt nicht als regulärer Watchlist-Release.',
    symbol: 'archive',
    toneClass: 'border-stone-500/40 bg-stone-900 text-stone-300',
  },
};

export const FORMAT_LABELS: Record<TitleFormat, string> = {
  film: 'Kinofilm',
  series: 'Serie',
  season: 'Staffel',
  special: 'Special',
  short: 'Kurzfilm',
  tv_movie: 'TV-Film',
  serial: 'Serial',
};

export const MEDIUM_LABELS: Record<MediaMedium, string> = {
  live_action: 'Realfilm / Live-Action',
  animation: 'Animation',
};

export const WATCH_STATUS_META: Record<
  WatchStatus,
  { label: string; shortLabel: string; toneClass: string }
> = {
  none: {
    label: 'Nicht auf Liste',
    shortLabel: 'Hinzufügen',
    toneClass: 'border-zinc-700 bg-zinc-900/90 text-zinc-300',
  },
  plan_to_watch: {
    label: 'Später ansehen',
    shortLabel: 'Geplant',
    toneClass: 'border-sky-400/40 bg-sky-500/15 text-sky-100',
  },
  in_progress: {
    label: 'Begonnen',
    shortLabel: 'Begonnen',
    toneClass: 'border-amber-400/45 bg-amber-500/15 text-amber-100',
  },
  completed: {
    label: 'Gesehen',
    shortLabel: 'Gesehen',
    toneClass: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-100',
  },
  rewatch: {
    label: 'Erneut ansehen',
    shortLabel: 'Rewatch',
    toneClass: 'border-red-400/50 bg-red-500/18 text-red-100',
  },
};

export function formatReleaseDate(release: ReleaseRecord | undefined): string {
  if (!release || !release.date) {
    return 'Termin offen';
  }
  if (release.precision === 'year') {
    return release.date;
  }
  if (release.precision === 'month') {
    const [year, month] = release.date.split('-');
    const monthNames = [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember',
    ];
    const mIdx = Number(month) - 1;
    return mIdx >= 0 && mIdx < 12 ? `${monthNames[mIdx]} ${year}` : release.date;
  }
  const parts = release.date.split('-');
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }
  return release.date;
}

export function formatRuntime(minutes?: number): string | null {
  if (!minutes || minutes <= 0) return null;
  if (minutes < 60) return `${minutes} Min.`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hours} Std.` : `${hours} Std. ${mins} Min.`;
}
