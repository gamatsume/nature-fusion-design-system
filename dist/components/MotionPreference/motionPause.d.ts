/** Attribute on <html> while motion is paused: data-motion="paused". */
export declare const MOTION_ATTRIBUTE = "data-motion";
export declare const MOTION_PAUSED = "paused";
/** On <html> while the choice on this page could not be saved: a page restored by back / forward keeps it (also in motionScriptCore.ts). */
export declare const MOTION_UNSAVED_ATTRIBUTE = "data-motion-unsaved";
/** Motion is paused on this page (<html data-motion="paused">). */
export declare function isMotionPaused(): boolean;
/** Calls `listener` when <html data-motion> changes. Returns the unsubscribe. */
export declare function subscribeMotionPaused(listener: () => void): () => void;
/** Sets or removes <html data-motion="paused">; saves the choice under `storageKey` (null = not saved). */
export declare function setMotionPaused(paused: boolean, storageKey?: string | null): void;
/** The pause as a MediaQueryList-like object (matches + change events), next to the media queries that turn effects off. */
export interface MotionOffQuery {
    readonly matches: boolean;
    addEventListener(type: 'change', listener: () => void): void;
    removeEventListener(type: 'change', listener: () => void): void;
}
export declare function motionPausedQuery(): MotionOffQuery;
