import { ReactNode } from 'react';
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
/** Error list shown after a failed submit: links to each field. Receives focus. */
export declare function ErrorSummary({ title, errors, focusKey, autoFocus, className }: ErrorSummaryProps): import('react').JSX.Element | null;
