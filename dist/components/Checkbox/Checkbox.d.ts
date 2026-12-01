import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className' | 'children'> {
    children?: ReactNode;
    /** Help text under the label. Linked with aria-describedby. Passing it wraps the checkbox in a field. */
    description?: ReactNode;
    /**
     * Error message. Setting it marks the checkbox invalid.
     * Passing the prop at all (even undefined) wraps the checkbox in a field, so the layout does not change when the error appears.
     */
    error?: ReactNode;
    /** Class of the label (as before). */
    className?: string;
    /** Class of the field wrapper (only with description / error). */
    fieldClassName?: string;
}
/** Checkbox with label. Supports `indeterminate`. With `description` / `error`: a field with the text under the label. */
export declare function Checkbox(allProps: CheckboxProps): import('react').JSX.Element;
