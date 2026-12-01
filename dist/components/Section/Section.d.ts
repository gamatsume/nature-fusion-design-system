import { ReactNode } from 'react';
import { SectionHeadingProps } from '../SectionHeading';
export interface SectionProps extends Omit<SectionHeadingProps, 'id' | 'className'> {
    /** id of the section (target of in-page links / AnchorNav). The heading gets `${id}-title`. */
    id: string;
    /** Order mark before the rule (e.g. 01). Not read aloud. */
    number?: ReactNode;
    /** Space above and below the section: l or xl (--nf-space-*). Default: xl. */
    spacing?: 'l' | 'xl';
    /** Rule at the top of the section (after the number). Default: true. */
    rule?: boolean;
    children?: ReactNode;
    className?: string;
}
/**
 * Frame of one section of a long page: rule and number, the heading (SectionHeading), the body.
 * <section> named by its heading. Space: spacing above and below, s / m between the mark, the heading and the body.
 */
export declare function Section({ id, number, spacing, rule, children, className, ...heading }: SectionProps): import('react').JSX.Element;
