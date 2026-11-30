import { ReactNode } from 'react';
export interface SelectItem {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface SelectProps {
    label: ReactNode;
    items: SelectItem[];
    placeholder?: string;
    /** Error message. Setting it marks the field invalid. */
    error?: ReactNode;
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}
/** Dropdown for choosing one value from a list. Required / error messages show under the field. */
export declare function Select({ label, items, placeholder, error, onValueChange, className, ...rootProps }: SelectProps): import('react').JSX.Element;
