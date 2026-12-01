import { ReactNode } from 'react';
export interface AnchorNavItem {
    /** id of the section (or heading) the link points to. */
    id: string;
    label: ReactNode;
    /** 3 = indented under the item before it (vertical only). Default: 2. */
    level?: 2 | 3;
}
export interface AnchorNavProps {
    items: readonly AnchorNavItem[];
    /** Name of the navigation (aria-label). Default: このページの目次. */
    label?: string;
    /** Visible title above the vertical list. */
    title?: ReactNode;
    /** auto = horizontal under 1024px, vertical from 1024px. Default: auto. */
    orientation?: 'auto' | 'vertical' | 'horizontal';
    /** Stick to the top while the page scrolls (offset: --nf-anchor-nav-top). Default: true. */
    sticky?: boolean;
    /** Line that decides the current section, as a fraction of the viewport height. Default: 0.25. */
    line?: number;
    /** Called when the current section changes. */
    onCurrentChange?: (id: string | undefined) => void;
    className?: string;
}
/**
 * In-page contents: links to the sections of the page, the current one marked (aria-current="location").
 * Moves with the anchor motion (smooth scroll, landing on the heading), focus goes to the heading.
 */
export declare function AnchorNav({ items, label, title, orientation, sticky, line, onCurrentChange, className, }: AnchorNavProps): import('react').JSX.Element;
