import { ReactElement, ReactNode } from 'react';
import { NavigationProps } from '../Navigation';
/** standard = surface bar. ocean = translucent bar overlapping the Hero below it. */
export type HeaderVariant = 'standard' | 'ocean';
/** responsive = navigation in the bar from pc, in a drawer below it. always = menu button at every width, full-screen menu. */
export type HeaderMenu = 'responsive' | 'always';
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
    /** `<Navigation items={…} />`. responsive: in the bar from pc, in the drawer below it. always: in the full-screen menu. */
    navigation?: ReactElement<NavigationProps>;
    /** Where the navigation goes. Default: responsive. */
    menu?: HeaderMenu;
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
}
/** Site header: logo + navigation. The navigation moves into a drawer below pc, or into a full-screen menu (menu="always"). */
export declare function Header({ variant, material, logo, navigation, menu, actions, drawerActions, skipTo, skipLabel, menuLabel, closeLabel, className, }: HeaderProps): import('react').JSX.Element;
