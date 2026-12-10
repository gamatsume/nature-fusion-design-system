import { HeaderProps } from './Header';
/**
 * Header, variant="moss" (the Moss default): one low row of logo, navigation and actions.
 * Height = --nf-size-control-m + --nf-space-component-s above and below (44px in Moss). The navigation stays in the
 * row and scrolls sideways when it does not fit; there is no drawer and no full-screen menu, so `menu`, `menuButton`,
 * `menuButtonVariant`, `drawerActions`, `menuLabel`, `closeLabel` and `menuClassName` are not used. `material` is.
 * Built for Moss; its look in other Themes is not guaranteed.
 */
export declare function HeaderMoss({ material, logo, navigation, actions, skipTo, skipLabel, className }: HeaderProps): import('react').JSX.Element;
