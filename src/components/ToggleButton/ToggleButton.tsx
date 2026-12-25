'use client';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import type { ComponentProps } from 'react';
import { useThemeVariant } from '../../themes/NatureTheme';
import { cx } from '../_shared/cx';
import type { ButtonSize } from '../Button';
import '../Button/Button.css';
import '../_shared/fill.css';
import '../_shared/focus.css';
import './ToggleButton.css';

export interface ToggleButtonProps<Value extends string = string> extends Omit<ComponentProps<typeof Toggle<Value>>, 'className'> {
  className?: string;
  /** Default: the theme's Button size (m). */
  size?: ButtonSize;
}

/** On / off button (aria-pressed) on Base UI Toggle. Looks like a secondary Button; on = accent tint. Keep the label the same in both states. */
export function ToggleButton<Value extends string = string>({ size, className, ...props }: ToggleButtonProps<Value>) {
  const resolvedSize = useThemeVariant('Button', size, 'm');
  return <Toggle<Value> {...props} className={cx('nf-button nf-toggle-button', className)} data-variant="secondary" data-size={resolvedSize} />;
}

export interface ToggleButtonGroupProps<Value extends string = string> extends Omit<ComponentProps<typeof ToggleGroup<Value>>, 'className'> {
  className?: string;
  /** Accessible name of the group (role="group"). */
  'aria-label'?: string;
}

/** Row of ToggleButtons (Base UI ToggleGroup): one pressed (default) or several (multiple). Arrow keys move between them. */
export function ToggleButtonGroup<Value extends string = string>({ className, ...props }: ToggleButtonGroupProps<Value>) {
  return <ToggleGroup<Value> {...props} className={cx('nf-toggle-button-group', className)} />;
}
