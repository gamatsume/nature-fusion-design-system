import { KeyboardEvent } from 'react';
/**
 * Key → target cell (undefined = key not handled). `step(delta)` walks by delta to the next pickable cell;
 * `within(a, b, stride)` = first pickable from a toward b, every `stride` cells (default 1).
 */
export type GridKeyMap = (key: string, index: number, nav: {
    step: (delta: number) => number | null;
    within: (from: number, to: number, stride?: number) => number | null;
    ctrl: boolean;
}) => number | null | undefined;
/**
 * Roving tabindex over cells 0…count-1 in reading order (APG Grid pattern).
 * One cell has tabIndex 0: the last focused one, else `initial`. Cells that are not pickable are skipped.
 */
export declare function useRovingGrid(count: number, isPickable: (index: number) => boolean, initial: number | null, keyMap: GridKeyMap, 
/** Called when a cell receives focus (click, Tab or arrow keys). */
onFocusCell?: (index: number) => void): {
    /** Props for the focusable element of cell `index`. */
    cellProps: (index: number) => {
        tabIndex: number;
        ref: (el: HTMLElement | null) => void;
        onFocus: () => void;
        onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
    };
};
