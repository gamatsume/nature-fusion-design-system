import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { liveRole, ToneIcon, type AlertLive, type AlertTone } from './tone';
import '../_shared/tone.css';
import './Alert.css';

export { alertToneLabels, type AlertLive, type AlertTone } from './tone';

export interface AlertProps {
  /** Default: info. */
  tone?: AlertTone;
  /** First line, bold. */
  title?: ReactNode;
  /** The message. */
  children?: ReactNode;
  /** Under the message: a link or a small button (再試行・詳しく). */
  action?: ReactNode;
  /** Default: off. */
  live?: AlertLive;
  /** Name of the tone read before the message. Default: alertToneLabels[tone]. */
  toneLabel?: string;
  id?: string;
  className?: string;
}

/** Message placed inside a page or a panel: info / success / warning / error. */
export function Alert({ tone = 'info', title, children, action, live = 'off', toneLabel, id, className }: AlertProps) {
  return (
    <div id={id} className={cx('nf-alert', className)} data-tone={tone} role={liveRole(live)}>
      <ToneIcon tone={tone} label={toneLabel} className="nf-alert__icon" />
      <div className="nf-alert__content">
        {title && <p className="nf-alert__title">{title}</p>}
        {children && <div className="nf-alert__body">{children}</div>}
        {action && <div className="nf-alert__action">{action}</div>}
      </div>
    </div>
  );
}
