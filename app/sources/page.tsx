import Link from 'next/link';
import { BookOpen, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import { RESEARCH_CHECKED_AT, SOURCES } from '@/data/sources';
import { CANON_CONFIDENCE_META, RELEASE_STATUS_META } from '@/lib/taxonomy';
import { CanonBadge, ReleaseStatusBadge } from '@/components/shell/StatusBadges';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Quellen & Methodik der Marvel-Watchlist',
  description:
    'Quellenverzeichnis und redaktionelle Regeln für Marvel-Veröffentlichungsdaten, Projektstatus, Kontinuitäten, Bildrechte und Kanon-Zuordnungen.',
  path: '/sources',
});

export default function SourcesPage() {
  const primarySources = SOURCES.filter((s) => s.sourceType === 'primary');
  const industrySources = SOURCES.filter((s) => s.sourceType === 'industry');
  const databaseSources = SOURCES.filter((s) => s.sourceType === 'database');

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-950/35 px-3 py-1 font-mono text-xs text-red-200">
          <span>Stand der Quellenprüfung: {RESEARCH_CHECKED_AT}</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-[#f5f2eb] sm:text-4xl">
          Quellen, Statusbegriffe &amp; Redaktionsmethodik
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Datumsbasis dieses Katalogs ist das erste reguläre US-Kinoveröffentlichungsdatum (sofern
          vorhanden); TV- und Streaming-Premieren sowie internationale Abweichungen werden getrennt
          ausgewiesen. Keine Kontinuität wird ohne nachvollziehbare Quelle behauptet.
        </p>
      </header>

      {/* Core Editorial Rules */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="panel-obsidian rounded-2xl p-5 space-y-2">
          <ShieldCheck className="h-5 w-5 text-red-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#f5f2eb]">1. Primärquellen zuerst</h2>
          <p className="text-xs leading-relaxed text-zinc-300">
            Offizielle Studio- und Plattformseiten (Disney+, Marvel, Sony, 20th Century Studios)
            belegen offizielle Ankündigungen und Timeline-Listen. Branchenberichte bleiben getrennt
            als <em>reported</em> markiert.
          </p>
        </div>

        <div className="panel-obsidian rounded-2xl p-5 space-y-2">
          <BookOpen className="h-5 w-5 text-red-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#f5f2eb]">2. Kanon ≠ Produktionsmarke</h2>
          <p className="text-xs leading-relaxed text-zinc-300">
            Ein Cameo, Easter Egg oder ein wiederkehrender Schauspieler macht eine ältere
            Filmreihe nicht rückwirkend zur Hauptkontinuität. Widersprüche bleiben als Notiz
            sichtbar.
          </p>
        </div>

        <div className="panel-obsidian rounded-2xl p-5 space-y-2">
          <Scale className="h-5 w-5 text-red-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#f5f2eb]">3. Rechte &amp; Fanprojekt-Hinweis</h2>
          <p className="text-xs leading-relaxed text-zinc-300">
            Unabhängiges Fanprojekt ohne offizielle Partnerschaft. Ohne geprüfte Posterlizenzen
            werden keine fremden Filmbilder per Hotlink geladen, sondern eigene abstrakte
            Geometrie-Motive gerendert.
          </p>
        </div>
      </section>

      {/* Status Definitions */}
      <section aria-labelledby="status-glossary" className="space-y-4">
        <h2 id="status-glossary" className="text-xl font-bold text-[#f5f2eb]">
          Veröffentlichungsstatus im Vergleich
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(RELEASE_STATUS_META).map((meta) => (
            <div key={meta.value} className="panel-obsidian rounded-xl p-4 space-y-2">
              <ReleaseStatusBadge status={meta.value} />
              <p className="text-xs leading-relaxed text-zinc-300">{meta.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Canon Definitions */}
      <section aria-labelledby="canon-glossary" className="space-y-4">
        <h2 id="canon-glossary" className="text-xl font-bold text-[#f5f2eb]">
          Kanon- und Kontinuitätslabels
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(CANON_CONFIDENCE_META).map((meta) => (
            <div key={meta.value} className="panel-obsidian rounded-xl p-4 space-y-2">
              <CanonBadge confidence={meta.value} />
              <p className="text-xs leading-relaxed text-zinc-300">{meta.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Source Directory */}
      <section aria-labelledby="source-directory" className="space-y-6">
        <h2 id="source-directory" className="text-xl font-bold text-[#f5f2eb]">
          Vollständiges Quellenverzeichnis ({SOURCES.length} Quellen)
        </h2>

        {[
          { heading: 'Primärquellen (Studios & Plattformen)', list: primarySources },
          { heading: 'Datenbank-Kreuzprüfung (US-Startdaten)', list: databaseSources },
          { heading: 'Branchenquellen & Entwicklungsberichte', list: industrySources },
        ].map((group) => (
          <div key={group.heading} className="panel-obsidian rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold tracking-wide text-red-300 uppercase">
              {group.heading}
            </h3>
            <ul className="divide-y divide-white/8 text-xs">
              {group.list.map((src) => (
                <li key={src.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-0.5">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#f5f2eb] hover:text-red-300 hover:underline"
                    >
                      <span>{src.publisher}: {src.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="text-zinc-400">{src.covers}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                    Abruf: {src.checkedAt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-xs text-zinc-300">
        <span>
          Hinweis zu zeitkritischen Terminen: <em>Avengers: Doomsday</em> steht am Stichtag
          17.12.2026 unmittelbar vor dem US-Start am 18.12.2026 und bleibt bis zur Eröffnung als{' '}
          <code>announced</code> markiert.
        </span>
        <Link href="/watchlist" className="font-semibold text-red-300 hover:underline">
          Zum Katalog →
        </Link>
      </div>
    </div>
  );
}
