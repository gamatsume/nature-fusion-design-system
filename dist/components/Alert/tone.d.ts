/** Weight of a message. Each has its own color and its own icon shape (circle-i / circle-check / triangle / octagon). */
export type AlertTone = 'info' | 'success' | 'warning' | 'error';
/**
 * Live region.
 * alert: urgent — read out at once (role="alert"). Errors that stop the user.
 * status: polite — read out when the reader is idle (role="status"). Results of an action (保存した).
 * off: no live region. Messages already on the page when it loads.
 */
export type AlertLive = 'alert' | 'status' | 'off';
/** Default names of the tones, read before the message (the icon's accessible name). */
export declare const alertToneLabels: Record<AlertTone, string>;
/** The tone's icon, named with the tone (read before the message). Shared with Banner / EmptyState / ErrorSummary. Info: filled, or the outline in a Theme with --nf-icon-info-fill 0 (Mist; tone.css). */
export declare function ToneIcon({ tone, label, className }: {
    tone: AlertTone;
    label?: string;
    className?: string;
}): import('react').JSX.Element;
/** role for a live value. */
export declare const liveRole: (live: AlertLive) => "alert" | "status" | undefined;
