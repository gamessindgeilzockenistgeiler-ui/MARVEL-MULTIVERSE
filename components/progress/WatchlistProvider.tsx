'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createEmptyWatchlistPayload,
  localWatchlistStorage,
} from '@/lib/progress-storage';
import type {
  ConflictResolutionChoice,
  ImportPreview,
  UserWatchlistPayload,
  WatchStatus,
} from '@/lib/types';

interface WatchlistContextValue {
  data: UserWatchlistPayload;
  hydrated: boolean;
  storageModeLabel: string;
  storageError: string | null;
  setWatchStatus: (titleId: string, status: WatchStatus, note?: string) => void;
  setWatchNote: (titleId: string, note: string) => void;
  toggleFavorite: (titleId: string) => void;
  toggleEpisode: (titleId: string, episodeNumber: number, totalEpisodes?: number) => void;
  setAllEpisodesWatched: (titleId: string, totalEpisodes: number, watched: boolean) => void;
  exportWatchlistJson: () => string;
  previewImportJson: (
    rawJson: string,
    resolveTitleName: (id: string) => string
  ) => ImportPreview;
  commitImport: (
    preview: ImportPreview,
    resolutions: Record<string, ConflictResolutionChoice>
  ) => void;
  clearLocalWatchlist: () => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<UserWatchlistPayload>(() =>
    createEmptyWatchlistPayload()
  );
  const [hydrated, setHydrated] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [storageReadable, setStorageReadable] = useState(true);

