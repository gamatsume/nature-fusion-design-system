import type { ReactNode } from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
import { cx } from '../_shared/cx';
import { CheckIcon, ChevronDownIcon } from '../_shared/icons';
import '../_shared/shared.css';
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
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Dropdown for choosing one value from a list. */
export function Select({ label, items, placeholder = '選択してください', onValueChange, className, ...rootProps }: SelectProps) {
  return (
    <BaseSelect.Root items={items} onValueChange={(v) => onValueChange?.(v as string | null)} {...rootProps}>
      <div className={cx('nf-field', 'nf-select', className)}>
        <BaseSelect.Label className="nf-field__label">{label}</BaseSelect.Label>
        <BaseSelect.Trigger className="nf-control nf-select__trigger">
          <BaseSelect.Value className="nf-select__value" placeholder={placeholder} />
          <BaseSelect.Icon className="nf-select__icon">
            <ChevronDownIcon />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
      </div>
      <BaseSelect.Portal>
        <BaseSelect.Positioner className="nf-select__positioner" sideOffset={4} alignItemWithTrigger={false}>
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
  );
}
