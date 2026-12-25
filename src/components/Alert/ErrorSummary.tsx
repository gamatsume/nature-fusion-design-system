'use client';
import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { fits } from '../_shared/useRevealOnTab';
import { alertToneLabels, ToneIcon } from './tone';
import '../_shared/shared.css';
import '../_shared/tone.css';
import '../_shared/focus.css';
import './Alert.css';

export interface ErrorSummaryItem {
  /** id of the field's control (input / textarea / select trigger / checkbox). The link goes there. */
  id: string;
  /** Same words as the error under the field. */
  message: ReactNode;
}

export interface ErrorSummaryProps {
  /** Default: 入力内容を確認してください（{n}件）. */
  title?: ReactNode;
  errors: ErrorSummaryItem[];
  /** Move focus to the summary when it appears and whenever this value changes (e.g. the submit count). Default: true on mount. */
  focusKey?: unknown;
  /** false: never move focus. Default: true. */
  autoFocus?: boolean;
  className?: string;
}

/** Focus the field and bring its label into view (the label sits above the control). */
function focusField(id: string) {
  let el = document.getElementById(id);
  if (!el) return false;
  // Base UI puts the id on a hidden native input (Checkbox / Switch / Radio): focus the visible control beside it
  if (el.getAttribute('aria-hidden') === 'true') {
    const visible = el.parentElement?.querySelector<HTMLElement>('[role="checkbox"], [role="switch"], [role="radio"]');
    if (visible) el = visible;
  }
  el.focus({ preventScroll: true });
  const field = el.closest('.nf-field, .nf-checkbox') ?? el;
  field.scrollIntoView({ block: 'center' });
  return true;
}

/** Error list shown after a failed submit: links to each field. Receives focus. */
export function ErrorSummary({ title, errors, focusKey, autoFocus = true, className }: ErrorSummaryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!autoFocus || errors.length === 0 || !el) return;
    el.focus({ preventScroll: true });
    // land below a sticky header (scroll-margin-top in Alert.css)
    // taller than the screen: its title first ('nearest' from below shows the end of the list)
    el.scrollIntoView({ block: fits(el) ? 'nearest' : 'start' });
    // focus again only when focusKey changes, not on every new errors array
  }, [autoFocus, focusKey, errors.length > 0]);

  if (errors.length === 0) return null;

  const onLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (focusField(id)) event.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={cx('nf-alert', 'nf-error-summary', className)}
      data-tone="error"
      tabIndex={-1}
      role="group"
      aria-labelledby={titleId}
    >
      <ToneIcon tone="error" label="" className="nf-alert__icon" />
      <div className="nf-alert__content">
        <p className="nf-alert__title" id={titleId}>
          <span className="nf-visually-hidden">{alertToneLabels.error}：</span>
          {title ?? `入力内容を確認してください（${errors.length}件）`}
        </p>
        <ul className="nf-error-summary__list" role="list">
          {errors.map((e) => (
            <li key={e.id}>
              <a className="nf-error-summary__link" href={`#${e.id}`} onClick={(event) => onLink(event, e.id)}>
                {e.message}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
