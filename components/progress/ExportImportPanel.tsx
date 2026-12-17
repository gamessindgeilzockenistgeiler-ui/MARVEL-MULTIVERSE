'use client';

import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  Trash2,
  Upload,
} from 'lucide-react';
import { TITLES_BY_ID } from '@/data/titles';
import { useWatchlist } from './WatchlistProvider';
import type { ConflictResolutionChoice, ImportPreview } from '@/lib/types';

export function ExportImportPanel() {
  const {
    exportWatchlistJson,
    previewImportJson,
    commitImport,
    clearLocalWatchlist,
  } = useWatchlist();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const copyFallbackRef = useRef<HTMLTextAreaElement>(null);
  const [pasteJson, setPasteJson] = useState('');
  const [copyFallbackJson, setCopyFallbackJson] = useState<string | null>(null);
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [resolutions, setResolutions] = useState<Record<string, ConflictResolutionChoice>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownload = () => {
    const json = exportWatchlistJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `marvel-multiverse-watchlist-${dateStamp}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedbackMsg('Watchlist als versionierte JSON-Datei heruntergeladen.');
    setErrorMsg(null);
  };

  const handleCopy = async () => {
    const json = exportWatchlistJson();
    try {
      await navigator.clipboard.writeText(json);
      setCopyFallbackJson(null);
      setFeedbackMsg('JSON in die Zwischenablage kopiert.');
      setErrorMsg(null);
    } catch {
      setCopyFallbackJson(json);
      setErrorMsg('Der Browser blockiert den Zwischenablagezugriff. Kopiere den eingeblendeten Text manuell.');
      window.requestAnimationFrame(() => {
        copyFallbackRef.current?.focus();
        copyFallbackRef.current?.select();
      });
    }
  };

  const runPreview = (raw: string) => {
    try {
      const result = previewImportJson(
        raw,
        (id) => TITLES_BY_ID[id]?.titleDe ?? id
      );
      const initialChoices: Record<string, ConflictResolutionChoice> = {};
      for (const c of result.conflicts) {
        initialChoices[c.id] = c.recommendedChoice;
      }
      setResolutions(initialChoices);
      setPreview(result);
      setErrorMsg(null);
      setFeedbackMsg(null);
    } catch (err) {
      setPreview(null);
      setErrorMsg(err instanceof Error ? err.message : 'Import konnte nicht gelesen werden.');
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Die JSON-Datei ist größer als 5 MB und wurde nicht geöffnet.');
      e.target.value = '';
      return;
    }
    try {
      const text = await file.text();
      setPasteJson(text);
      runPreview(text);
    } catch {
      setErrorMsg('Die ausgewählte Datei konnte nicht gelesen werden.');
      setPreview(null);
    } finally {
      e.target.value = '';
    }
  };

  const handleApplyImport = () => {
    if (!preview) return;
    commitImport(preview, resolutions);
    setPreview(null);
    setPasteJson('');
    setFeedbackMsg('Import erfolgreich übernommen. Konflikte wurden gemäß deiner Auswahl gelöst.');
  };

  return (
    <section
      id="export-import"
      aria-labelledby="export-import-heading"
      className="panel-obsidian space-y-5 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <FileJson className="h-5 w-5 text-red-400" aria-hidden="true" />
            <h2 id="export-import-heading" className="text-lg font-bold text-[#f5f2eb]">
              Sicherung, Export &amp; Import (JSON v1)
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Da es im MVP keinen Cloud-Account gibt, sicherst und überträgst du Watchstatus,
            Episodenfortschritt, Notizen und Favoriten über dieses versionierte JSON-Format.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>JSON exportieren</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-white/30"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Kopieren</span>
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-950/35 px-4 py-3 text-xs text-emerald-100">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-400/45 bg-rose-950/40 px-4 py-3 text-xs text-rose-100">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {copyFallbackJson !== null && (
        <div className="space-y-2 rounded-xl border border-amber-400/35 bg-amber-950/25 p-3">
          <label htmlFor="watchlist-copy-fallback" className="block text-xs text-amber-100">
            JSON zum manuellen Kopieren (Text markieren und kopieren)
          </label>
          <textarea
            ref={copyFallbackRef}
            id="watchlist-copy-fallback"
            readOnly
            rows={5}
            value={copyFallbackJson}
            className="w-full rounded-lg border border-white/15 bg-black/50 p-3 font-mono text-xs text-zinc-200"
          />
        </div>
      )}

      {/* Import Form */}
      <div className="space-y-3 border-t border-white/10 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#f5f2eb]">Watchlist importieren</h3>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            id="watchlist-import-file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-red-400/50"
          >
            <Upload className="h-4 w-4 text-red-400" aria-hidden="true" />
            <span>JSON-Datei wählen</span>
          </button>
        </div>

        <label htmlFor="paste-import-json" className="block text-xs text-zinc-400">
          Oder JSON direkt einfügen und zuerst prüfen (Vorschau überschreibt noch nichts):
        </label>
        <textarea
          id="paste-import-json"
          rows={3}
          value={pasteJson}
          onChange={(e) => setPasteJson(e.target.value)}
          placeholder='{"schemaVersion": 1, "watchStates": {...}, ...}'
          className="w-full rounded-xl border border-white/15 bg-black/50 p-3 font-mono text-xs text-zinc-200 placeholder:text-zinc-600"
        />
        <button
          type="button"
          disabled={!pasteJson.trim()}
          onClick={() => runPreview(pasteJson)}
          className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          Import prüfen &amp; Vorschau öffnen
        </button>
      </div>

      {/* Conflict Resolution & Preview Panel */}
      {preview && (
        <div className="panel-metal space-y-4 rounded-2xl p-4 sm:p-5">
          <h3 className="text-sm font-bold text-[#f5f2eb]">
            Import-Vorschau (noch nicht gespeichert)
          </h3>

          <div className="grid gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <span className="text-zinc-400">Neue Titel-Status:</span>{' '}
              <strong className="font-mono text-emerald-200">{preview.newWatchCount}</strong>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <span className="text-zinc-400">Neue Serienstände:</span>{' '}
              <strong className="font-mono text-emerald-200">{preview.newSeriesCount}</strong>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <span className="text-zinc-400">Neue Favoriten:</span>{' '}
              <strong className="font-mono text-emerald-200">{preview.addedFavoritesCount}</strong>
            </div>
          </div>

          {preview.warnings.length > 0 && (
            <ul className="space-y-1 rounded-xl border border-amber-400/35 bg-amber-950/30 p-3 text-xs text-amber-100">
              {preview.warnings.map((w, idx) => (
                <li key={idx}>• {w}</li>
              ))}
            </ul>
          )}

          {preview.conflicts.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-amber-200">
                {preview.conflicts.length} Abweichung{preview.conflicts.length > 1 ? 'en' : ''} zwischen
                diesem Gerät und dem Import gefunden – bitte Entscheidung wählen:
              </p>
              <div className="space-y-2.5">
                {preview.conflicts.map((conflict) => {
                  const selected = resolutions[conflict.id] ?? conflict.recommendedChoice;
                  return (
                    <div
                      key={conflict.id}
                      className="rounded-xl border border-white/12 bg-black/50 p-3.5 text-xs space-y-2"
                    >
                      <div className="font-semibold text-[#f5f2eb]">{conflict.titleName}</div>
                      <div className="grid gap-2 sm:grid-cols-2 text-zinc-300">
                        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                          <span className="text-zinc-400">Dieses Gerät:</span> {conflict.localSummary}
                        </div>
                        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                          <span className="text-zinc-400">Import-Datei:</span> {conflict.importedSummary}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setResolutions((r) => ({ ...r, [conflict.id]: 'keep_local' }))
                          }
                          aria-pressed={selected === 'keep_local'}
                          className={`min-h-[38px] rounded-lg border px-3 text-xs font-medium ${
                            selected === 'keep_local'
                              ? 'border-red-400 bg-red-700/40 text-white'
                              : 'border-white/15 bg-white/5 text-zinc-300'
                          }`}
                        >
                          Lokal behalten
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResolutions((r) => ({ ...r, [conflict.id]: 'use_imported' }))
                          }
                          aria-pressed={selected === 'use_imported'}
                          className={`min-h-[38px] rounded-lg border px-3 text-xs font-medium ${
                            selected === 'use_imported'
                              ? 'border-red-400 bg-red-700/40 text-white'
                              : 'border-white/15 bg-white/5 text-zinc-300'
                          }`}
                        >
                          Import übernehmen
                        </button>
                        {conflict.kind === 'series_progress' && (
                          <button
                            type="button"
                            onClick={() =>
                              setResolutions((r) => ({ ...r, [conflict.id]: 'merge_episodes' }))
                            }
                            aria-pressed={selected === 'merge_episodes'}
                            className={`min-h-[38px] rounded-lg border px-3 text-xs font-medium ${
                              selected === 'merge_episodes'
                                ? 'border-emerald-400 bg-emerald-700/40 text-white'
                                : 'border-white/15 bg-white/5 text-zinc-300'
                            }`}
                          >
                            Folgen zusammenführen
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-xs text-emerald-200">
              Keine Konflikte erkannt – alle neuen Einträge können sicher ergänzt werden.
            </p>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={handleApplyImport}
              className="min-h-[44px] rounded-xl bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-600"
            >
              Import jetzt anwenden
            </button>
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-4 text-xs text-zinc-300"
            >
              Vorschau verwerfen
            </button>
          </div>
        </div>
      )}

      {/* Guarded Local Reset */}
      <div className="border-t border-white/10 pt-4">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs text-zinc-400 hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lokalen Speicher auf diesem Gerät zurücksetzen…</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs">
            <span className="text-rose-100">
              Alle lokal gespeicherten Watch-Markierungen, Folgen und Favoriten wirklich löschen?
            </span>
            <button
              type="button"
              onClick={() => {
                clearLocalWatchlist();
                setConfirmReset(false);
                setFeedbackMsg('Lokaler Speicher wurde geleert.');
              }}
              className="min-h-[38px] rounded-lg bg-rose-700 px-3 font-semibold text-white hover:bg-rose-600"
            >
              Ja, lokal löschen
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[38px] rounded-lg border border-white/15 px-3 text-zinc-200"
            >
              Abbrechen
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
