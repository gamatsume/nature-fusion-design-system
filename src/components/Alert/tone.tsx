import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from '../../icons';
import './tone.css';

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
export const alertToneLabels: Record<AlertTone, string> = {
  info: 'お知らせ',
  success: '完了',
  warning: '注意',
  error: 'エラー',
};

const icons = { info: InfoIcon, success: SuccessIcon, warning: WarningIcon, error: ErrorIcon };

/** The tone's icon, named with the tone (read before the message). Shared with Banner / EmptyState / ErrorSummary. Info: filled, or the outline in a Theme with --nf-icon-info-fill 0 (Mist; tone.css). */
export function ToneIcon({ tone, label, className }: { tone: AlertTone; label?: string; className?: string }) {
  const Glyph = icons[tone];
  return <Glyph size={20} filled className={className} label={label ?? alertToneLabels[tone]} data-tone-icon="" />;
}

/** role for a live value. */
export const liveRole = (live: AlertLive) => (live === 'off' ? undefined : live);
