import { ComponentPropsWithoutRef, ReactNode } from 'react';
export interface TextareaProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'className' | 'value' | 'defaultValue'> {
    label: ReactNode;
    description?: ReactNode;
    /** Error message. Setting it marks the field invalid. */
    error?: ReactNode;
    value?: string;
    defaultValue?: string;
    /** Visible lines. With autoResize: the minimum. @default 3 */
    rows?: number;
    /** Grow with the text, up to maxRows. */
    autoResize?: boolean;
    /** Upper limit of autoResize (lines); then it scrolls. */
    maxRows?: number;
    /** Show the character count (with maxLength: "count / max"). */
    showCount?: boolean;
    className?: string;
}
/** Multi-line text input. Same look and states as TextField. */
export declare function Textarea({ label, description, error, className, required, disabled, rows, autoResize, maxRows, showCount, maxLength, value, defaultValue, onChange, style, ...textareaProps }: TextareaProps): import('react').JSX.Element;
