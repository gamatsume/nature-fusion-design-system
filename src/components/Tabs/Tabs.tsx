'use client';
import { createContext, useContext, type ReactNode } from 'react';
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

/** True inside a TabsRoot: TabsList then joins it instead of making its own root. */
const InRoot = createContext(false);

export interface TabsRootProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  children?: ReactNode;
}

/** Holds a TabsList and TabsPanels placed anywhere inside it (e.g. the list in a header, the panels below). */
export function TabsRoot({ value, defaultValue, onValueChange, className, children }: TabsRootProps) {
  return (
    <BaseTabs.Root
      className={cx('nf-tabs', className)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v as string)}
    >
      <InRoot.Provider value>{children}</InRoot.Provider>
    </BaseTabs.Root>
  );
}

export interface TabsListItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface TabsListProps {
  items: TabsListItem[];
  /** Standalone only (inside TabsRoot, the root holds the value). */
  value?: string;
  /** Standalone only. Default: the first item. */
  defaultValue?: string;
  /** Standalone only. */
  onValueChange?: (value: string) => void;
  /** Standalone only: id of the content this list switches (aria-controls). */
  controls?: string;
  /** Accessible name of the tab list. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
}

/**
 * The row of tabs alone. Inside TabsRoot it drives the TabsPanels; standalone it switches content
 * outside it (a view, a filter) through value / onValueChange.
 */
export function TabsList({
  items,
  value,
  defaultValue = items[0]?.value,
  onValueChange,
  controls,
  className,
  ...aria
}: TabsListProps) {
  const inRoot = useContext(InRoot);
  const list = (
    <BaseTabs.List className={cx('nf-tabs__list', className)} {...aria}>
      {items.map((t) => (
        <BaseTabs.Tab
          key={t.value}
          value={t.value}
          disabled={t.disabled}
          className="nf-tabs__tab"
          {...(!inRoot && controls ? { 'aria-controls': controls } : null)}
        >
          {t.label}
        </BaseTabs.Tab>
      ))}
      <BaseTabs.Indicator className="nf-tabs__indicator" />
    </BaseTabs.List>
  );
  if (inRoot) return list;
  return (
    <BaseTabs.Root
      className="nf-tabs"
      data-standalone=""
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(v) => onValueChange?.(v as string)}
    >
      {list}
    </BaseTabs.Root>
  );
}

export interface TabsPanelProps {
  /** The tab it belongs to. */
  value: string;
  /** Keep the content in the DOM while hidden. Default: false. */
  keepMounted?: boolean;
  /** false: no side padding (the text lines up with a heading above). Default: true. */
  inset?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Content of one tab. Inside TabsRoot. */
export function TabsPanel({ value, keepMounted, inset = true, className, children }: TabsPanelProps) {
  return (
    <BaseTabs.Panel
      value={value}
      keepMounted={keepMounted}
      className={cx('nf-tabs__panel', className)}
      data-inset={inset ? undefined : 'false'}
    >
      {children}
    </BaseTabs.Panel>
  );
}
