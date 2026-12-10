import { ReactNode } from 'react';
import { Rhythm } from '../_shared/rhythm';
import { SectionHeadingProps } from '../SectionHeading';
export interface SectionProps extends Omit<SectionHeadingProps, 'id' | 'className'> {
    /** id of the section (target of in-page links / AnchorNav). The heading gets `${id}-title`. */
    id: string;
    /** Order mark before the rule (e.g. 01). Not read aloud. */
    number?: ReactNode;
    /** Space above and below the section: l or xl (--nf-space-*). Default: xl. */
    spacing?: 'l' | 'xl';
    /** The relation of the body's children to each other (--nf-rhythm-*): they are stacked apart by it. Unset: the body is a plain block. */
    gap?: Rhythm;
    /** Rule at the top of the section (after the number). Default: true. */
    rule?: boolean;
    children?: ReactNode;
    className?: string;
}
/**
 * Frame of one section of a long page: rule and number, the heading (SectionHeading), the body.
 * <section> named by its heading. Space: spacing above and below, s / m between the mark, the heading and the body.
 */
export declare function Section({ id, number, spacing, gap, rule, children, className, ...heading }: SectionProps): import('react').JSX.Element;
