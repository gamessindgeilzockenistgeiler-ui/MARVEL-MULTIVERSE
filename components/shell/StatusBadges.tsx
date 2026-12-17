import {
  AlertTriangle,
  Archive,
  Ban,
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  GitBranch,
  HelpCircle,
  Layers,
  ListChecks,
  Newspaper,
  PauseCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CANON_CONFIDENCE_META,
  RELEASE_STATUS_META,
  WATCH_STATUS_META,
} from '@/lib/taxonomy';
import type { CanonConfidence, ReleaseStatus, WatchStatus } from '@/lib/types';

function CanonIcon({ symbol }: { symbol: (typeof CANON_CONFIDENCE_META)[CanonConfidence]['symbol'] }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (symbol) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'list':
      return <ListChecks className={cls} aria-hidden="true" />;
    case 'split':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'archive':
      return <Archive className={cls} aria-hidden="true" />;
    default:
      return <HelpCircle className={cls} aria-hidden="true" />;
  }
}

function StatusIcon({ symbol }: { symbol: (typeof RELEASE_STATUS_META)[ReleaseStatus]['symbol'] }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (symbol) {
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'calendar':
      return <CalendarClock className={cls} aria-hidden="true" />;
    case 'newspaper':
      return <Newspaper className={cls} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'pause':
      return <PauseCircle className={cls} aria-hidden="true" />;
    case 'ban':
      return <Ban className={cls} aria-hidden="true" />;
    default:
      return <HelpCircle className={cls} aria-hidden="true" />;
  }
}

export function CanonBadge({
  confidence,
  compact = false,
}: {
  confidence: CanonConfidence;
  compact?: boolean;
}) {
  const meta = CANON_CONFIDENCE_META[confidence];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide ${meta.toneClass}`}
    >
      <CanonIcon symbol={meta.symbol} />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}

export function ReleaseStatusBadge({
  status,
  compact = false,
}: {
  status: ReleaseStatus;
  compact?: boolean;
}) {
  const meta = RELEASE_STATUS_META[status];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide ${meta.toneClass}`}
    >
      <StatusIcon symbol={meta.symbol} />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}

export function WatchStatusBadge({ status }: { status: WatchStatus }) {
  if (status === 'none') return null;
  const meta = WATCH_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.toneClass}`}
    >
      <span>{meta.shortLabel}</span>
    </span>
  );
}
