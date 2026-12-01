import { ReactElement, ReactNode } from 'react';
/** Wait before a tooltip opens on hover (ms). Focus opens it at once. */
export declare const TOOLTIP_DELAY = 500;
export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipProps {
    /** Hint text. Supplementary only: the trigger keeps its own accessible name. */
    content: ReactNode;
    /** Trigger: one element that takes a ref and DOM props (Button, <button>, Link). */
    children: ReactElement;
    /** @default 'top' */
    side?: TooltipSide;
    /** @default 'center' */
    align?: 'start' | 'center' | 'end';
    /** Gap between the trigger and the popup (px). @default 8 */
    sideOffset?: number;
    /** Wait before opening on hover (ms). Default: the group's, else TOOLTIP_DELAY. */
    delay?: number;
    /** Wait before closing (ms). @default 0 */
    closeDelay?: number;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    /** Class on the popup. */
    className?: string;
}
/** Hint shown on hover and focus. Built on Base UI Tooltip. */
export declare function Tooltip({ content, children, side, align, sideOffset, delay, closeDelay, open, defaultOpen, onOpenChange, disabled, className, }: TooltipProps): import('react').JSX.Element;
export interface TooltipGroupProps {
    children: ReactNode;
    /** Wait before the first tooltip opens on hover (ms). @default TOOLTIP_DELAY */
    delay?: number;
    /** Wait before closing (ms). @default 0 */
    closeDelay?: number;
    /** A neighbour opens without waiting while the last one closed within this time (ms). @default 400 */
    timeout?: number;
}
/** Tooltips inside share one delay: after the first opens, neighbours open at once. */
export declare function TooltipGroup({ children, delay, closeDelay, timeout }: TooltipGroupProps): import('react').JSX.Element;
