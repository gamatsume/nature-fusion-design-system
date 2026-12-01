import { ReactElement, ReactNode } from 'react';
import { NavigationProps } from '../Navigation';
/** standard = surface bar. ocean = translucent bar overlapping the Hero below it. */
export type HeaderVariant = 'standard' | 'ocean';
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
    /** `<Navigation items={…} />`. pc: in the bar. SP / tablet: in the drawer. */
    navigation?: ReactElement<NavigationProps>;
    /** Extra controls at the end of the bar (search, language). */
    actions?: ReactNode;
    /** Controls at the end of the drawer (below pc), e.g. a CTA button. Activating one closes the drawer. */
    drawerActions?: ReactNode;
    /** Skip link target, e.g. "#main". */
    skipTo?: string;
    skipLabel?: string;
    menuLabel?: string;
    className?: string;
}
/** Site header: logo + navigation. Below pc the navigation moves into a drawer (Dialog). */
export declare function Header({ variant, material, logo, navigation, actions, drawerActions, skipTo, skipLabel, menuLabel, className, }: HeaderProps): import('react').JSX.Element;
