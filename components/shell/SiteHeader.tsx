'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Compass, Film, GitBranch, ListChecks, Play, Search } from 'lucide-react';
import { useIntro } from '@/components/visual/IntroController';
import { useWatchlist } from '@/components/progress/WatchlistProvider';

const PRIMARY_LINKS = [
  { href: '/watchlist', label: 'Entdecken', icon: Film },
  { href: '/universes', label: 'Universen', icon: Compass },
  { href: '/timeline', label: 'Timeline', icon: GitBranch },
  { href: '/my-list', label: 'Meine Liste', icon: ListChecks },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { replayIntro } = useIntro();
  const { data, hydrated } = useWatchlist();
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const trackedCount = hydrated
    ? Object.values(data.watchStates).filter((s) => s.status !== 'none').length
    : 0;

  // Global keyboard shortcut `/` focuses search input (outside existing inputs)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        if (searchInputRef.current && window.innerWidth >= 1024) {
          e.preventDefault();
          searchInputRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/watchlist?q=${encodeURIComponent(trimmed)}` : '/watchlist');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Crest (custom metallic emblem, never Marvel Studios brick copy) */}
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 transition hover:opacity-95"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/45 bg-gradient-to-br from-red-900/60 via-zinc-900 to-black shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="font-display text-xs font-bold tracking-widest text-[#f5f2eb]">
              MM
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#f5f2eb] uppercase sm:text-base">
              MARVEL MULTIVERSE
            </span>
            <span className="text-[10px] tracking-wider text-zinc-400">
              Watchlist &amp; Kontinuitäts-Archiv
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border-red-500/50 bg-red-950/45 text-[#f5f2eb] shadow-[inset_0_-2px_0_#ef4444]'
                    : 'border-transparent text-zinc-300 hover:border-white/10 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 text-red-400" aria-hidden="true" />
                <span>{item.label}</span>
                {item.href === '/my-list' && trackedCount > 0 ? (
                  <span className="rounded-full bg-red-600/25 px-1.5 py-0.5 font-mono text-[10px] text-red-200">
                    {trackedCount}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search + Secondary Tools */}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearchSubmit} role="search" className="hidden lg:block">
            <label htmlFor="global-desktop-search" className="sr-only">
              Titel, Figur, Jahr oder Reihe suchen
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-zinc-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="global-desktop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Suchen (Taste /)…"
                className="h-10 w-52 rounded-lg border border-white/15 bg-zinc-900/90 pr-3 pl-9 text-sm text-[#f5f2eb] placeholder:text-zinc-500 transition focus:w-64 focus:border-red-500/60 focus:outline-none"
              />
            </div>
          </form>

          <Link
            href="/sources"
            aria-current={pathname === '/sources' ? 'page' : undefined}
            className={`hidden min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition xl:inline-flex ${
              pathname === '/sources'
                ? 'border-red-500/45 bg-red-950/35 text-white'
                : 'border-white/12 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>Quellen</span>
          </Link>

          <button
            type="button"
            onClick={replayIntro}
            title="Cineastisches Intro erneut abspielen"
            aria-label="Cineastisches Intro erneut abspielen"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-red-400/45 hover:bg-red-950/35 sm:inline-flex"
          >
            <Play className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
            <span className="hidden md:inline">Intro</span>
          </button>

          {/* Mobile Quick Search Link */}
          <Link
            href="/watchlist#catalog-search"
            aria-label="Suche im Katalog öffnen"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 transition hover:border-red-400/50 lg:hidden"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
