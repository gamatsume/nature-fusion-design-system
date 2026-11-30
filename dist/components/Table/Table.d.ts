import { ReactNode } from 'react';
export interface TableProps {
    /** Table name (<caption>). */
    caption: ReactNode;
    /** Hide the caption visually (kept for screen readers). */
    hideCaption?: boolean;
    /** Header row stays while the body scrolls. Needs maxHeight. */
    stickyHeader?: boolean;
    /** Max height of the scroll area (CSS length), e.g. 20rem. */
    maxHeight?: string;
    /** Alternate row shading. */
    zebra?: boolean;
    /** Full width of the container. Default: true. */
    fullWidth?: boolean;
    /** <thead> / <tbody> / <tfoot>. Cells: data-numeric (right, tabular figures), data-width="fit" (as narrow as the content). */
    children: ReactNode;
    className?: string;
}
/** Data table. Scrolls sideways (and down with maxHeight) inside its own region. */
export declare function Table({ caption, hideCaption, stickyHeader, maxHeight, zebra, fullWidth, children, className }: TableProps): import('react').JSX.Element;
