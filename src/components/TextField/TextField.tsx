import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';
import { cx } from '../_shared/cx';
import { ErrorIcon } from '../../icons';
import '../_shared/shared.css';
import '../_shared/focus.css';

export interface TextFieldProps extends Omit<ComponentPropsWithoutRef<typeof Input>, 'className'> {
  label: ReactNode;
  description?: ReactNode;
  /** Error message. Setting it marks the field invalid. */
  error?: ReactNode;
  className?: string;
}

/** Single-line text input with label, description and error message. */
export function TextField({ label, description, error, className, required, disabled, ...inputProps }: TextFieldProps) {
  return (
    <Field.Root className={cx('nf-field', className)} invalid={error ? true : undefined} disabled={disabled}>
      <Field.Label className="nf-field__label">
        {label}
        {required && <span className="nf-field__required" aria-hidden="true">*</span>}
      </Field.Label>
      <Input className="nf-control" required={required} {...inputProps} />
      {description && <Field.Description className="nf-field__description">{description}</Field.Description>}
      {error ? (
        <Field.Error className="nf-field__error" match><ErrorIcon size={16} filled className="nf-field__error-icon" />{error}</Field.Error>
      ) : (
        <>
          {required && <Field.Error className="nf-field__error" match="valueMissing"><ErrorIcon size={16} filled className="nf-field__error-icon" />入力してください</Field.Error>}
          <Field.Error className="nf-field__error" match="typeMismatch"><ErrorIcon size={16} filled className="nf-field__error-icon" />形式を確認してください</Field.Error>
          <Field.Error className="nf-field__error" match="rangeUnderflow"><ErrorIcon size={16} filled className="nf-field__error-icon" />
            {inputProps.min !== undefined ? `${inputProps.min}以上で入力してください` : '値が小さすぎます'}
          </Field.Error>
          <Field.Error className="nf-field__error" match="rangeOverflow"><ErrorIcon size={16} filled className="nf-field__error-icon" />
            {inputProps.max !== undefined ? `${inputProps.max}以下で入力してください` : '値が大きすぎます'}
          </Field.Error>
        </>
      )}
    </Field.Root>
  );
}
