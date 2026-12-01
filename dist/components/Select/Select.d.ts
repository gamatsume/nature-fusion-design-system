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
    /** Help text under the field. Linked with aria-describedby. */
    description?: ReactNode;
    /** id of the trigger (the target of an ErrorSummary link). */
    id?: string;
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
export declare function Select({ label, items, placeholder, description, id, error, onValueChange, className, ...rootProps }: SelectProps): import('react').JSX.Element;
