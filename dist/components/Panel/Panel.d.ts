import { ReactNode } from 'react';
export type PanelEmphasis = 'primary' | 'default' | 'quiet';
export interface PanelProps {
    title: ReactNode;
    /** Heading level of the title. Default: 2. */
    headingLevel?: 2 | 3 | 4;
    /** Next to the title: count, date range … */
    meta?: ReactNode;
    /** Right end of the heading row: Pager, links, small buttons. */
    actions?: ReactNode;
    /**
     * primary: the one thing to see first (accent line, larger title).
     * default: framed. quiet: no frame, smaller title (reference, quotes).
     */
    emphasis?: PanelEmphasis;
    /** Shown instead of the body when children is empty (null, false, []). Text (string / number) is wrapped in EmptyState; anything else is shown as is. */
    empty?: ReactNode;
    /** inline (default): the empty message joins the heading row; the panel is one line tall. block: in the body. */
    emptyLayout?: 'inline' | 'block';
    /** Under the body: source, last update, "more" link. */
    footer?: ReactNode;
    children?: ReactNode;
    id?: string;
    className?: string;
}
/** Dashboard card: heading, actions, body, footer. */
export declare function Panel({ title, headingLevel, meta, actions, emphasis, empty, emptyLayout, footer, children, id, className, }: PanelProps): import('react').JSX.Element;
