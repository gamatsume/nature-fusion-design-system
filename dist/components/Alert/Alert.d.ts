import { ReactNode } from 'react';
import { AlertLive, AlertTone } from './tone';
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
export declare function Alert({ tone, title, children, action, live, toneLabel, id, className }: AlertProps): import('react').JSX.Element;
