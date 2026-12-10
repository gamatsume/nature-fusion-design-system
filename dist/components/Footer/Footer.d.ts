import { ReactElement, ReactNode } from 'react';
/** standard = container surface. ocean = the seabed: low, the logo, one line of links, the copyright (Footer.ocean.tsx). moss = one thin status row: logo, links, copyright (Footer.moss.tsx). mist = one row: name, up to 3 links, copyright (Footer.mist.tsx). */
export type FooterVariant = 'standard' | 'ocean' | 'moss' | 'mist';
/** Below 768px: columns = the link groups side by side as they fit (two at 390px). stack = one column. */
export type FooterCompactLayout = 'columns' | 'stack';
/** default = the usual spacing. airy = one step more inside and between the groups. */
export type FooterDensity = 'default' | 'airy';
/** none = still. bubbles = three outlined bubbles rise slowly at the end (motion.ambient); stopped under reduced motion or the page's motion pause. */
export type FooterAmbient = 'none' | 'bubbles';
declare module '../../themes/defineTheme' {
    interface ThemeComponentVariants {
        Footer: FooterVariant;
    }
}
export interface FooterLink {
    label: ReactNode;
    href: string;
    /** Router link, e.g. `<RouterLink to="/privacy" />`. */
    render?: ReactElement;
}
export interface FooterGroup {
    title: ReactNode;
    links: FooterLink[];
}
export interface FooterProps {
    /** Default: the theme's default (standard). */
    variant?: FooterVariant;
    logo?: ReactNode;
    /** Short text under the logo. ocean: not shown. */
    description?: ReactNode;
    /** Link groups. Rendered in a <nav>. ocean: one line of links (groups flattened, titles dropped). */
    groups?: FooterGroup[];
    /** Accessible name of the link <nav>. Default: フッター. */
    navigationLabel?: string;
    /** e.g. "© 2026 Example". */
    copyright?: ReactNode;
    /** Link groups below 768px. Default: columns. ocean: ignored. */
    compactLayout?: FooterCompactLayout;
    /** Default: default. ocean: ignored. */
    density?: FooterDensity;
    /** A large, faint name sunk to the bottom, cut by the bottom and end edges. true = the logo's text. Not read aloud. */
    wordmark?: ReactNode | boolean;
    /** Slow decoration in the background. Default: none. */
    ambient?: FooterAmbient;
    className?: string;
}
/** Site footer: logo, link groups, copyright. ocean: Footer.ocean.tsx. moss: Footer.moss.tsx. */
export declare function Footer(props: FooterProps): import('react').JSX.Element;
