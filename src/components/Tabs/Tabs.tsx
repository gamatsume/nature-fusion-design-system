import type { ReactNode } from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cx } from '../_shared/cx';
import './Tabs.css';

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name of the tab list. */
  'aria-label'?: string;
  className?: string;
}

/** Switches between panels of related content. */
export function Tabs({ items, value, defaultValue = items[0]?.value, onValueChange, className, ...rest }: TabsProps) {
  return (
    <BaseTabs.Root
      className={cx('nf-tabs', className)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v as string)}
    >
      <BaseTabs.List className="nf-tabs__list" aria-label={rest['aria-label']}>
        {items.map((t) => (
          <BaseTabs.Tab key={t.value} value={t.value} disabled={t.disabled} className="nf-tabs__tab">
            {t.label}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className="nf-tabs__indicator" />
      </BaseTabs.List>
      {items.map((t) => (
        <BaseTabs.Panel key={t.value} value={t.value} className="nf-tabs__panel">
          {t.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
