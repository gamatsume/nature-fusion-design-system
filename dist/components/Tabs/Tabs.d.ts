import { ReactNode } from 'react';
export interface TabItem {
    value: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Accessible name of the tab list. */
    'aria-label'?: string;
    className?: string;
}
/** Switches between panels of related content. */
export declare function Tabs({ items, value, defaultValue, onValueChange, className, ...rest }: TabsProps): import('react').JSX.Element;
