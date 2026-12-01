import { ReactNode } from 'react';
export type DashboardSpan = 1 | 2 | 3 | 4 | 5 | 6;
export interface DashboardGridItem {
    id: string;
    /** Name used by the move handle and announcements. */
    label: string;
    /** Width in sixths of the row (6 = full). Narrower grids round up (3 columns: 2 → 1, 3 → 2). */
    span: DashboardSpan;
    node: ReactNode;
}
export interface DashboardGridProps {
    items: DashboardGridItem[];
    /** Saves the order in localStorage under this key. No key: the order lives only in memory. */
    storageKey?: string;
    /** Move handles (drag, arrow keys). Default: true. */
    reorderable?: boolean;
    /**
     * Reordering mode: handles and move buttons over each item (the layout does not move). Given (true / false): handles
     * only while editing. Not given: a handle on hover / focus (touch devices: none).
     */
    editing?: boolean;
    /** Pack heights: each item is as tall as its content; holes are filled by later, smaller items. Default: true. */
    dense?: boolean;
    /**
     * Items stretch down to the next item below them (the last of a column: to the bottom of the grid), so columns
     * end level. Only the frame grows (the item's first child fills the height); its content stays at the top.
     * With dense. Default: false.
     */
    fillColumns?: boolean;
    /** Accessible name of the move handle. Default: 「{label}」を移動（矢印キー）. */
    handleLabel?: (label: string) => string;
    /** Reset button text (shown while a saved order exists). Default: 並び順を元に戻す. */
    resetLabel?: string;
    /** Line above the grid while editing. Default: ドラッグ、矢印キー、または「前へ」「後ろへ」で移動. */
    editingHint?: ReactNode;
    /** Accessible names of the move buttons shown while editing. Default: 「{label}」を前へ / 「{label}」を後ろへ. */
    prevLabel?: (label: string) => string;
    nextLabel?: (label: string) => string;
    onOrderChange?: (ids: string[]) => void;
    className?: string;
}
/** Dashboard layout: spans of 1–6, packed heights, keyboard / drag reordering, saved order. */
export declare function DashboardGrid({ items, storageKey, reorderable, editing: editingProp, dense, fillColumns, handleLabel, resetLabel, editingHint, prevLabel, nextLabel, onOrderChange, className, }: DashboardGridProps): import('react').JSX.Element;
