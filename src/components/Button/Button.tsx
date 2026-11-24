import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../_shared/cx';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 's' | 'm';

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<typeof BaseButton>, 'className'> {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** Button built on Base UI. */
export function Button({ variant = 'primary', size = 'm', className, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={cx('nf-button', className)}
      data-variant={variant}
      data-size={size}
    />
  );
}
