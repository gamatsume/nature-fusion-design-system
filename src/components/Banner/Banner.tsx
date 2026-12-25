'use client';
import { useRef, useState, type ReactNode, type RefObject } from 'react';
import { CloseIcon } from '../../icons';
import { cx } from '../_shared/cx';
import { liveRole, ToneIcon, type AlertLive, type AlertTone } from '../Alert/tone';
import '../_shared/tone.css';
import '../_shared/focus.css';
import '../Alert/Alert.css';
import './Banner.css';

export interface BannerProps {
  /** Default: info. */
  tone?: AlertTone;
  /** Bold lead-in on the same line as the message. */
  title?: ReactNode;
  children: ReactNode;
  /** After the message: a link or a small button. */
  action?: ReactNode;
  /** Default: off (a banner already on the page when it loads). */
  live?: AlertLive;
  /** Name of the tone read before the message. Default: alertToneLabels[tone]. */
  toneLabel?: string;
  /** Show the close button. Default: true. */
  closable?: boolean;
  /** Accessible name of the close button. Default: 閉じる. */
  closeLabel?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Focus after closing with the button. Default: the page's <main> (else <body>). */
  finalFocus?: RefObject<HTMLElement | null>;
  className?: string;
}

/** Full-width message at the top of the page. Closable. */
export function Banner({
  tone = 'info',
  title,
  children,
  action,
  live = 'off',
  toneLabel,
  closable = true,
  closeLabel = '閉じる',
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  finalFocus,
  className,
}: BannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [ending, setEnding] = useState(false);
  const open = openProp ?? innerOpen;
  // shown after mount (closed at first, then opened): play the entrance
  const openAtMount = useRef(open);
  const entering = open && !openAtMount.current;

  const close = async () => {
    const el = ref.current;
    setEnding(true);
    // let the settle transition finish (0 under reduced motion)
    await new Promise((r) => requestAnimationFrame(r));
    if (el) await Promise.allSettled(el.getAnimations().map((a) => a.finished));
    setEnding(false);
    setInnerOpen(false);
    onOpenChange?.(false);
    const target = finalFocus?.current ?? document.querySelector<HTMLElement>('main');
    if (target) {
      if (!target.matches('a[href], button, input, select, textarea, [tabindex]')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  };

  if (!open) {
    openAtMount.current = false; // a later open plays the entrance
    return null;
  }

  return (
    <div
      ref={ref}
      className={cx('nf-banner', className)}
      data-tone={tone}
      data-entering={entering || undefined}
      data-ending-style={ending || undefined}
      role={liveRole(live)}
    >
      <div className="nf-banner__clip">
        <div className="nf-banner__inner">
          <ToneIcon tone={tone} label={toneLabel} className="nf-banner__icon" />
          <div className="nf-banner__content">
            <div className="nf-banner__message">
              {title && <strong className="nf-banner__title">{title}</strong>}
              {children}
            </div>
            {action && <div className="nf-banner__action">{action}</div>}
          </div>
          {closable && (
            <button type="button" className="nf-banner__close" aria-label={closeLabel} onClick={close} disabled={ending}>
              <CloseIcon size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
