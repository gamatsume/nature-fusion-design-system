import { Button as BaseButton } from '@base-ui/react/button';
import { ComponentProps } from 'react';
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
export declare function Button({ variant, size, className, ...props }: ButtonProps): import('react').JSX.Element;
