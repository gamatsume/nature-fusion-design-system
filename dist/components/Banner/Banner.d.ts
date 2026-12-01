import { ReactNode, RefObject } from 'react';
import { AlertLive, AlertTone } from '../Alert/tone';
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
export declare function Banner({ tone, title, children, action, live, toneLabel, closable, closeLabel, open: openProp, defaultOpen, onOpenChange, finalFocus, className, }: BannerProps): import('react').JSX.Element | null;
