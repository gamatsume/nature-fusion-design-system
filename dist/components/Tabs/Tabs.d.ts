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
export interface TabsRootProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
    children?: ReactNode;
}
/** Holds a TabsList and TabsPanels placed anywhere inside it (e.g. the list in a header, the panels below). */
export declare function TabsRoot({ value, defaultValue, onValueChange, className, children }: TabsRootProps): import('react').JSX.Element;
export interface TabsListItem {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
export interface TabsListProps {
    items: TabsListItem[];
    /** Standalone only (inside TabsRoot, the root holds the value). */
    value?: string;
    /** Standalone only. Default: the first item. */
    defaultValue?: string;
    /** Standalone only. */
    onValueChange?: (value: string) => void;
    /** Standalone only: id of the content this list switches (aria-controls). */
    controls?: string;
    /** Accessible name of the tab list. */
    'aria-label'?: string;
    'aria-labelledby'?: string;
    className?: string;
}
/**
 * The row of tabs alone. Inside TabsRoot it drives the TabsPanels; standalone it switches content
 * outside it (a view, a filter) through value / onValueChange.
 */
export declare function TabsList({ items, value, defaultValue, onValueChange, controls, className, ...aria }: TabsListProps): import('react').JSX.Element;
export interface TabsPanelProps {
    /** The tab it belongs to. */
    value: string;
    /** Keep the content in the DOM while hidden. Default: false. */
    keepMounted?: boolean;
    /** false: no side padding (the text lines up with a heading above). Default: true. */
    inset?: boolean;
    className?: string;
    children?: ReactNode;
}
/** Content of one tab. Inside TabsRoot. */
export declare function TabsPanel({ value, keepMounted, inset, className, children }: TabsPanelProps): import('react').JSX.Element;
