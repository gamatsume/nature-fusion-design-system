import { ReactNode } from 'react';
export interface SectionHeadingProps {
    /** Heading text. */
    title: ReactNode;
    /** Short label above the title. */
    eyebrow?: ReactNode;
    /** Sentence under the title. */
    lead?: ReactNode;
    /** Links / buttons at the end of the row (e.g. すべて見る). */
    actions?: ReactNode;
    /** Heading level. Default: 2. */
    level?: 2 | 3 | 4;
    /** id of the heading element (for aria-labelledby / #links). */
    id?: string;
    className?: string;
}
/** Heading of a page section: eyebrow, title, lead; actions at the end of the row. */
export declare function SectionHeading({ title, eyebrow, lead, actions, level, id, className }: SectionHeadingProps): import('react').JSX.Element;
