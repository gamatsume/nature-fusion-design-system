import { ReactElement, ReactNode } from 'react';
import { NavigationProps } from '../Navigation';
/** standard = surface bar. ocean = the water's surface: no surface, lower, over the page, hides while diving (Header.ocean.tsx). moss = one low row (logo, navigation, actions; no drawer or menu; Header.moss.tsx). mist = the logo and the menu button only, no line or ground; moves up on scrolling down (Header.mist.ts). */
export type HeaderVariant = 'standard' | 'ocean' | 'moss' | 'mist';
/** responsive = navigation in the bar from pc (in the drawer when logo + navigation + actions do not fit one line), in a drawer below pc. always = menu button at every width, full-screen menu. both = as responsive, plus the menu button at every width: from pc too, beside the navigation, it opens the same drawer. */
export type HeaderMenu = 'responsive' | 'always' | 'both';
/** The menu button's icon. lines = the three lines (MenuIcon). horizon = two long thin lines, the lower one shorter; on hover / focus they trade lengths. Its close button is a thin cross of the same line. */
export type HeaderMenuIcon = 'lines' | 'horizon';
/** label = icon + menuLabel. icon = the icon only (48 × 48px, corners from shape.menu-button, named by menuLabel / closeLabel). */
export type HeaderMenuButton = 'label' | 'icon';
/** outlined = a line around it. plain = no line or fill; only the state layer on hover / press. tonal = a light fill of the text color. */
export type HeaderMenuButtonVariant = 'outlined' | 'plain' | 'tonal';
/** default = the variant's own ground. transparent = no ground, blur, edge line or shadow. veil = transparent, plus (scrolling down) a ground of the surface color laid from the top, fading to transparent below the bar. */
export type HeaderSurface = 'default' | 'transparent' | 'veil';
declare module '../../themes/defineTheme' {
    interface ThemeComponentVariants {
        Header: HeaderVariant;
    }
}
export interface HeaderProps {
    /** Default: the theme's default (standard). */
    variant?: HeaderVariant;
    /** standard: the bar in the material (translucent, blurred, lit edge). ocean: ignored. Ignored when `surface` is not default. Default: false. */
    material?: boolean;
    /** The bar's ground. standard and ocean only (moss, mist: ignored). veil needs scroll-linked animation (`animation-timeline`); elsewhere it stays transparent. Default: default. */
    surface?: HeaderSurface;
    /** Site logo / name, usually a link to the top page. */
    logo: ReactNode;
    /** `<Navigation items={…} />`. responsive: in the bar from pc, in the drawer below pc or when the bar has no room for it. always: in the full-screen menu. */
    navigation?: ReactElement<NavigationProps>;
    /** Where the navigation goes. Default: responsive. ocean: ignored (always the full-screen menu). */
    menu?: HeaderMenu;
    /** The menu button's icon (and the close button's). Default: lines. ocean, moss: ignored. */
    menuIcon?: HeaderMenuIcon;
    /** Menu and close buttons: icon + label, or the icon only. Default: label. */
    menuButton?: HeaderMenuButton;
    /** Line and fill of the menu and close buttons. plain + icon: the icon lines up with the content edge. Default: outlined. */
    menuButtonVariant?: HeaderMenuButtonVariant;
    /** Extra controls at the end of the bar (search, language). ocean: not shown (put them in drawerActions). */
    actions?: ReactNode;
    /** Controls at the end of the drawer / full-screen menu, e.g. a CTA button. Activating one closes the menu; a setting (Switch, checkbox, radio, select) keeps it open. */
    drawerActions?: ReactNode;
    /** Skip link target: "#" and the id of the main content, e.g. "#main". Without "#" ("main") the link opens another page. */
    skipTo?: string;
    skipLabel?: string;
    menuLabel?: string;
    /** Label of the close button (drawer and full-screen menu). Default: 閉じる. */
    closeLabel?: string;
    className?: string;
    /** Class on the drawer / full-screen menu. It opens in a portal outside the header, so the header's className does not reach it. */
    menuClassName?: string;
}
/** Site header: logo + navigation. The navigation moves into a drawer below pc or when it does not fit the bar, or into a full-screen menu (menu="always"). ocean: Header.ocean.tsx. moss: Header.moss.tsx. */
export declare function Header(props: HeaderProps): import('react').JSX.Element;
