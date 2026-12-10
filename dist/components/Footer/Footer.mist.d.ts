import { ReactNode } from 'react';
import { FooterGroup } from './Footer';
export interface FooterMistProps {
    logo?: ReactNode;
    /** The links of every group, in order, without the group titles. Up to three. */
    groups?: FooterGroup[];
    navigationLabel: string;
    copyright?: ReactNode;
    className?: string;
}
/** Links shown in the row. */
export declare const FOOTER_MIST_MAX_LINKS = 3;
export declare function FooterMist({ logo, groups, navigationLabel, copyright, className }: FooterMistProps): import('react').JSX.Element;
