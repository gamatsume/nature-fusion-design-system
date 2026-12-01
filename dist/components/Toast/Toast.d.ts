import { ReactNode } from 'react';
import { AlertTone } from '../Alert/tone';
/**
 * Live region of a toast.
 * status: polite — read when the reader is idle. Results of an action (保存した).
 * alert: urgent — read at once. Failures that lose work (送れなかった). Use sparingly.
 */
export type ToastLive = 'status' | 'alert';
export interface ToastAction {
    /** Button label (取り消す・再試行). */
    label: ReactNode;
    onClick: () => void;
    /** Close the toast after onClick. Default: true. */
    close?: boolean;
}
export interface ToastOptions {
    /** Same id = replace that toast (options not passed go back to their defaults) and restart its time. */
    id?: string;
    /** Default: info. Same tones and icons as Alert. */
    tone?: AlertTone;
    /** First line, bold. What happened. */
    title: ReactNode;
    description?: ReactNode;
    /** One button. Also put the same operation elsewhere on the page (a toast leaves). Adds ACTION_EXTRA to the time. */
    action?: ToastAction;
    /** Default: status. */
    live?: ToastLive;
    /** ms before it closes by itself. 0 = stays. Default: toastDuration(…). Ignored when it stays (live alert, error with an action). */
    timeout?: number;
    /** Name of the tone read before the message. Default: alertToneLabels[tone]. */
    toneLabel?: string;
    /** Called when it starts to close (close button, Esc, swipe, time, action). */
    onClose?: () => void;
}
/** Base time per tone (ms), before the length of the text is added. */
export declare const toastToneDuration: Record<AlertTone, number>;
/** Added when the toast has an action (ms). */
export declare const TOAST_ACTION_EXTRA = 6000;
/** Stays until closed: live alert, or an error with an action (再試行). */
export declare const toastStays: ({ tone, live, action }: Pick<ToastOptions, "tone" | "live" | "action">) => boolean;
/**
 * Time before a toast closes by itself (ms).
 * = min(15000, tone base + 80ms per character beyond 20 (title + description)) + 6000 with an action.
 * 0 when it stays (toastStays).
 */
export declare function toastDuration({ tone, title, description, action, live, }: Pick<ToastOptions, 'tone' | 'title' | 'description' | 'action' | 'live'>): number;
/** Shows a toast. Returns its id. */
export interface Toaster {
    (options: ToastOptions): string;
    /** Closes one toast, or all of them (no id). */
    close: (id?: string) => void;
    /** Changes a shown toast (same options as toast()). */
    update: (id: string, options: Partial<ToastOptions>) => void;
}
/** A toaster with its own queue. Pass it to <ToastProvider toaster={…}>. */
export declare function createToaster(): Toaster;
/**
 * Shows a toast in the <ToastProvider> that uses the default toaster (no `toaster` prop).
 * Works outside React components (after an await, in a store).
 */
export declare const toast: Toaster;
/** Toaster of the nearest <ToastProvider>. */
export declare function useToast(): Toaster;
export interface ToastProviderProps {
    children?: ReactNode;
    /** Toasts shown at once. Beyond it the oldest leaves (one that stays waits, hidden). Default: 3. */
    limit?: number;
    /** Default: the shared `toast`. */
    toaster?: Toaster;
    /** Name of the region (F6 moves focus to it). Default: 通知. */
    label?: string;
    /** Default: 閉じる. */
    closeLabel?: string;
    className?: string;
}
/**
 * Holds the queue and shows the toasts (bottom right; bottom centre below 768px).
 * Place once near the root of the app, inside the theme (NatureTheme), around everything that calls useToast().
 */
export declare function ToastProvider({ children, limit, toaster, label, closeLabel, className }: ToastProviderProps): import('react').JSX.Element;
