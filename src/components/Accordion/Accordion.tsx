import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { cx } from '../_shared/cx';
import { ChevronDownIcon } from '../../icons';
import './Accordion.css';

export interface AccordionProps extends Omit<ComponentPropsWithoutRef<typeof BaseAccordion.Root>, 'className'> {
  className?: string;
}

/** Vertically stacked collapsible sections. Children are `<AccordionItem>`. */
export function Accordion({ className, ...props }: AccordionProps) {
  return <BaseAccordion.Root className={cx('nf-accordion', className)} {...props} />;
}

export interface AccordionItemProps extends Omit<ComponentPropsWithoutRef<typeof BaseAccordion.Item>, 'className' | 'title'> {
  title: ReactNode;
  className?: string;
  /** Heading level of the header. Default: 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function AccordionItem({ title, children, className, headingLevel = 3, ...props }: AccordionItemProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <BaseAccordion.Item className={cx('nf-accordion__item', className)} {...props}>
      <BaseAccordion.Header className="nf-accordion__header" render={<Heading />}>
        <BaseAccordion.Trigger className="nf-accordion__trigger">
          <span>{title}</span>
          <ChevronDownIcon className="nf-accordion__icon" />
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="nf-accordion__panel">
        <div className="nf-accordion__content">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}
