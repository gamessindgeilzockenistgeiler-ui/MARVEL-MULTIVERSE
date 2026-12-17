import type {
  ConflictResolutionChoice,
  ImportConflict,
  ImportPreview,
  SeriesProgress,
  StorageAdapter,
  UserWatchlistPayload,
  WatchState,
  WatchStatus,
} from './types';

export const WATCHLIST_STORAGE_KEY = 'marvel-multiverse:watchlist:v1';

export function createEmptyWatchlistPayload(): UserWatchlistPayload {
  return {
    schemaVersion: 1,
    deviceScope: 'local-browser-only',
    watchStates: {},
    seriesProgress: {},
    favorites: {
      titleIds: [],
      updatedAt: new Date(0).toISOString(),
    },
  };
}

function summarizeWatchStatus(status?: WatchStatus, note?: string): string {
  const map: Record<WatchStatus, string> = {
    none: 'Nicht auf Liste',
    plan_to_watch: 'Später ansehen',
    in_progress: 'Begonnen',
    completed: 'Gesehen',
    rewatch: 'Erneut ansehen',
  };
  const label = map[status ?? 'none'];
  return note ? `${label} („${note.slice(0, 40)}“)` : label;
}

function isValidWatchStatus(val: unknown): val is WatchStatus {
  return (
    val === 'none' ||
    val === 'plan_to_watch' ||
    val === 'in_progress' ||
    val === 'completed' ||
    val === 'rewatch'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidTimestamp(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function normalizeWatchStates(
  value: unknown,
  warnings: string[] = []
): Record<string, WatchState> {
  if (value === undefined || value === null) return {};
  if (!isRecord(value)) {
    warnings.push('Watchlist-Einträge fehlen oder haben ein ungültiges Format.');
    return {};
  }

  const result: Record<string, WatchState> = {};
  for (const [titleId, rawState] of Object.entries(value)) {
    if (!titleId || !isRecord(rawState) || !isValidWatchStatus(rawState.status)) {
      warnings.push(`Ungültiger Watch-Status für ${titleId || 'unbekannten Titel'} übersprungen.`);
      continue;
    }
    if (rawState.note !== undefined && typeof rawState.note !== 'string') {
      warnings.push(`Ungültige Notiz für ${titleId} entfernt.`);
    }
    if (rawState.updatedAt !== undefined && !isValidTimestamp(rawState.updatedAt)) {
      warnings.push(`Ungültiger Zeitstempel für ${titleId} ersetzt.`);
    }
    result[titleId] = {
      titleId,
      status: rawState.status,
      updatedAt: isValidTimestamp(rawState.updatedAt)
        ? rawState.updatedAt
        : new Date().toISOString(),
      ...(typeof rawState.note === 'string' ? { note: rawState.note } : {}),
    };
  }
  return result;
}

function normalizeSeriesProgress(
  value: unknown,
  warnings: string[] = []
): Record<string, SeriesProgress> {
  if (value === undefined || value === null) return {};
  if (!isRecord(value)) {
    warnings.push('Episodenstände fehlen oder haben ein ungültiges Format.');
    return {};
  }

  const result: Record<string, SeriesProgress> = {};
  for (const [titleId, rawProgress] of Object.entries(value)) {
    if (!titleId || !isRecord(rawProgress) || !Array.isArray(rawProgress.watchedEpisodes)) {
      warnings.push(`Ungültiger Episodenstand für ${titleId || 'unbekannten Titel'} übersprungen.`);
      continue;
    }

    const rawTotal = rawProgress.totalEpisodes;
    const totalEpisodes =
      Number.isInteger(rawTotal) && Number(rawTotal) > 0 && Number(rawTotal) <= 5000
        ? Number(rawTotal)
        : undefined;
    if (rawTotal !== undefined && totalEpisodes === undefined) {
      warnings.push(`Ungültige Folgenanzahl für ${titleId} ignoriert.`);
    }

    const validEpisodes = rawProgress.watchedEpisodes.filter(
      (episode): episode is number =>
        Number.isInteger(episode) &&
        episode > 0 &&
        episode <= 5000 &&
        (totalEpisodes === undefined || episode <= totalEpisodes)
    );
    if (validEpisodes.length !== rawProgress.watchedEpisodes.length) {
      warnings.push(`Ungültige Episodennummern für ${titleId} übersprungen.`);
    }
    if (rawProgress.updatedAt !== undefined && !isValidTimestamp(rawProgress.updatedAt)) {
      warnings.push(`Ungültiger Zeitstempel für Serienfortschritt ${titleId} ersetzt.`);
    }

    result[titleId] = {
      titleId,
      watchedEpisodes: Array.from(new Set(validEpisodes)).sort((a, b) => a - b),
      totalEpisodes,
      updatedAt: isValidTimestamp(rawProgress.updatedAt)
        ? rawProgress.updatedAt
        : new Date().toISOString(),
    };
  }
  return result;
}

function normalizeFavoriteIds(value: unknown, warnings: string[] = []): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) {
    warnings.push('Favoritenliste hat ein ungültiges Format und wurde übersprungen.');
    return [];
  }
  const valid = value.filter(
    (id): id is string => typeof id === 'string' && id.trim().length > 0
  );
  if (valid.length !== value.length) warnings.push('Ungültige Favoriten-IDs wurden übersprungen.');
  return Array.from(new Set(valid));
}

function normalizeStoredPayload(value: unknown): UserWatchlistPayload | null {
  if (!isRecord(value) || value.schemaVersion !== 1) return null;
  const warnings: string[] = [];
  const favorites = isRecord(value.favorites) ? value.favorites : {};
  return {
    schemaVersion: 1,
    deviceScope: 'local-browser-only',
    watchStates: normalizeWatchStates(value.watchStates, warnings),
    seriesProgress: normalizeSeriesProgress(value.seriesProgress, warnings),
    favorites: {
      titleIds: normalizeFavoriteIds(favorites.titleIds, warnings),
      updatedAt: isValidTimestamp(favorites.updatedAt)
        ? favorites.updatedAt
        : new Date().toISOString(),
    },
  };
}

export class LocalStorageAdapter implements StorageAdapter {
  readonly mode = 'local' as const;
  readonly syncSupported = false;

  async load(): Promise<UserWatchlistPayload> {
    if (typeof window === 'undefined') {
      return createEmptyWatchlistPayload();
    }
    try {
      const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
      if (!raw) return createEmptyWatchlistPayload();
      const parsed: unknown = JSON.parse(raw);
      const normalized = normalizeStoredPayload(parsed);
      if (!normalized) {
        throw new Error('Das lokale Watchlist-Format wird nicht unterstützt.');
      }
      return normalized;
    } catch (error) {
      if (error instanceof Error && error.message.includes('nicht unterstützt')) throw error;
      throw new Error('Der lokale Watchlist-Speicher konnte nicht gelesen werden.');
    }
  }

  async save(payload: UserWatchlistPayload): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      throw new Error('Änderung konnte im lokalen Browserspeicher nicht gesichert werden.');
    }
  }

  exportJson(payload: UserWatchlistPayload): string {
    const exportObj: UserWatchlistPayload = {
      ...payload,
      schemaVersion: 1,
      deviceScope: 'local-browser-only',
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(exportObj, null, 2);
  }

  parseAndPreviewImport(
    rawJson: string,
    current: UserWatchlistPayload,
    resolveTitleName: (titleId: string) => string
  ): ImportPreview {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      throw new Error('Die Datei enthält kein gültiges JSON.');
    }

    if (!isRecord(parsed)) {
      throw new Error('Ungültiges Importformat: Objekt erwartet.');
    }

    const obj = parsed as Record<string, unknown>;
    if (obj.schemaVersion !== 1) {
      throw new Error(
        `Nicht unterstützte Schema-Version (${String(obj.schemaVersion ?? 'fehlend')}). Erwartet wird schemaVersion: 1.`
      );
    }

    const warnings: string[] = [];
    const importedWatchStates = normalizeWatchStates(obj.watchStates, warnings);
    const importedSeries = normalizeSeriesProgress(obj.seriesProgress, warnings);
    const importedFavorites = isRecord(obj.favorites) ? obj.favorites : {};
    const importedFavIds = normalizeFavoriteIds(importedFavorites.titleIds, warnings);

    const conflicts: ImportConflict[] = [];
    let newWatchCount = 0;
    let newSeriesCount = 0;

    for (const [titleId, incoming] of Object.entries(importedWatchStates)) {
      if (!incoming || !isValidWatchStatus(incoming.status)) {
        warnings.push(`Ungültiger Watch-Status für ${titleId} übersprungen.`);
        continue;
      }
      const local = current.watchStates[titleId];
      if (!local || local.status === 'none') {
        if (incoming.status !== 'none') newWatchCount++;
        continue;
      }
      const sameStatus = local.status === incoming.status;
      const sameNote = (local.note ?? '') === (incoming.note ?? '');
      if (sameStatus && sameNote) continue;

      const recommendedChoice: ConflictResolutionChoice =
        (incoming.updatedAt ?? '') >= (local.updatedAt ?? '')
          ? 'use_imported'
          : 'keep_local';

      conflicts.push({
        id: `watch:${titleId}`,
        kind: 'watch_state',
        titleId,
        titleName: resolveTitleName(titleId),
        localSummary: summarizeWatchStatus(local.status, local.note),
        importedSummary: summarizeWatchStatus(incoming.status, incoming.note),
        localUpdatedAt: local.updatedAt,
        importedUpdatedAt: incoming.updatedAt ?? 'unbekannt',
        recommendedChoice,
      });
    }

    for (const [titleId, incoming] of Object.entries(importedSeries)) {
      if (!incoming || !Array.isArray(incoming.watchedEpisodes)) {
        warnings.push(`Ungültiger Episodenstand für ${titleId} übersprungen.`);
        continue;
      }
      const local = current.seriesProgress[titleId];
      if (!local || local.watchedEpisodes.length === 0) {
        if (incoming.watchedEpisodes.length > 0) newSeriesCount++;
        continue;
      }
      const localSet = new Set(local.watchedEpisodes);
      const incSet = new Set(incoming.watchedEpisodes);
      const identical =
        localSet.size === incSet.size && [...localSet].every((ep) => incSet.has(ep));
      if (identical) continue;

      conflicts.push({
        id: `series:${titleId}`,
        kind: 'series_progress',
        titleId,
        titleName: resolveTitleName(titleId),
        localSummary: `${local.watchedEpisodes.length} Folgen markiert`,
        importedSummary: `${incoming.watchedEpisodes.length} Folgen markiert`,
        localUpdatedAt: local.updatedAt,
        importedUpdatedAt: incoming.updatedAt ?? 'unbekannt',
        recommendedChoice: 'merge_episodes',
      });
    }

    const currentFavSet = new Set(current.favorites.titleIds);
    const addedFavoritesCount = importedFavIds.filter((id) => !currentFavSet.has(id)).length;

    return {
      payload: {
        schemaVersion: 1,
        deviceScope: 'local-browser-only',
        watchStates: importedWatchStates,
        seriesProgress: importedSeries,
      favorites: {
          titleIds: importedFavIds,
        updatedAt: isValidTimestamp(importedFavorites.updatedAt)
          ? importedFavorites.updatedAt
          : new Date().toISOString(),
        },
      },
      newWatchCount,
      newSeriesCount,
      addedFavoritesCount,
      conflicts,
      warnings,
    };
  }

  applyImport(
    current: UserWatchlistPayload,
    preview: ImportPreview,
    resolutions: Record<string, ConflictResolutionChoice>
  ): UserWatchlistPayload {
    const nextWatchStates = { ...current.watchStates };
    const nextSeriesProgress = { ...current.seriesProgress };

    for (const [titleId, incoming] of Object.entries(preview.payload.watchStates)) {
      if (!incoming || !isValidWatchStatus(incoming.status)) continue;
      const conflictId = `watch:${titleId}`;
      const conflict = preview.conflicts.find((c) => c.id === conflictId);
      if (!conflict) {
        if (incoming.status !== 'none' || !nextWatchStates[titleId]) {
          nextWatchStates[titleId] = incoming;
        }
        continue;
      }
      const choice = resolutions[conflictId] ?? conflict.recommendedChoice;
      if (choice === 'use_imported') {
        nextWatchStates[titleId] = incoming;
      }
    }

    for (const [titleId, incoming] of Object.entries(preview.payload.seriesProgress)) {
      if (!incoming || !Array.isArray(incoming.watchedEpisodes)) continue;
      const conflictId = `series:${titleId}`;
      const conflict = preview.conflicts.find((c) => c.id === conflictId);
      if (!conflict) {
        if (incoming.watchedEpisodes.length > 0) {
          nextSeriesProgress[titleId] = incoming;
        }
        continue;
      }
      const choice = resolutions[conflictId] ?? conflict.recommendedChoice;
      if (choice === 'use_imported') {
        nextSeriesProgress[titleId] = incoming;
      } else if (choice === 'merge_episodes') {
        const merged = Array.from(
          new Set([
            ...(current.seriesProgress[titleId]?.watchedEpisodes ?? []),
            ...incoming.watchedEpisodes,
          ])
        ).sort((a, b) => a - b);
        nextSeriesProgress[titleId] = {
          titleId,
          watchedEpisodes: merged,
          totalEpisodes: incoming.totalEpisodes ?? current.seriesProgress[titleId]?.totalEpisodes,
          updatedAt: new Date().toISOString(),
        };
      }
    }

    const mergedFavorites = Array.from(
      new Set([...current.favorites.titleIds, ...preview.payload.favorites.titleIds])
    );

    return {
      schemaVersion: 1,
      deviceScope: 'local-browser-only',
      watchStates: nextWatchStates,
      seriesProgress: nextSeriesProgress,
      favorites: {
        titleIds: mergedFavorites,
        updatedAt: new Date().toISOString(),
      },
    };
  }
}

export const localWatchlistStorage = new LocalStorageAdapter();
