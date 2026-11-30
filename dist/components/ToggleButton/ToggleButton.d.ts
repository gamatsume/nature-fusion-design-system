import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { ComponentProps } from 'react';
import { ButtonSize } from '../Button';
export interface ToggleButtonProps<Value extends string = string> extends Omit<ComponentProps<typeof Toggle<Value>>, 'className'> {
    className?: string;
    /** Default: the theme's Button size (m). */
    size?: ButtonSize;
}
/** On / off button (aria-pressed) on Base UI Toggle. Looks like a secondary Button; on = accent tint. Keep the label the same in both states. */
export declare function ToggleButton<Value extends string = string>({ size, className, ...props }: ToggleButtonProps<Value>): import('react').JSX.Element;
export interface ToggleButtonGroupProps<Value extends string = string> extends Omit<ComponentProps<typeof ToggleGroup<Value>>, 'className'> {
    className?: string;
    /** Accessible name of the group (role="group"). */
    'aria-label'?: string;
}
/** Row of ToggleButtons (Base UI ToggleGroup): one pressed (default) or several (multiple). Arrow keys move between them. */
export declare function ToggleButtonGroup<Value extends string = string>({ className, ...props }: ToggleButtonGroupProps<Value>): import('react').JSX.Element;
