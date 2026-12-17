import Link from 'next/link';
import { RESEARCH_CHECKED_AT } from '@/data/sources';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#050507]/90 pb-24 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded border border-red-500/45 bg-red-950/60 font-display text-[10px] font-bold tracking-widest text-white">
              MM
            </span>
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#f5f2eb] uppercase">
              MARVEL MULTIVERSE
            </span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Unabhängiges Fan- und Watchlist-Projekt ohne offizielle Zugehörigkeit zu Marvel Studios,
            The Walt Disney Company oder Sony Pictures. Alle Katalogfakten basieren auf
            dokumentierten Primär- und Datenbankquellen; statt urheberrechtlich geschützter Poster
            werden eigene abstrakte Multiversum-Motive genutzt.
          </p>
          <p className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-zinc-300">
            <span>Daten- und Prüfstand: {RESEARCH_CHECKED_AT}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h2 className="mb-3 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Navigation
            </h2>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link href="/" className="hover:text-white">Startseite</Link></li>
              <li><Link href="/watchlist" className="hover:text-white">Entdecken / Katalog</Link></li>
              <li><Link href="/universes" className="hover:text-white">Universen</Link></li>
              <li><Link href="/timeline" className="hover:text-white">Timeline</Link></li>
              <li><Link href="/my-list" className="hover:text-white">Meine Liste</Link></li>
              <li><Link href="/#desktop-downloads" className="hover:text-white">Windows Desktop-App</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Kuratierte Welten
            </h2>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link href="/universes/marvel-cinematic-universe" className="hover:text-white">MCU Hauptreihe</Link></li>
              <li><Link href="/universes/fox-xmen" className="hover:text-white">Fox X-Men</Link></li>
              <li><Link href="/universes/spider-man-mcu" className="hover:text-white">Spider-Man (MCU)</Link></li>
              <li><Link href="/universes/defenders-saga" className="hover:text-white">Defenders Saga</Link></li>
              <li><Link href="/universes/spider-verse" className="hover:text-white">Spider-Verse</Link></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="mb-3 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Transparenz &amp; Speicher
            </h2>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link href="/sources" className="hover:text-white">Quellen &amp; Methodik</Link></li>
              <li><Link href="/my-list#export-import" className="hover:text-white">JSON Export &amp; Import</Link></li>
              <li className="pt-1 text-[11px] leading-relaxed text-zinc-500">
                Watchlist, Episodenstand und Favoriten liegen lokal in diesem Browser. Keine Cloud-Synchronisierung im MVP.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
