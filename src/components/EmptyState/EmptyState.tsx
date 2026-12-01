import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { RefreshIcon } from '../../icons';
import { Button } from '../Button';
import { liveRole, ToneIcon, type AlertLive } from '../Alert/tone';
import './EmptyState.css';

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
export function EmptyState({
  size = 'inline',
  tone = 'neutral',
  children,
  description,
  action,
  onRetry,
  retryLabel = '再読み込み',
  live = 'off',
  className,
}: EmptyStateProps) {
  const isError = tone === 'error';
  const actionNode = onRetry ? (
    <Button variant="secondary" size="s" onClick={onRetry}>
      <RefreshIcon size={16} />
      {retryLabel}
    </Button>
  ) : (
    action
  );
  const showAction = actionNode && (size === 'block' || isError);
  return (
    <div className={cx('nf-empty-state', className)} data-size={size} data-tone={isError ? 'error' : undefined} role={liveRole(live)}>
      <p className="nf-empty-state__message">
        {isError && <ToneIcon tone="error" className="nf-empty-state__icon" />}
        {children}
      </p>
      {size === 'block' && description && <p className="nf-empty-state__description">{description}</p>}
      {showAction && <div className="nf-empty-state__action">{actionNode}</div>}
    </div>
  );
}
