import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
export interface AccordionProps extends Omit<ComponentPropsWithoutRef<typeof BaseAccordion.Root>, 'className'> {
    className?: string;
}
/** Vertically stacked collapsible sections. Children are `<AccordionItem>`. */
export declare function Accordion({ className, ...props }: AccordionProps): import('react').JSX.Element;
export interface AccordionItemProps extends Omit<ComponentPropsWithoutRef<typeof BaseAccordion.Item>, 'className' | 'title'> {
    title: ReactNode;
    className?: string;
    /** Heading level of the header. Default: 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
}
export declare function AccordionItem({ title, children, className, headingLevel, ...props }: AccordionItemProps): import('react').JSX.Element;
