import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import '../_shared/fill.css';
import '../_shared/focus.css';
import './Radio.css';

export interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<typeof BaseRadioGroup>, 'className'> {
  label: ReactNode;
  className?: string;
}

/** Group of radio buttons. Children are `<Radio>`. */
export function RadioGroup({ label, className, children, ...props }: RadioGroupProps) {
  const labelId = useId();
  return (
    <div className={cx('nf-field', 'nf-radio-group', className)}>
      <div id={labelId} className="nf-field__label">{label}</div>
      <BaseRadioGroup aria-labelledby={labelId} className="nf-radio-group__items" {...props}>
        {children}
      </BaseRadioGroup>
    </div>
  );
}

export interface RadioProps extends Omit<ComponentPropsWithoutRef<typeof BaseRadio.Root>, 'className' | 'children'> {
  children?: ReactNode;
  className?: string;
}

export function Radio({ children, className, ...props }: RadioProps) {
  return (
    <label className={cx('nf-radio', className)}>
      <BaseRadio.Root className="nf-radio__circle" {...props}>
        <BaseRadio.Indicator className="nf-radio__dot" />
      </BaseRadio.Root>
      {children}
    </label>
  );
}
