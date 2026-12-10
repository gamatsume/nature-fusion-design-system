import { ReactElement, ReactNode, RefObject } from 'react';
import { HeaderMenu } from './Header';
interface MistParts {
    menu: HeaderMenu;
    actions?: ReactNode;
    drawerActions?: ReactNode;
    navigation?: ReactElement;
}
/** mist: the menu at every width, actions into the menu. Other variants: unchanged. Not a hook (no state). */
export declare function mistHeaderProps(variant: string, parts: MistParts): Omit<MistParts, 'navigation'>;
/**
 * mist: sets data-scrolled (the page has moved under the bar) and data-away (scrolled down: the bar withdraws) on the
 * header. Near the top, scrolling up, or keyboard focus (:focus-visible) inside the header: back. Always called; does
 * nothing for other variants.
 */
export declare function useMistHeader(ref: RefObject<HTMLElement | null>, active: boolean): void;
export {};
