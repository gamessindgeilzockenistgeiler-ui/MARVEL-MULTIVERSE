'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  Compass,
  Film,
  GitBranch,
  Home,
  ListChecks,
  Menu,
  Play,
  X,
} from 'lucide-react';
import { useBackToClose } from '@/lib/use-back-to-close';
import { useIntro } from '@/components/visual/IntroController';
import { useWatchlist } from '@/components/progress/WatchlistProvider';

const MOBILE_TABS = [
  { href: '/', label: 'Start', icon: Home },
  { href: '/watchlist', label: 'Entdecken', icon: Film },
  { href: '/universes', label: 'Universen', icon: Compass },
  { href: '/timeline', label: 'Timeline', icon: GitBranch },
  { href: '/my-list', label: 'Liste', icon: ListChecks },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { replayIntro } = useIntro();
  const { data, hydrated } = useWatchlist();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useBackToClose(menuOpen, () => setMenuOpen(false), 'mobile-nav-drawer');

  useEffect(() => {
    if (menuOpen) {
      closeBtnRef.current?.focus();
    }
  }, [menuOpen]);

  const trackedCount = hydrated
    ? Object.values(data.watchStates).filter((s) => s.status !== 'none').length
    : 0;

  return (
    <>
      <nav
        aria-label="Mobile Hauptnavigation"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-white/15 bg-[#08090d]/95 backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-6 items-stretch px-1 py-1">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              tab.href === '/'
                ? pathname === '/'
                : pathname === tab.href || pathname.startsWith(`${tab.href}/`);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-medium transition ${
                  isActive
                    ? 'bg-red-950/55 text-[#f5f2eb] font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-3 left-3 h-0.5 rounded-full bg-red-500"
                  />
                )}
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-red-400' : 'text-zinc-400'}`}
                  aria-hidden="true"
                />
                <span className="truncate max-w-full">{tab.label}</span>
                {tab.href === '/my-list' && trackedCount > 0 ? (
                  <span
                    aria-label={`${trackedCount} markierte Titel`}
                    className="absolute top-1 right-2 rounded-full bg-red-600 px-1 text-[9px] leading-tight font-bold text-white"
                  >
                    {trackedCount}
                  </span>
                ) : null}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-secondary-menu"
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            <Menu className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            <span>Menü</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Erweitertes mobiles Menü" id="mobile-secondary-menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
              className="panel-obsidian absolute right-0 bottom-0 left-0 max-h-[82dvh] overflow-y-auto rounded-t-2xl border-t border-white/20 p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="font-display text-sm font-bold tracking-widest text-[#f5f2eb] uppercase">
                    MARVEL MULTIVERSE
                  </p>
                  <p className="text-xs text-zinc-400">Weitere Bereiche &amp; Werkzeuge</p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Menü schließen"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:border-red-400"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <Link
                  href="/sources"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-[#f5f2eb] hover:border-red-400/50"
                >
                  <BookOpen className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <div>
                    <div>Quellen &amp; Methodik</div>
                    <div className="text-xs text-zinc-400">Statusregeln &amp; Datenstand 17.12.2026</div>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    replayIntro();
                  }}
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-left text-sm font-medium text-[#f5f2eb] hover:border-red-400/50"
                >
                  <Play className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <div>
                    <div>Cineastisches Intro</div>
                    <div className="text-xs text-zinc-400">Sequenz erneut abspielen</div>
                  </div>
                </button>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Schnelleinstiege nach Bereich
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/universes/marvel-cinematic-universe"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200"
                  >
                    MCU Hauptreihe
                  </Link>
                  <Link
                    href="/universes/fox-xmen"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200"
                  >
                    Fox X-Men
                  </Link>
                  <Link
                    href="/universes/defenders-saga"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200"
                  >
                    Defenders Saga
                  </Link>
                  <Link
                    href="/watchlist?status=announced"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-amber-400/30 bg-amber-950/30 px-3 py-2 text-xs font-medium text-amber-100"
                  >
                    Bestätigte Zukunft
                  </Link>
                  <Link
                    href="/watchlist?speculative=1"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-sky-400/30 bg-sky-950/30 px-3 py-2 text-xs font-medium text-sky-100"
                  >
                    Berichte &amp; Gerüchte
                  </Link>
                  <Link
                    href="/watchlist?archive=1"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-stone-500/40 bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200"
                  >
                    Erweitertes Archiv
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
