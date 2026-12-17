'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Download, Monitor, PackageCheck, ShieldCheck } from 'lucide-react';
import { WINDOWS_DESKTOP_DOWNLOADS } from '@/lib/desktop-downloads';

function DesktopAppIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex min-h-52 w-full max-w-[27rem] items-center justify-center px-5 py-7 sm:min-h-64"
    >
      <div className="absolute inset-x-8 top-1/2 h-32 -translate-y-1/2 rounded-full bg-red-700/25 blur-3xl" />
      <div className="absolute right-8 top-8 h-20 w-20 rounded-full border border-red-300/15" />
      <div className="absolute bottom-7 left-7 h-12 w-12 rotate-45 border border-white/10" />

      <div className="relative w-full max-w-[24rem] -rotate-2">
        <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-zinc-300/50 via-zinc-700/80 to-zinc-950 p-[1px] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
          <div className="overflow-hidden rounded-[calc(1rem-1px)] border border-black/70 bg-[#08090d]">
            <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-white/[0.035] px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              <span className="ml-auto font-mono text-[8px] tracking-[0.14em] text-zinc-500">
                MARVEL MULTIVERSE
              </span>
            </div>

            <div className="grid grid-cols-[0.8fr_1.2fr] gap-3 p-3 sm:gap-4 sm:p-4">
              <div className="relative flex min-h-24 flex-col justify-end overflow-hidden rounded-lg border border-red-200/15 bg-gradient-to-br from-red-950 via-[#1a0b10] to-zinc-950 p-2.5 sm:min-h-32 sm:p-3">
                <div className="absolute -right-7 -top-8 h-24 w-24 rounded-full border border-red-200/20 shadow-[0_0_30px_rgba(220,38,38,0.18)]" />
                <div className="absolute right-3 top-4 h-10 w-10 rotate-45 border border-zinc-300/20" />
                <span className="relative font-display text-[9px] font-bold tracking-[0.12em] text-white sm:text-[11px]">
                  MULTIVERSE
                </span>
                <span className="relative mt-1 text-[8px] text-zinc-400">YOUR WATCHLIST</span>
              </div>

              <div className="flex min-w-0 flex-col justify-center gap-2.5">
                <div>
                  <span className="font-mono text-[7px] tracking-[0.18em] text-red-300/80 sm:text-[8px]">
                    YOUR ARCHIVE
                  </span>
                  <div className="mt-1 h-1.5 w-4/5 rounded-full bg-white/10">
                    <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-red-800 to-red-300" />
                  </div>
                </div>
                {[0, 1, 2].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="h-6 w-6 shrink-0 rounded border border-white/10 bg-gradient-to-br from-zinc-600/70 to-zinc-950 sm:h-7 sm:w-7" />
                    <span className="min-w-0 flex-1 space-y-1">
                      <span className="block h-1 w-4/5 rounded-full bg-white/20" />
                      <span className="block h-1 w-2/5 rounded-full bg-white/10" />
                    </span>
                    <span className="h-3 w-3 rounded-full border border-red-300/60 bg-red-500/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto h-2.5 w-[108%] rounded-b-md border border-t-0 border-white/25 bg-gradient-to-b from-zinc-500 via-zinc-800 to-zinc-950 shadow-[0_8px_20px_rgba(0,0,0,0.45)]" />
        <div className="mx-auto h-1 w-20 rounded-b-lg bg-zinc-700/90" />
      </div>
    </div>
  );
}

export function DesktopDownloads() {
  const reduceMotion = useReducedMotion();
  const availableCount = WINDOWS_DESKTOP_DOWNLOADS.filter((download) => download.url).length;

  return (
    <motion.section
      id="desktop-downloads"
      aria-labelledby="desktop-downloads-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate scroll-mt-24 overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#09090c] shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:rounded-[2rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_15%,rgba(153,27,27,0.3),transparent_38%),linear-gradient(120deg,rgba(244,244,245,0.07),transparent_22%,transparent_78%,rgba(127,29,29,0.16))]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-200/60 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-16 h-48 w-48 rounded-full border border-red-200/10 sm:right-6 sm:top-10 sm:h-72 sm:w-72" />

      <div className="relative p-5 sm:p-8 lg:p-11">
        <div className="grid min-w-0 items-center gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="min-w-0 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200/20 bg-red-950/40 px-3 py-1.5 text-[10px] font-semibold tracking-[0.17em] text-red-100/90 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_12px_rgba(248,113,113,0.9)]" />
              Windows Desktop Edition
            </div>

            <div className="space-y-3">
              <h2
                id="desktop-downloads-heading"
                className="max-w-2xl font-display text-3xl font-bold leading-[1.05] tracking-[0.035em] text-[#f5f2eb] uppercase sm:text-4xl lg:text-5xl"
              >
                Your Marvel Universe.
                <span className="block bg-gradient-to-r from-red-300 via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                  Now on Desktop.
                </span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Erlebe MARVEL MULTIVERSE auch als eigenständige Windows-Anwendung. Lade die
                Desktop-Version herunter und verwalte deine Marvel-Watchlist direkt auf deinem PC.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-zinc-400 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-red-300" aria-hidden="true" />
                Lokale Fortschrittsspeicherung
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Monitor className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                Eigenständiges App-Fenster
              </span>
            </div>
          </div>

          <DesktopAppIllustration />
        </div>

        <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-2">
          {WINDOWS_DESKTOP_DOWNLOADS.map((download, index) => {
            const Icon = download.icon === 'installer' ? Monitor : PackageCheck;
            const hoverMotion = reduceMotion ? undefined : { y: -3 };

            return (
              <motion.article
                key={download.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                whileHover={hoverMotion}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.38, delay: reduceMotion ? 0 : index * 0.08 }}
                className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-black/35 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.055)] sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-red-200/20 bg-gradient-to-br from-red-950/90 to-zinc-900 text-red-200 shadow-[0_0_24px_rgba(127,29,29,0.2)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-zinc-100">{download.label}</h3>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] text-zinc-400">
                        .EXE
                      </span>
                    </div>
                    <p className="mt-1 break-all font-mono text-[10px] leading-relaxed text-zinc-500 sm:text-[11px]">
                      {download.fileName}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/10 bg-black/30 px-2 py-1 font-mono text-[10px] text-zinc-300">
                    {download.sizeLabel}
                  </span>
                </div>

                <p className="mt-3 min-h-10 text-xs leading-relaxed text-zinc-400">
                  {download.description}
                </p>

                {download.url ? (
                  <motion.a
                    href={download.url}
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    aria-label={`${download.label} herunterladen (${download.fileName}, ${download.sizeLabel})`}
                    whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                    className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-300/30 bg-gradient-to-r from-red-800 via-red-700 to-red-900 px-4 py-3 text-sm font-bold text-white shadow-[0_8px_26px_rgba(127,29,29,0.28)] transition hover:border-red-200/70 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download starten
                  </motion.a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="mt-4 inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-zinc-500"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Derzeit nicht verfügbar
                  </button>
                )}
              </motion.article>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p role="status" className="text-[11px] leading-relaxed text-zinc-500 sm:text-xs">
            {availableCount === WINDOWS_DESKTOP_DOWNLOADS.length
              ? 'Die Dateien werden über einen sicheren HTTPS-Downloadhost bereitgestellt.'
              : 'Die Windows-Downloads werden derzeit vorbereitet.'}
          </p>
          <p className="font-mono text-[10px] tracking-[0.12em] text-zinc-600 uppercase">
            Windows 10 / 11 · 64-bit
          </p>
        </div>
      </div>
    </motion.section>
  );
}
