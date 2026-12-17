'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import dynamic from 'next/dynamic';
import { Play, Volume2, X } from 'lucide-react';

const MultiverseScene = dynamic(
  () => import('./MultiverseScene').then((module) => module.MultiverseScene),
  { ssr: false, loading: () => null }
);

function getDeviceConstrainedSnapshot() {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  return Boolean(
    nav.connection?.saveData ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2)
  );
}

function subscribeDeviceProfile(onChange: () => void) {
  if (typeof navigator === 'undefined') return () => {};
  const connection = (navigator as Navigator & {
    connection?: EventTarget;
  }).connection;
  connection?.addEventListener('change', onChange);
  return () => connection?.removeEventListener('change', onChange);
}

interface IntroContextValue {
  isIntroOpen: boolean;
  replayIntro: () => void;
  dismissIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  isIntroOpen: false,
  replayIntro: () => {},
  dismissIntro: () => {},
});

export function useIntro() {
  return useContext(IntroContext);
}

const EMBER_NODES = [
  { left: '12%', top: '68%', delay: 0.2, dur: 3.4 },
  { left: '21%', top: '42%', delay: 0.5, dur: 3.8 },
  { left: '29%', top: '76%', delay: 0.8, dur: 3.2 },
  { left: '38%', top: '28%', delay: 0.3, dur: 4.1 },
  { left: '47%', top: '62%', delay: 0.7, dur: 3.5 },
  { left: '54%', top: '34%', delay: 0.4, dur: 3.9 },
  { left: '63%', top: '71%', delay: 0.9, dur: 3.3 },
  { left: '72%', top: '39%', delay: 0.6, dur: 3.7 },
  { left: '81%', top: '58%', delay: 0.2, dur: 3.6 },
  { left: '88%', top: '31%', delay: 1.0, dur: 3.4 },
];

