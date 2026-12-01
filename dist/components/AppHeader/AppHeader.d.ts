import { ReactElement, ReactNode } from 'react';
export interface AppHeaderProps {
    /** App / page title. */
    title: ReactNode;
    /** Under the title: today's date, last update … */
    subtitle?: ReactNode;
    /** Heading level of the title. Default: 1. */
    headingLevel?: 1 | 2;
    /** Navigation links (AppHeaderLink). Wrapped in <nav aria-label={navLabel}>. */
    nav?: ReactNode;
    /** Name of the navigation landmark. Default: メイン. */
    navLabel?: string;
    /** Right end: ModeToggle, refresh, theme switch … */
    tools?: ReactNode;
    /** Stays at the top while scrolling. */
    sticky?: boolean;
    /** With sticky: the bar in the material (translucent, blurred, lit edge). Default: false (opaque). */
    material?: boolean;
    className?: string;
}
/** Thin header for dashboards: title, navigation, tools. Width follows the grid (max-width + margin). */
export declare function AppHeader({ title, subtitle, headingLevel, nav, navLabel, tools, sticky, material, className }: AppHeaderProps): import('react').JSX.Element;
export interface AppHeaderLinkProps {
    href?: string;
    /** Router link, e.g. `<NextLink href="/subs" />`. */
    render?: ReactElement;
    /** Current page (true = aria-current="page"), or 'location' for the section in view on a one-page app. */
    current?: boolean | 'page' | 'location';
    children: ReactNode;
}
/** Link in AppHeader's nav. */
export declare function AppHeaderLink({ href, render, current, children }: AppHeaderLinkProps): import('react').JSX.Element;
