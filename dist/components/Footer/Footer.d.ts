import { ReactElement, ReactNode } from 'react';
/** standard = container surface. ocean = deep seabed with a wave edge. */
export type FooterVariant = 'standard' | 'ocean';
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
    /** Short text under the logo. */
    description?: ReactNode;
    /** Link groups. Rendered in a <nav>. */
    groups?: FooterGroup[];
    /** Accessible name of the link <nav>. Default: フッター. */
    navigationLabel?: string;
    /** e.g. "© 2026 Example". */
    copyright?: ReactNode;
    className?: string;
}
/** Site footer: logo, link groups, copyright. */
export declare function Footer({ variant, logo, description, groups, navigationLabel, copyright, className }: FooterProps): import('react').JSX.Element;
