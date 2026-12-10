import { ReactElement, ReactNode } from 'react';
import { NavigationProps } from '../Navigation';
/** standard = surface bar. ocean = translucent bar overlapping the Hero below it. */
export type HeaderVariant = 'standard' | 'ocean';
/** responsive = navigation in the bar from pc (in the drawer when logo + navigation + actions do not fit one line), in a drawer below pc. always = menu button at every width, full-screen menu. */
export type HeaderMenu = 'responsive' | 'always';
/** label = icon + menuLabel. icon = the icon only (48 × 48px, corners from shape.menu-button, named by menuLabel / closeLabel). */
export type HeaderMenuButton = 'label' | 'icon';
/** outlined = a line around it. plain = no line or fill; only the state layer on hover / press. tonal = a light fill of the text color. */
export type HeaderMenuButtonVariant = 'outlined' | 'plain' | 'tonal';
declare module '../../themes/defineTheme' {
    interface ThemeComponentVariants {
        Header: HeaderVariant;
    }
}
export interface HeaderProps {
    /** Default: the theme's default (standard). */
    variant?: HeaderVariant;
    /** standard: the bar in the material (translucent, blurred, lit edge). ocean: always. Default: false. */
    material?: boolean;
    /** Site logo / name, usually a link to the top page. */
    logo: ReactNode;
    /** `<Navigation items={…} />`. responsive: in the bar from pc, in the drawer below pc or when the bar has no room for it. always: in the full-screen menu. */
    navigation?: ReactElement<NavigationProps>;
    /** Where the navigation goes. Default: responsive. */
    menu?: HeaderMenu;
    /** Menu and close buttons: icon + label, or the icon only. Default: label. */
    menuButton?: HeaderMenuButton;
    /** Line and fill of the menu and close buttons. plain + icon: the icon lines up with the content edge. Default: outlined. */
    menuButtonVariant?: HeaderMenuButtonVariant;
    /** Extra controls at the end of the bar (search, language). */
    actions?: ReactNode;
    /** Controls at the end of the drawer / full-screen menu, e.g. a CTA button. Activating one closes the menu. */
    drawerActions?: ReactNode;
    /** Skip link target, e.g. "#main". */
    skipTo?: string;
    skipLabel?: string;
    menuLabel?: string;
    /** Label of the close button (drawer and full-screen menu). Default: 閉じる. */
    closeLabel?: string;
    className?: string;
    /** Class on the drawer / full-screen menu. It opens in a portal outside the header, so the header's className does not reach it. */
    menuClassName?: string;
}
/** Site header: logo + navigation. The navigation moves into a drawer below pc or when it does not fit the bar, or into a full-screen menu (menu="always"). */
export declare function Header({ variant, material, logo, navigation, menu, menuButton, menuButtonVariant, actions, drawerActions, skipTo, skipLabel, menuLabel, closeLabel, className, menuClassName, }: HeaderProps): import('react').JSX.Element;
