'use client';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import '../_shared/focus.css';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 's' | 'm';

declare module '../../themes/defineTheme' {
  interface ThemeComponentVariants {
    /** Default size. */
    Button: ButtonSize;
  }
}

export interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
  className?: string;
  variant?: ButtonVariant;
  /** Default: the theme's default (m). */
  size?: ButtonSize;
}

/** Button built on Base UI. */
export function Button({ variant = 'primary', size, className, ...props }: ButtonProps) {
  const resolvedSize = useThemeVariant('Button', size, 'm');
  return (
    <BaseButton
      {...props}
      className={cx('nf-button', className)}
      data-variant={variant}
      data-size={resolvedSize}
    />
  );
}
