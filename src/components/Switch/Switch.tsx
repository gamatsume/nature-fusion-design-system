'use client';
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { cx } from '../_shared/cx';
import '../_shared/fill.css';
import '../_shared/focus.css';
import './Switch.css';

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<typeof BaseSwitch.Root>, 'className' | 'children'> {
  /** Label: what the switch turns on. Required. */
  children: ReactNode;
  /** Supplementary text under the label. Linked with aria-describedby. */
  description?: ReactNode;
  /** Side of the switch. 'end' = label first, switch at the row's end (settings lists). @default 'start' */
  placement?: 'start' | 'end';
  className?: string;
}

/** On / off for a setting that applies at once. Built on Base UI Switch. */
export function Switch({ children, description, placement = 'start', className, ...props }: SwitchProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = description ? `${id}-description` : undefined;
  return (
    <label className={cx('nf-switch', className)} data-placement={placement}>
      <BaseSwitch.Root
        className="nf-switch__track"
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        {...props}
      >
        <BaseSwitch.Thumb className="nf-switch__thumb" />
      </BaseSwitch.Root>
      <span className="nf-switch__text">
        <span className="nf-switch__label" id={labelId}>{children}</span>
        {description && <span className="nf-switch__description" id={descriptionId}>{description}</span>}
      </span>
    </label>
  );
}
