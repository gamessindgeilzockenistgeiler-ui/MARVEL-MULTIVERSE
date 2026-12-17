import type { AbstractAssetMeta } from '@/lib/types';

interface AbstractPosterProps {
  asset: AbstractAssetMeta;
  title: string;
  yearLabel?: string;
  className?: string;
  decorative?: boolean;
}

export function AbstractPoster({
  asset,
  title,
  yearLabel,
  className = '',
  decorative = true,
}: AbstractPosterProps) {
  const [c1, c2, c3] = asset.palette;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0c10] select-none ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `Abstraktes Multiversum-Motiv für ${title}`}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 22% 18%, ${c2}55 0%, transparent 56%), radial-gradient(circle at 82% 86%, ${c1}88 0%, transparent 62%), linear-gradient(155deg, #0b0c10 0%, #14161f 100%)`,
        }}
      />

      {/* Procedural SVG Multiverse Geometry */}
      <svg
        viewBox="0 0 240 320"
        className="absolute inset-0 h-full w-full opacity-75"
        fill="none"
      >
        <defs>
          <linearGradient id={`grad-${asset.emblemCode}-${asset.motif}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c3} stopOpacity="0.85" />
            <stop offset="50%" stopColor={c2} stopOpacity="0.65" />
            <stop offset="100%" stopColor={c1} stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {asset.motif === 'reactor' && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.2">
            <circle cx="120" cy="140" r="76" strokeDasharray="6 6" opacity="0.6" />
            <circle cx="120" cy="140" r="54" strokeWidth="1.6" />
            <circle cx="120" cy="140" r="28" opacity="0.85" />
            <path d="M120 42 L120 82 M120 198 L120 238 M22 140 L62 140 M178 140 L218 140" />
          </g>
        )}

        {asset.motif === 'helix' && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.4">
            <circle cx="120" cy="140" r="68" opacity="0.6" />
            <path d="M68 88 L172 192 M172 88 L68 192" strokeWidth="2.2" />
            <circle cx="120" cy="140" r="22" opacity="0.7" />
          </g>
        )}

        {asset.motif === 'web' && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.1">
            <circle cx="120" cy="140" r="26" />
            <circle cx="120" cy="140" r="52" opacity="0.75" />
            <circle cx="120" cy="140" r="80" opacity="0.45" />
            <path d="M120 50 L120 230 M30 140 L210 140 M56 76 L184 204 M184 76 L56 204" opacity="0.65" />
          </g>
        )}

        {asset.motif === 'prism' && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.5">
            <polygon points="120,56 196,192 44,192" />
            <polygon points="120,84 172,178 68,178" opacity="0.65" />
            <line x1="120" y1="56" x2="120" y2="220" opacity="0.5" />
          </g>
        )}

        {asset.motif === 'sigil' && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.4">
            <rect x="64" y="84" width="112" height="112" transform="rotate(45 120 140)" />
            <rect x="78" y="98" width="84" height="84" opacity="0.65" />
            <circle cx="120" cy="140" r="20" />
          </g>
        )}

        {(asset.motif === 'eclipse' || asset.motif === 'monolith' || asset.motif === 'archive') && (
          <g stroke={`url(#grad-${asset.emblemCode}-${asset.motif})`} strokeWidth="1.3">
            <rect x="68" y="58" width="104" height="164" rx="6" opacity="0.5" />
            <circle cx="120" cy="140" r="46" strokeWidth="2" />
            <line x1="44" y1="210" x2="196" y2="70" opacity="0.4" />
          </g>
        )}
      </svg>

      {/* Hairline frame & monogram */}
      <div className="relative z-10 flex h-full flex-col justify-between p-3">
        <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-white/60 uppercase">
          <span>{asset.emblemCode}</span>
          {yearLabel ? <span>{yearLabel}</span> : null}
        </div>
        <div className="border-t border-white/10 pt-2">
          <p className="line-clamp-2 text-xs font-semibold leading-snug text-[#f5f2eb]/90">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
