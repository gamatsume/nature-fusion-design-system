import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import { cx } from '../_shared/cx';
import { CheckIcon, ErrorIcon, MinusIcon } from '../../icons';
import '../_shared/shared.css';
import '../_shared/fill.css';
import '../_shared/focus.css';
import './Checkbox.css';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className' | 'children'> {
  children?: ReactNode;
  /** Help text under the label. Linked with aria-describedby. Passing it wraps the checkbox in a field. */
  description?: ReactNode;
  /**
   * Error message. Setting it marks the checkbox invalid.
   * Passing the prop at all (even undefined) wraps the checkbox in a field, so the layout does not change when the error appears.
   */
  error?: ReactNode;
  /** Class of the label (as before). */
  className?: string;
  /** Class of the field wrapper (only with description / error). */
  fieldClassName?: string;
}

/** Checkbox with label. Supports `indeterminate`. With `description` / `error`: a field with the text under the label. */
export function Checkbox(allProps: CheckboxProps) {
  const { children, description, error, className, fieldClassName, ...props } = allProps;
  // without description / error: the same DOM as before (label only)
  const isField = description !== undefined || 'error' in allProps;
  const box = (
    <label className={cx('nf-checkbox', className)}>
      <BaseCheckbox.Root className="nf-checkbox__box" {...props}>
        <BaseCheckbox.Indicator className="nf-checkbox__indicator">
          <CheckIcon className="nf-checkbox__check" weight="semibold" />
          <MinusIcon className="nf-checkbox__minus" weight="semibold" />
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {isField && props.required ? (
        <span>
          {children}
          <span className="nf-field__required" aria-hidden="true">*</span>
        </span>
      ) : (
        children
      )}
    </label>
  );
  if (!isField) return box;
  // a Field links the text to the checkbox (aria-describedby / aria-invalid)
  return (
    <Field.Root className={cx('nf-field', 'nf-checkbox-field', fieldClassName)} invalid={error ? true : undefined} disabled={props.disabled}>
      {box}
      {description && <Field.Description className="nf-field__description nf-checkbox-field__text">{description}</Field.Description>}
      {error && <Field.Error className="nf-field__error nf-checkbox-field__text" match><ErrorIcon size={16} filled className="nf-field__error-icon" />{error}</Field.Error>}
    </Field.Root>
  );
}
