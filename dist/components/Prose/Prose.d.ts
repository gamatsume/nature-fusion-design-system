import { ReactNode } from 'react';
export interface ProseProps {
    /** Rendered HTML (e.g. Markdown output). */
    children: ReactNode;
    className?: string;
}
/** Body text styles for rendered Markdown / HTML: headings, lists, links, code, quotes, tables. Same as class .nf-prose. */
export declare function Prose({ children, className }: ProseProps): import('react').JSX.Element;
