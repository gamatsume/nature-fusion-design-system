import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className' | 'children'> {
    children?: ReactNode;
    className?: string;
}
/** Checkbox with label. Supports `indeterminate`. */
export declare function Checkbox({ children, className, ...props }: CheckboxProps): import('react').JSX.Element;
