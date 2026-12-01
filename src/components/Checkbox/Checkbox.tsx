import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { cx } from '../_shared/cx';
import { CheckIcon, MinusIcon } from '../../icons';
import './Checkbox.css';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className' | 'children'> {
  children?: ReactNode;
  className?: string;
}

/** Checkbox with label. Supports `indeterminate`. */
export function Checkbox({ children, className, ...props }: CheckboxProps) {
  return (
    <label className={cx('nf-checkbox', className)}>
      <BaseCheckbox.Root className="nf-checkbox__box" {...props}>
        <BaseCheckbox.Indicator className="nf-checkbox__indicator">
          <CheckIcon className="nf-checkbox__check" weight="semibold" />
          <MinusIcon className="nf-checkbox__minus" weight="semibold" />
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {children}
    </label>
  );
}
