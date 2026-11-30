'use client';

import { useRef, useState, type KeyboardEvent } from 'react';

/**
 * Key → target cell (undefined = key not handled). `step(delta)` walks by delta to the next pickable cell;
 * `within(a, b, stride)` = first pickable from a toward b, every `stride` cells (default 1).
 */
export type GridKeyMap = (
  key: string,
  index: number,
  nav: { step: (delta: number) => number | null; within: (from: number, to: number, stride?: number) => number | null; ctrl: boolean },
) => number | null | undefined;

/**
 * Roving tabindex over cells 0…count-1 in reading order (APG Grid pattern).
 * One cell has tabIndex 0: the last focused one, else `initial`. Cells that are not pickable are skipped.
 */
export function useRovingGrid(
  count: number,
  isPickable: (index: number) => boolean,
  initial: number | null,
  keyMap: GridKeyMap,
  /** Called when a cell receives focus (click, Tab or arrow keys). */
  onFocusCell?: (index: number) => void,
) {
  const [active, setActive] = useState<number | null>(null);
  const cells = useRef(new Map<number, HTMLElement>());
  const current = active !== null && active < count && isPickable(active) ? active : initial;

  const step = (from: number, delta: number) => {
    for (let i = from + delta; i >= 0 && i < count; i += delta) if (isPickable(i)) return i;
    return null;
  };
  const within = (from: number, to: number, stride = 1) => {
    const d = to >= from ? stride : -stride;
    for (let i = from; d > 0 ? i <= to : i >= to; i += d) if (i >= 0 && i < count && isPickable(i)) return i;
    return null;
  };

  return {
    /** Props for the focusable element of cell `index`. */
    cellProps: (index: number) => ({
      tabIndex: index === current ? 0 : -1,
      ref: (el: HTMLElement | null) => {
        if (el) cells.current.set(index, el);
        else cells.current.delete(index);
      },
      onFocus: () => {
        setActive(index);
        onFocusCell?.(index);
      },
      onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
        const target = keyMap(e.key, index, { step: (delta) => step(index, delta), within, ctrl: e.ctrlKey || e.metaKey });
        if (target === undefined) return; // key not handled
        e.preventDefault();
        if (target === null || target === index) return;
        setActive(target);
        cells.current.get(target)?.focus();
      },
    }),
  };
}
