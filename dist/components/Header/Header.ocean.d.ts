import { HeaderProps } from './Header';
/**
 * Header of the Ocean Theme (variant="ocean"): the water's surface over the page.
 * No surface, no line: a scrim fading downward. Lower than the standard bar. Logo and the menu button only;
 * the navigation is always in the full-screen menu. Hides while scrolling down (diving), comes back on the way up
 * (surfacing), on focus inside it, and while the menu is open. Ignores menu, material and actions. `surface` other than default removes the scrim and the ground below the first screen (Header.css).
 */
export declare function HeaderOcean({ surface, logo, navigation, menuButton, menuButtonVariant, drawerActions, skipTo, skipLabel, menuLabel, closeLabel, className, menuClassName, }: HeaderProps): import('react').JSX.Element;
