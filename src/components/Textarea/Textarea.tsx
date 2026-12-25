'use client';
import { useCallback, useLayoutEffect, useRef, useState, type ChangeEvent, type CSSProperties, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { cx } from '../_shared/cx';
import { useRevealOnTab } from '../_shared/useRevealOnTab';
import { ErrorIcon } from '../../icons';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Textarea.css';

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

const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

/** Multi-line text input. Same look and states as TextField. */
export function Textarea({
  label,
  description,
  error,
  className,
  required,
  disabled,
  rows = 3,
  autoResize,
  maxRows,
  showCount,
  maxLength,
  value,
  defaultValue,
  onChange,
  style,
  ...textareaProps
}: TextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [innerLength, setInnerLength] = useState(() => (defaultValue ?? '').length);
  const length = value !== undefined ? value.length : innerLength;

  const fit = useCallback(() => {
    const el = ref.current;
    if (!el || !autoResize) return;
    const style = getComputedStyle(el);
    const line = parseFloat(style.lineHeight);
    const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    const frame = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + borders;
    // same rounding as the CSS height (round up to whole px)
    const min = Math.ceil(rows * line + frame);
    const max = maxRows ? Math.ceil(Math.max(maxRows, rows) * line + frame) : Infinity;
    el.style.height = `${min}px`;
    const next = Math.min(Math.max(min, Math.ceil(el.scrollHeight + borders)), max);
    el.style.height = `${next}px`;
    el.style.overflowY = el.scrollHeight + borders > max ? 'auto' : 'hidden';
  }, [autoResize, maxRows, rows]);

  useIsoLayoutEffect(fit, [fit, value]);
  useRevealOnTab(ref);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setInnerLength(event.currentTarget.value.length);
    fit();
    onChange?.(event);
  };

  const count = showCount ? (maxLength !== undefined ? `${length} / ${maxLength}` : `${length}文字`) : null;

  return (
    <Field.Root className={cx('nf-field', 'nf-textarea', className)} invalid={error ? true : undefined} disabled={disabled}>
      <Field.Label className="nf-field__label">
        {label}
        {required && <span className="nf-field__required" aria-hidden="true">*</span>}
      </Field.Label>
      <Field.Control
        className="nf-control nf-textarea__control"
        data-auto-resize={autoResize || undefined}
        render={
          <textarea
            ref={ref}
            rows={rows}
            style={{ '--_rows': rows, ...style } as CSSProperties}
            maxLength={maxLength}
            required={required}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            {...textareaProps}
          />
        }
      />
      {/* messages on the left (description, error), the count always on the right of the first line */}
      <div className="nf-textarea__footer">
        <div className="nf-textarea__messages">
          {description && <Field.Description className="nf-field__description">{description}</Field.Description>}
          {error ? (
            <Field.Error className="nf-field__error" match><ErrorIcon size={16} filled className="nf-field__error-icon" />{error}</Field.Error>
          ) : (
            required && <Field.Error className="nf-field__error" match="valueMissing"><ErrorIcon size={16} filled className="nf-field__error-icon" />入力してください</Field.Error>
          )}
        </div>
        {count && <Field.Description className="nf-field__description nf-textarea__count">{count}</Field.Description>}
      </div>
    </Field.Root>
  );
}
