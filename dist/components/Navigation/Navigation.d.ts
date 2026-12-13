import { ReactElement, ReactNode } from 'react';
export interface NavigationItem {
    label: ReactNode;
    href: string;
    /** Current page (true = aria-current="page"), or "location" = the section in view on a one-page site. */
    current?: boolean | 'location';
    /** Router link, e.g. `<RouterLink to="/about" />`. */
    render?: ReactElement;
    /** Child pages (one level). Drawer / full-screen menu: an indented list under this item. Bar: not shown (this item only). A current child marks this item too (aria-current="true"). */
    items?: NavigationItem[];
}
export interface NavigationProps {
    items: NavigationItem[];
    /** Accessible name of the <nav>. Default: メイン. */
    'aria-label'?: string;
    className?: string;
}
/** Where a Navigation is placed (set by Header). */
export declare const NavigationPlacementContext: import('react').Context<{
    placement: "bar" | "drawer";
    onNavigate?: () => void;
}>;
/** List of page links. Horizontal in a header bar, vertical in the drawer. Child items: an indented list in the drawer, not shown in the bar. */
export declare function Navigation({ items, className, 'aria-label': label }: NavigationProps): import('react').JSX.Element;
