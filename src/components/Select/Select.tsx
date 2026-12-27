'use client';
import type { ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { Select as BaseSelect } from '@base-ui/react/select';
import { cx } from '../_shared/cx';
import { CheckIcon, ChevronDownIcon, ErrorIcon } from '../../icons';
import { usePortalScope } from '../_shared/usePortalScope';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Select.css';

export interface SelectItem {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps {
  label: ReactNode;
  items: SelectItem[];
  placeholder?: string;
  /** Help text under the field. Linked with aria-describedby. */
  description?: ReactNode;
  /** id of the trigger (the target of an ErrorSummary link). */
  id?: string;
  /** Error message. Setting it marks the field invalid. */
  error?: ReactNode;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Dropdown for choosing one value from a list. Required / error messages show under the field. */
export function Select({ label, items, placeholder = '選択してください', description, id, error, onValueChange, className, ...rootProps }: SelectProps) {
  const { anchor, read, portalProps } = usePortalScope();
  return (
    <Field.Root className={cx('nf-field', 'nf-select', className)} invalid={error ? true : undefined} disabled={rootProps.disabled}>
      <BaseSelect.Root
        items={items}
        onValueChange={(v) => onValueChange?.(v as string | null)}
        onOpenChange={(o) => {
          if (o) read();
        }}
        {...rootProps}
      >
        <BaseSelect.Label className="nf-field__label">
          {label}
          {rootProps.required && <span className="nf-field__required" aria-hidden="true">*</span>}
        </BaseSelect.Label>
        <BaseSelect.Trigger id={id} className="nf-control nf-select__trigger">
          <BaseSelect.Value className="nf-select__value" placeholder={placeholder} />
          <BaseSelect.Icon className="nf-select__icon">
            <ChevronDownIcon />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        {description && <Field.Description className="nf-field__description">{description}</Field.Description>}
        {error ? (
          <Field.Error className="nf-field__error" match><ErrorIcon size={16} filled className="nf-field__error-icon" />{error}</Field.Error>
        ) : (
          rootProps.required && <Field.Error className="nf-field__error" match="valueMissing"><ErrorIcon size={16} filled className="nf-field__error-icon" />選択してください</Field.Error>
        )}
        {anchor}
        <BaseSelect.Portal {...portalProps}>
          {/* fixed: an option scrolled into view moves the list only, not the page (its scroll-padding would) */}
          <BaseSelect.Positioner className="nf-select__positioner" positionMethod="fixed" sideOffset={4} alignItemWithTrigger={false}>
            <BaseSelect.Popup className="nf-select__popup">
              <BaseSelect.List className="nf-select__list">
                {items.map((item) => (
                  <BaseSelect.Item key={item.value} value={item.value} disabled={item.disabled} className="nf-select__item">
                    <BaseSelect.ItemIndicator className="nf-select__item-indicator">
                      <CheckIcon />
                    </BaseSelect.ItemIndicator>
                    <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </Field.Root>
  );
}
