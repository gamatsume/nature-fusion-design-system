'use client';
import { useEffect, type ReactNode } from 'react';
import { Button, type ButtonProps } from '../Button';
import { cx } from '../_shared/cx';
import { storage } from '../_shared/storage';
import { MoonIcon, SunIcon } from '../_shared/icons-extra';
import './ModeToggle.css';

type Mode = 'light' | 'dark';
const isMode = (v: unknown): v is Mode => v === 'light' || v === 'dark';

export interface ModeToggleProps extends Omit<ButtonProps, 'onClick' | 'children'> {
  /** Where the chosen mode is saved. Default: nf-mode (same key as modeScript). */
  storageKey?: string;
  /** Older key ("light" | "dark") moved to storageKey on mount. */
  legacyStorageKey?: string;
  /** Label shown in light mode (switches to dark). Default: ダーク. */
  darkLabel?: ReactNode;
  /** Label shown in dark mode (switches to light). Default: ライト. */
  lightLabel?: ReactNode;
  /** After the switch. */
  onModeChange?: (mode: Mode) => void;
}

/** Current mode of <html>: data-mode, else the OS setting. Read only on click. */
const currentMode = (): Mode => {
  const m = document.documentElement.getAttribute('data-mode');
  if (isMode(m)) return m;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/**
 * Light / dark switch on <html data-mode>, saved under `storageKey`.
 * Labels are switched by CSS ([data-mode="dark"]): the same HTML on the server and the client.
 */
export function ModeToggle({
  storageKey = 'nf-mode',
  legacyStorageKey,
  darkLabel = 'ダーク',
  lightLabel = 'ライト',
  onModeChange,
  variant = 'secondary',
  className,
  ...props
}: ModeToggleProps) {
  // one-time move from the older key
  useEffect(() => {
    if (!legacyStorageKey || legacyStorageKey === storageKey) return;
    const old = storage.get(legacyStorageKey);
    if (isMode(old) && !isMode(storage.get(storageKey))) storage.set(storageKey, old);
    if (old !== null) storage.set(legacyStorageKey, null);
  }, [storageKey, legacyStorageKey]);

  const toggle = () => {
    const next: Mode = currentMode() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-mode', next);
    storage.set(storageKey, next);
    onModeChange?.(next);
  };

  return (
    <Button {...props} variant={variant} className={cx('nf-mode-toggle', className)} onClick={toggle}>
      <span className="nf-mode-toggle__to-dark">
        <MoonIcon />
        <span className="nf-tool-label">{darkLabel}</span>
      </span>
      <span className="nf-mode-toggle__to-light">
        <SunIcon />
        <span className="nf-tool-label">{lightLabel}</span>
      </span>
    </Button>
  );
}
