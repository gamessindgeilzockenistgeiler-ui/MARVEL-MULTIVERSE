'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowDown, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useWatchlist } from '@/components/progress/WatchlistProvider';
import { useIntro } from '@/components/visual/IntroController';

const MultiverseScene = dynamic(
  () => import('@/components/visual/MultiverseScene').then((module) => module.MultiverseScene),
  { ssr: false, loading: () => null }
);

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const isInView = useInView(heroRef, { once: false, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const { isIntroOpen } = useIntro();
  const { data, hydrated } = useWatchlist();
  const trackedCount = hydrated
    ? Object.values(data.watchStates).filter((state) => state.status !== 'none').length
    : 0;
  const favoriteCount = hydrated ? data.favorites.titleIds.length : 0;
  const showScene = isInView && !isIntroOpen && !prefersReducedMotion;

  return (
    <section
      ref={heroRef}
      aria-labelledby="home-hero-heading"
      className="home-hero relative isolate flex min-h-[min(760px,88svh)] items-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[720px] lg:px-8"
    >
      <div className="home-hero__grid" aria-hidden="true" />
      <div className="home-hero__flare" aria-hidden="true" />
      {showScene ? (
        <div className="home-hero__scene" aria-hidden="true">
          <MultiverseScene />
        </div>
      ) : (
        <div className="home-hero__scene home-hero__scene--static" aria-hidden="true">
          <div className="scene-static-fallback" />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-950/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-red-200 uppercase sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Ein Archiv. Viele Kontinuitäten.
          </p>
          <div className="space-y-3">
            <h1
              id="home-hero-heading"
              className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.045em] text-[#f5f2eb] sm:text-6xl lg:text-7xl"
            >
              MARVEL
              <span className="block bg-gradient-to-r from-red-200 via-red-500 to-zinc-300 bg-clip-text text-transparent">
                MULTIVERSE
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Deine Watchlist durch Marvels Film- und Serienwelten. Mit belegten Daten, getrennten
              Zeitlinien und Platz für offene Fragen.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/watchlist" className="primary-button">
              Katalog entdecken <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/universes" className="secondary-button">
              Universen erkunden
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-zinc-400 sm:text-sm">
            <span>{hydrated ? `${trackedCount} Titel markiert` : 'Persönlicher Fortschritt'}</span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              {hydrated ? `${favoriteCount} Favoriten` : 'Favoriten & Watchlist'}
            </span>
            <Link href="/my-list" className="text-red-200 hover:text-white hover:underline">
              Meine Liste öffnen
            </Link>
          </div>
        </motion.div>
      </div>

      <a href="#universes-heading" className="home-hero__scroll" aria-label="Zu den Universen scrollen">
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Scroll zum Einstieg</span>
      </a>

      <div className="home-hero__frame" aria-hidden="true">
        MM—001
      </div>
    </section>
  );
}
