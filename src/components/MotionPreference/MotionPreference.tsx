'use client';
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { Button, type ButtonProps } from '../Button';
import { cx } from '../_shared/cx';
import { isMotionPaused, MOTION_PAUSED, MOTION_UNSAVED_ATTRIBUTE, setMotionPaused, subscribeMotionPaused } from './motionPause';
import './MotionPreference.css';

const DEFAULT_KEY = 'nf-motion';
const StorageKeyContext = createContext<string>(DEFAULT_KEY);

export interface MotionPreferenceProps {
  /** Where the choice is saved. Default: nf-motion (same key as motionScript). */
  storageKey?: string;
  children?: ReactNode;
}

/**
 * Page-wide pause of motion (WCAG 2.2.2). The state is <html data-motion="paused">; the choice is saved under `storageKey`.
 * Applies the saved choice on mount (without motionScript) and when back / forward restores the page (bfcache), and
 * follows other tabs.
 */
export function MotionPreference({ storageKey = DEFAULT_KEY, children }: MotionPreferenceProps) {
  useEffect(() => {
    const read = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(storageKey);
      } catch {
        return;
      }
      setMotionPaused(saved === MOTION_PAUSED, null);
    };
    read();
    const onStorage = (e: StorageEvent) => e.key === storageKey && read();
    // restored from bfcache: not mounted again; a storage event for a choice made meanwhile is not relied on
    const onPageShow = (e: PageTransitionEvent) =>
      e.persisted && !document.documentElement.hasAttribute(MOTION_UNSAVED_ATTRIBUTE) && read();
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [storageKey]);
  return <StorageKeyContext.Provider value={storageKey}>{children}</StorageKeyContext.Provider>;
}

/** Whether motion is paused on this page. false on the server and during hydration. */
export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribeMotionPaused, isMotionPaused, () => false);
}

/** The pause and its setter (saved under the MotionPreference key, else nf-motion). */
export function useMotionPreference(storageKey?: string) {
  const contextKey = useContext(StorageKeyContext);
  const key = storageKey ?? contextKey;
  const paused = useMotionPaused();
  return {
    paused,
    setPaused: (next: boolean) => setMotionPaused(next, key),
    toggle: () => setMotionPaused(!isMotionPaused(), key),
  };
}

export interface MotionPauseToggleProps extends Omit<ButtonProps, 'onClick' | 'children'> {
  /** Where the choice is saved. Default: the MotionPreference key, else nf-motion. */
  storageKey?: string;
  /** Label while motion runs. Default: 動きを止める. */
  pauseLabel?: ReactNode;
  /** Label while motion is paused. Default: 動かす. */
  playLabel?: ReactNode;
  /** After the switch. */
  onPausedChange?: (paused: boolean) => void;
}

/**
 * Pauses / resumes motion on the page (<html data-motion="paused">), saved.
 * Labels are switched by CSS ([data-motion="paused"]): the same HTML on the server and the client.
 */
export function MotionPauseToggle({
  storageKey,
  pauseLabel = '動きを止める',
  playLabel = '動かす',
  onPausedChange,
  variant = 'secondary',
  className,
  ...props
}: MotionPauseToggleProps) {
  const contextKey = useContext(StorageKeyContext);
  const key = storageKey ?? contextKey;
  const toggle = () => {
    const next = !isMotionPaused();
    setMotionPaused(next, key);
    onPausedChange?.(next);
  };
  return (
    <Button {...props} variant={variant} className={cx('nf-motion-toggle', className)} onClick={toggle}>
      <span className="nf-motion-toggle__pause">{pauseLabel}</span>
      <span className="nf-motion-toggle__play">{playLabel}</span>
    </Button>
  );
}
