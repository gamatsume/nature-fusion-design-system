import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Input } from '@base-ui/react/input';
export interface TextFieldProps extends Omit<ComponentPropsWithoutRef<typeof Input>, 'className'> {
    label: ReactNode;
    description?: ReactNode;
    /** Error message. Setting it marks the field invalid. */
    error?: ReactNode;
    className?: string;
}
/** Single-line text input with label, description and error message. */
export declare function TextField({ label, description, error, className, required, disabled, ...inputProps }: TextFieldProps): import('react').JSX.Element;
