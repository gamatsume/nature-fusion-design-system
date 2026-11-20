import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentPropsWithoutRef } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 's' | 'm';

export interface ButtonProps extends ComponentPropsWithoutRef<typeof BaseButton> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Accessible button built on Base UI.
 * Keyboard / focus / disabled handling comes from Base UI; visuals come from NF tokens.
 */
export function Button({ variant = 'primary', size = 'm', className, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={['nf-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
    />
  );
}
