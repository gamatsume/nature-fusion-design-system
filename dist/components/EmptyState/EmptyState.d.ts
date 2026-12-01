import { ReactNode } from 'react';
import { AlertLive } from '../Alert/tone';
/** neutral: nothing here (予定なし). error: could not load (読み込めなかった). */
export type EmptyStateTone = 'neutral' | 'error';
export interface EmptyStateProps {
    /** inline: one quiet line (inside a Panel). block: centred with room for a description and an action. */
    size?: 'inline' | 'block';
    /** Default: neutral. error adds the error icon (named エラー) and the error color. */
    tone?: EmptyStateTone;
    /** The message, e.g. 予定なし. */
    children: ReactNode;
    /** block only: a second line. */
    description?: ReactNode;
    /** block: a button or link. inline: only with tone="error". */
    action?: ReactNode;
    /** Shows a retry button (in place of action). */
    onRetry?: () => void;
    /** Label of the retry button. Default: 再読み込み. */
    retryLabel?: string;
    /** Live region. Default: off. A load that fails after the page is shown: status. */
    live?: AlertLive;
    className?: string;
}
/** "Nothing here" message, or the failed-load version with a retry. */
export declare function EmptyState({ size, tone, children, description, action, onRetry, retryLabel, live, className, }: EmptyStateProps): import('react').JSX.Element;
