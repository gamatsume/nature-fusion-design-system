import { ReactElement, ReactNode } from 'react';
export interface NavRailItem {
    label: ReactNode;
    href: string;
    /** Icon before the label (above it below 1280px). Not read aloud. */
    icon?: ReactNode;
    /** Count after the label (from 1280px; below 1280px at the top right of the icon), e.g. 3. Shown as is; read as badgeLabel when given. */
    badge?: ReactNode;
    /** Words read for the badge, e.g. "未読3件". Default: the badge itself. */
    badgeLabel?: string;
    /** Current page (true = aria-current="page"), or "location" = the section in view on a one-page app. */
    current?: boolean | 'page' | 'location';
    /** Router link, e.g. `<RouterLink to="/subs" />`. */
    render?: ReactElement;
}
export interface NavRailProps {
    /** Up to 5 below 768px (the bottom bar shares the width between them). */
    items: NavRailItem[];
    /** Accessible name of the <nav>. Default: メイン. */
    'aria-label'?: string;
    className?: string;
}
/** Moss only. Vertical rail from 768px, a bar along the bottom below it. Place it in AppShell's `nav`. */
export declare function NavRail({ items, className, 'aria-label': label }: NavRailProps): import('react').JSX.Element;