  useEffect(() => {
    let active = true;
    localWatchlistStorage
      .load()
      .then((loaded) => {
        if (!active) return;
        setData(loaded);
        setHydrated(true);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setStorageReadable(false);
        setStorageError(
          error instanceof Error
            ? `${error.message} Vorhandene Daten wurden nicht überschrieben.`
            : 'Lokale Daten konnten nicht gelesen werden. Vorhandene Daten wurden nicht überschrieben.'
        );
        setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !storageReadable) return;
    let active = true;
    localWatchlistStorage
      .save(data)
      .then(() => {
        if (active) setStorageError(null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setStorageError(
          error instanceof Error
            ? error.message
            : 'Änderung konnte im lokalen Browserspeicher nicht gesichert werden.'
        );
      });
    return () => {
      active = false;
    };
  }, [data, hydrated, storageReadable]);

  const persist = useCallback((updater: (prev: UserWatchlistPayload) => UserWatchlistPayload) => {
    setData(updater);
  }, []);

  const setWatchStatus = useCallback(
    (titleId: string, status: WatchStatus, note?: string) => {
      persist((prev) => {
        const existing = prev.watchStates[titleId];
        const nextStates = { ...prev.watchStates };
        if (status === 'none' && !(note ?? existing?.note)) {
          delete nextStates[titleId];
        } else {
          nextStates[titleId] = {
            titleId,
            status,
            updatedAt: new Date().toISOString(),
            note: note !== undefined ? note : existing?.note,
          };
        }
        return {
          ...prev,
          watchStates: nextStates,
        };
      });
    },
    [persist]
  );

  const setWatchNote = useCallback(
    (titleId: string, note: string) => {
      persist((prev) => {
        const existing = prev.watchStates[titleId];
        return {
          ...prev,
          watchStates: {
            ...prev.watchStates,
            [titleId]: {
              titleId,
              status: existing?.status ?? 'plan_to_watch',
              updatedAt: new Date().toISOString(),
              note,
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleFavorite = useCallback(
    (titleId: string) => {
      persist((prev) => {
        const set = new Set(prev.favorites.titleIds);
        if (set.has(titleId)) {
          set.delete(titleId);
        } else {
          set.add(titleId);
        }
        return {
          ...prev,
          favorites: {
            titleIds: Array.from(set),
            updatedAt: new Date().toISOString(),
          },
        };
      });
    },
    [persist]
  );

  const toggleEpisode = useCallback(
    (titleId: string, episodeNumber: number, totalEpisodes?: number) => {
      if (
        !Number.isInteger(episodeNumber) ||
        episodeNumber < 1 ||
        (totalEpisodes !== undefined &&
          (!Number.isInteger(totalEpisodes) || totalEpisodes < 1 || episodeNumber > totalEpisodes))
      ) {
        return;
      }
      persist((prev) => {
        const existing = prev.seriesProgress[titleId]?.watchedEpisodes ?? [];
        const set = new Set(existing);
        if (set.has(episodeNumber)) {
          set.delete(episodeNumber);
        } else {
          set.add(episodeNumber);
        }
        const sorted = Array.from(set).sort((a, b) => a - b);

        // Keep watch state in sync gently without forcing if user set rewatch
        const nextWatchStates = { ...prev.watchStates };
        const currentStatus = nextWatchStates[titleId]?.status ?? 'none';
        if (sorted.length > 0 && totalEpisodes && sorted.length >= totalEpisodes) {
          if (currentStatus !== 'rewatch') {
            nextWatchStates[titleId] = {
              titleId,
              status: 'completed',
              updatedAt: new Date().toISOString(),
              note: nextWatchStates[titleId]?.note,
            };
          }
        } else if (
          sorted.length > 0 &&
          (currentStatus === 'none' || currentStatus === 'plan_to_watch' || currentStatus === 'completed')
        ) {
          nextWatchStates[titleId] = {
            titleId,
            status: 'in_progress',
            updatedAt: new Date().toISOString(),
            note: nextWatchStates[titleId]?.note,
          };
        } else if (
          sorted.length === 0 &&
          (currentStatus === 'completed' || currentStatus === 'in_progress')
        ) {
          nextWatchStates[titleId] = {
            titleId,
            status: 'plan_to_watch',
            updatedAt: new Date().toISOString(),
            note: nextWatchStates[titleId]?.note,
          };
        }

        return {
          ...prev,
          watchStates: nextWatchStates,
          seriesProgress: {
            ...prev.seriesProgress,
            [titleId]: {
              titleId,
              watchedEpisodes: sorted,
              totalEpisodes,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const setAllEpisodesWatched = useCallback(
    (titleId: string, totalEpisodes: number, watched: boolean) => {
      if (!Number.isInteger(totalEpisodes) || totalEpisodes < 1 || totalEpisodes > 5000) return;
      persist((prev) => {
        const nextEpisodes = watched
          ? Array.from({ length: totalEpisodes }, (_, idx) => idx + 1)
          : [];
        const nextWatchStates = { ...prev.watchStates };
        nextWatchStates[titleId] = {
          titleId,
          status: watched ? 'completed' : 'plan_to_watch',
          updatedAt: new Date().toISOString(),
          note: nextWatchStates[titleId]?.note,
        };
        return {
          ...prev,
          watchStates: nextWatchStates,
          seriesProgress: {
            ...prev.seriesProgress,
            [titleId]: {
              titleId,
              watchedEpisodes: nextEpisodes,
              totalEpisodes,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const exportWatchlistJson = useCallback(() => {
    return localWatchlistStorage.exportJson(data);
  }, [data]);

  const previewImportJson = useCallback(
    (rawJson: string, resolveTitleName: (id: string) => string) => {
      return localWatchlistStorage.parseAndPreviewImport(rawJson, data, resolveTitleName);
    },
    [data]
  );

  const commitImport = useCallback(
    (preview: ImportPreview, resolutions: Record<string, ConflictResolutionChoice>) => {
      persist((prev) => {
        const latestPreview = localWatchlistStorage.parseAndPreviewImport(
          JSON.stringify(preview.payload),
          prev,
          (titleId) => titleId
        );
        return localWatchlistStorage.applyImport(prev, latestPreview, resolutions);
      });
    },
    [persist]
  );

  const clearLocalWatchlist = useCallback(() => {
    setStorageError(null);
    setStorageReadable(true);
    persist(() => createEmptyWatchlistPayload());
  }, [persist]);

  const value = useMemo<WatchlistContextValue>(
    () => ({
      data,
      hydrated,
      storageModeLabel: storageError
        ? 'Lokale Speicherung derzeit nicht verfügbar'
        : 'Lokal auf diesem Gerät gespeichert (keine Cloud-Synchronisierung)',
      storageError,
      setWatchStatus,
      setWatchNote,
      toggleFavorite,
      toggleEpisode,
      setAllEpisodesWatched,
      exportWatchlistJson,
      previewImportJson,
      commitImport,
      clearLocalWatchlist,
    }),
    [
      data,
      hydrated,
      storageError,
      setWatchStatus,
      setWatchNote,
      toggleFavorite,
      toggleEpisode,
      setAllEpisodesWatched,
      exportWatchlistJson,
      previewImportJson,
      commitImport,
      clearLocalWatchlist,
    ]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error('useWatchlist must be used within WatchlistProvider');
  }
  return ctx;
}
