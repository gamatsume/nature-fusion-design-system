'use client';
import { createContext, useContext, type ReactElement, type ReactNode } from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { cx } from '../_shared/cx';
import { usePortalScope } from '../_shared/usePortalScope';
import './Tooltip.css';

/** Wait before a tooltip opens on hover (ms). Focus opens it at once. */
export const TOOLTIP_DELAY = 500;

/** true inside a TooltipGroup: the group's delay applies. */
const InGroupContext = createContext(false);

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  /** Hint text. Supplementary only: the trigger keeps its own accessible name. */
  content: ReactNode;
  /** Trigger: one element that takes a ref and DOM props (Button, <button>, Link). */
  children: ReactElement;
  /** @default 'top' */
  side?: TooltipSide;
  /** @default 'center' */
  align?: 'start' | 'center' | 'end';
  /** Gap between the trigger and the popup (px). @default 8 */
  sideOffset?: number;
  /** Wait before opening on hover (ms). Default: the group's, else TOOLTIP_DELAY. */
  delay?: number;
  /** Wait before closing (ms). @default 0 */
  closeDelay?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /** Class on the popup. */
  className?: string;
}

/** Hint shown on hover and focus. Built on Base UI Tooltip. */
export function Tooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  sideOffset = 8,
  delay,
  closeDelay,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  className,
}: TooltipProps) {
  const inGroup = useContext(InGroupContext);
  const { anchor, read, portalProps } = usePortalScope(open);
  return (
    <BaseTooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        if (next) read();
        onOpenChange?.(next);
      }}
      disabled={disabled}
    >
      <BaseTooltip.Trigger render={children} delay={delay ?? (inGroup ? undefined : TOOLTIP_DELAY)} closeDelay={closeDelay} />
      {anchor}
      <BaseTooltip.Portal {...portalProps}>
        <BaseTooltip.Positioner className="nf-tooltip__positioner" side={side} align={align} sideOffset={sideOffset} collisionPadding={8}>
          <BaseTooltip.Popup className={cx('nf-tooltip', className)}>{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

export interface TooltipGroupProps {
  children: ReactNode;
  /** Wait before the first tooltip opens on hover (ms). @default TOOLTIP_DELAY */
  delay?: number;
  /** Wait before closing (ms). @default 0 */
  closeDelay?: number;
  /** A neighbour opens without waiting while the last one closed within this time (ms). @default 400 */
  timeout?: number;
}

/** Tooltips inside share one delay: after the first opens, neighbours open at once. */
export function TooltipGroup({ children, delay = TOOLTIP_DELAY, closeDelay, timeout }: TooltipGroupProps) {
  return (
    <BaseTooltip.Provider delay={delay} closeDelay={closeDelay} timeout={timeout}>
      <InGroupContext.Provider value>{children}</InGroupContext.Provider>
    </BaseTooltip.Provider>
  );
}