export function IntroProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [isManualReplay, setIsManualReplay] = useState(false);
  const [dismissedThisMount, setDismissedThisMount] = useState(false);
  const isConstrainedDevice = useSyncExternalStore(
    subscribeDeviceProfile,
    getDeviceConstrainedSnapshot,
    () => false
  );
  // The provider stays mounted during App Router navigation. A full reload or
  // a new Electron process mounts it again, so the opening sequence plays once
  // per load without following the user through every internal route.
  const isIntroOpen = isManualReplay || !dismissedThisMount;
  const staticVariant = Boolean(prefersReducedMotion || isConstrainedDevice);
  const dialogRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [soundFeedback, setSoundFeedback] = useState('');

  const stopIntroSound = useCallback(() => {
    const context = audioContextRef.current;
    audioContextRef.current = null;
    if (context && context.state !== 'closed') {
      void context.close().catch(() => {});
    }
  }, []);

  const playIntroSound = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') {
      setSoundFeedback('Dieser Browser unterstützt den eigenen Introton nicht.');
      return;
    }

    stopIntroSound();
    const context = new window.AudioContext();
    audioContextRef.current = context;
    setSoundFeedback('Eigener Synthesizer-Ton wird abgespielt.');

    // AudioContext is created only from this button's user gesture. The cue is
    // synthesized locally and contains no recorded film or soundtrack audio.
    void context.resume().then(() => {
      if (context.state !== 'running') return;
      const now = context.currentTime;
      const master = context.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.11, now + 0.16);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 2.65);
      master.connect(context.destination);

      const makeTone = (
        frequency: number,
        type: OscillatorType,
        start: number,
        end: number,
        level: number
      ) => {
        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, now + start);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(35, frequency * 0.72), now + end);
        envelope.gain.setValueAtTime(0.0001, now + start);
        envelope.gain.exponentialRampToValueAtTime(level, now + start + 0.035);
        envelope.gain.exponentialRampToValueAtTime(0.0001, now + end);
        oscillator.connect(envelope);
        envelope.connect(master);
        oscillator.start(now + start);
        oscillator.stop(now + end + 0.03);
      };

      makeTone(58, 'triangle', 0, 2.55, 0.42);
      makeTone(220, 'sawtooth', 0.12, 1.65, 0.16);
      makeTone(740, 'sine', 0.35, 2.3, 0.08);
      window.setTimeout(() => {
        if (audioContextRef.current === context) stopIntroSound();
      }, 3000);
    }).catch(() => {
      setSoundFeedback('Der Introton konnte nicht gestartet werden.');
      stopIntroSound();
    });
  }, [stopIntroSound]);

  const dismissIntro = useCallback(() => {
    setIsManualReplay(false);
    setDismissedThisMount(true);
    stopIntroSound();
  }, [stopIntroSound]);

  const replayIntro = useCallback(() => {
    if (typeof document !== 'undefined') {
      const activeElement = document.activeElement;
      previousFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    }
    setDismissedThisMount(false);
    setIsManualReplay(true);
    setSoundFeedback('');
  }, []);

  // Auto-dismiss timer (~5.6s full sequence, or 1.8s static reveal on manual replay when reduced motion)
  useEffect(() => {
    if (!isIntroOpen) {
      stopIntroSound();
      const previousFocus = previousFocusRef.current;
      if (previousFocus?.isConnected) previousFocus.focus();
      previousFocusRef.current = null;
      return;
    }

    skipBtnRef.current?.focus();
    const durationMs = staticVariant ? 2200 : 6200;
    const timer = window.setTimeout(() => {
      dismissIntro();
    }, durationMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismissIntro();
        return;
      }

      if (e.key === 'Tab') {
        const dialog = dialogRef.current;
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isIntroOpen, staticVariant, dismissIntro, stopIntroSound]);

  const value = useMemo(
    () => ({ isIntroOpen, replayIntro, dismissIntro }),
    [isIntroOpen, replayIntro, dismissIntro]
  );

  return (
    <IntroContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {isIntroOpen && (
          <motion.div
            key="cinematic-intro"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Cineastisches Intro von MARVEL MULTIVERSE"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: staticVariant ? 0.15 : 0.65 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-center"
          >
            {!staticVariant && (
              <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
                <motion.div
                  initial={{ x: '-140%', rotate: -18, opacity: 0 }}
                  animate={{ x: '180%', rotate: -18, opacity: [0, 0.8, 0] }}
                  transition={{ duration: 1.7, delay: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute top-[-20%] left-[12%] h-[150%] w-[18vw] min-w-20 skew-x-[-18deg] border-x border-red-300/30 bg-gradient-to-r from-transparent via-red-500/20 to-transparent shadow-[0_0_70px_rgba(220,38,38,0.2)]"
                />
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: [0, 1, 0], opacity: [0, 0.85, 0] }}
                  transition={{ duration: 1.1, delay: 1.25, ease: 'easeInOut' }}
                  className="absolute top-[48%] left-[-10%] h-px w-[120%] origin-center bg-gradient-to-r from-transparent via-white/90 to-transparent shadow-[0_0_22px_5px_rgba(210,25,48,0.7)]"
                />
              </div>
            )}

            {/* Subtle obsidian radial aura + vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(185, 28, 28, 0.24) 0%, rgba(15, 16, 22, 0.9) 52%, #050507 100%)',
              }}
            />

            {/* Top bar with immediate skip button */}
            <div className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between sm:top-6 sm:right-8 sm:left-8">
              <span className="hidden font-mono text-[11px] tracking-[0.25em] text-zinc-400 uppercase sm:inline">
                Unabhängiges Fan-Archiv
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={playIntroSound}
                  aria-label="Eigenen Introton abspielen"
                  title={soundFeedback || 'Eigenen Introton abspielen'}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-black/75 px-3 text-xs font-medium text-zinc-200 transition hover:border-red-400/70 hover:text-white sm:px-4"
                >
                  <Volume2 className="h-4 w-4 text-red-300" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Ton abspielen</span>
                </button>
                <button
                  ref={skipBtnRef}
                  type="button"
                  onClick={dismissIntro}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-xs font-semibold tracking-wide text-[#f5f2eb] transition hover:border-red-400 hover:bg-red-950/60"
                >
                  <span>Überspringen</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {staticVariant ? (
              <div className="relative z-10 flex max-w-xl flex-col items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-red-500/45 bg-gradient-to-br from-red-950/80 to-zinc-900 shadow-[0_0_40px_rgba(220,38,38,0.28)]">
                  <span className="font-display text-xl font-bold tracking-widest text-[#f5f2eb]">
                    MM
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-[0.18em] text-[#f5f2eb] uppercase sm:text-5xl">
                  MARVEL MULTIVERSE
                </h2>
                <p className="text-sm text-zinc-300">
                  Redaktionelle Watchlist über getrennte Universen, Kanonlagen und Zeitlinien.
                </p>
              </div>
            ) : (
              <div className="relative z-10 flex w-full max-w-3xl flex-col items-center justify-center">
                {/* Controlled ember particles (max 10) */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {EMBER_NODES.map((node, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20, scale: 0.4 }}
                      animate={{
                        opacity: [0, 0.85, 0],
                        y: -36,
                        scale: [0.6, 1.1, 0.3],
                      }}
                      transition={{
                        delay: node.delay,
                        duration: node.dur,
                        ease: 'easeOut',
                      }}
                      style={{ left: node.left, top: node.top }}
                      className="absolute h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_10px_#ef4444]"
                    />
                  ))}
                </div>

                {/* Crimson horizon light line */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: [0, 1, 0.85], opacity: [0, 1, 0.55] }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="crimson-edge-line mb-10 h-[2px] w-full max-w-lg"
                />

                {/* Rotating brushed metallic planes / rings */}
                <div className="relative mb-8 flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
                  <div className="absolute inset-0">
                    {staticVariant ? <div className="scene-static-fallback" /> : <MultiverseScene />}
                  </div>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, delay: 1.1 }}
                    className="relative font-display text-2xl font-bold tracking-[0.22em] text-[#f5f2eb] sm:text-3xl"
                  >
                    MM
                  </motion.span>
                </div>

                {/* Assembling MARVEL MULTIVERSE wordmark */}
                <motion.div
                  initial={{ opacity: 0, letterSpacing: '0.45em', y: 12 }}
                  animate={{ opacity: 1, letterSpacing: '0.18em', y: 0 }}
                  transition={{ duration: 1.6, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-2xl font-bold text-[#f5f2eb] uppercase sm:text-5xl"
                >
                  MARVEL MULTIVERSE
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 2.8 }}
                  className="mt-4 max-w-md text-xs tracking-wide text-zinc-300 sm:text-sm"
                >
                  Getrennte Kontinuitäten · Belegte Daten · Deine Watchlist
                </motion.p>

                {/* Progress bar showing the full sequence timing */}
                <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-gradient-to-r from-red-700 via-red-400 to-zinc-200"
                  />
                </div>
                {soundFeedback ? (
                  <p className="sr-only" aria-live="polite">{soundFeedback}</p>
                ) : null}
              </div>
            )}
            {staticVariant && soundFeedback ? (
              <p className="sr-only" aria-live="polite">{soundFeedback}</p>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}

export function ReplayIntroButton({ className = '' }: { className?: string }) {
  const { replayIntro } = useIntro();
  return (
    <button
      type="button"
      onClick={replayIntro}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-red-400/50 hover:bg-red-950/35 hover:text-white ${className}`}
    >
      <Play className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
      <span>Intro abspielen</span>
    </button>
  );
}
