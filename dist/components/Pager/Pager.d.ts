import { ReactNode } from 'react';
export type PagerOrder = 'timeline' | 'list';
export interface PagerProps {
    /** timeline: newest first (index 0 = newest). list: in display order (index 0 = first). */
    labels: string[];
    index: number;
    onIndexChange: (index: number) => void;
    /**
     * timeline (default): records over time. ‹ = older (index + 1), › = newer, reset button back to resetTo.
     * list: items of a list (habits, people). ‹ = previous (index − 1), › = next. No reset button.
     */
    order?: PagerOrder;
    /** What is being paged, for accessible names: 前の{unit} / 次の{unit} / {unit}を選ぶ. Default: ページ. */
    unit?: string;
    /** timeline: target of the reset button. Default: 0 (newest). */
    resetTo?: number;
    /** timeline: reset button text, e.g. 最新 / 今日. Its place is kept while index = resetTo, so the arrows never move. */
    resetLabel?: ReactNode;
    /** Right end: counts, totals. */
    children?: ReactNode;
    className?: string;
}
/** Older / newer (or previous / next) / pick / back to latest. One page = nothing to page: only children. */
export declare function Pager({ labels, index, onIndexChange, order, unit, resetTo, resetLabel, children, className }: PagerProps): import('react').JSX.Element | null;
