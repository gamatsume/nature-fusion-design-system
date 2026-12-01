'use client';
import { useCallback, useLayoutEffect, useRef, useState, type ReactElement } from 'react';

interface Scope {
  theme?: string;
  mode?: string;
}

const useIsoLayoutEffect = typeof document === 'undefined' ? () => {} : useLayoutEffect;

/**
 * Theme / mode for a portal. Reads data-theme / data-mode from the nearest ancestors of the place
 * the component is rendered (closest('[data-theme]'), closest('[data-mode="light"],[data-mode="dark"]')) and returns them for the
 * outermost portal element. No data-mode → no attribute.
 *
 * - `anchor`: render it where the component sits (a hidden <span>)
 * - `read`: call when the popup opens (it also runs on mount and when `open` changes)
 * - `portalProps`: spread on the Base UI Portal
 */
export function usePortalScope(open?: boolean): {
  anchor: ReactElement;
  read: () => void;
  portalProps: { 'data-theme'?: string; 'data-mode'?: string };
} {
  const ref = useRef<HTMLSpanElement>(null);
  const [scope, setScope] = useState<Scope>({});
  const read = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const theme = el.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined;
    const mode = el.closest('[data-mode="light"],[data-mode="dark"]')?.getAttribute('data-mode') ?? undefined;
    setScope((prev) => (prev.theme === theme && prev.mode === mode ? prev : { theme, mode }));
  }, []);
  useIsoLayoutEffect(read, [read, open]);
  return {
    anchor: <span ref={ref} hidden data-nf-portal-anchor="" />,
    read,
    portalProps: { 'data-theme': scope.theme, 'data-mode': scope.mode },
  };
}
