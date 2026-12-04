'use client';
import { useCallback, useEffect, useId, useState, useSyncExternalStore, type ReactElement, type ReactNode } from 'react';
import { Drawer } from '@base-ui/react/drawer';
import { CloseIcon, CollapseIcon, ExpandIcon } from '../../icons';
import { breakpoints } from '../../tokens';
import { useOverflowTitle } from '../_shared/useOverflowTitle';
import { usePortalScope } from '../_shared/usePortalScope';
import { TOAST_AVOID_ATTRIBUTE } from '../Toast/toastAvoid';
import './Sheet.css';

/** auto: bottom below 768px (sp), right from 768px (tablet / pc). */
export type SheetSide = 'auto' | 'bottom' | 'right';
/** Height of the bottom sheet: half the viewport, or the whole of it. */
export type SheetDetent = 'half' | 'full';

export interface SheetProps {
  /** Element that opens the sheet, e.g. `<Button>詳細</Button>`. */
  trigger?: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Action buttons at the bottom. Close = `<SheetClose render={…} />`. */
  footer?: ReactNode;
  /** Default: auto. */
  side?: SheetSide;
  /** Bottom sheet height. Controlled. */
  detent?: SheetDetent;
  /** Height when it opens (uncontrolled). Default: half. */
  defaultDetent?: SheetDetent;
  onDetentChange?: (detent: SheetDetent) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** After the open / close animation ends. */
  onOpenChangeComplete?: (open: boolean) => void;
  /** Default: 閉じる. */
  closeLabel?: string;
  /** Detent button at half. Default: 全体に広げる. */
  expandLabel?: string;
  /** Detent button at full. Default: 半分に戻す. */
  collapseLabel?: string;
  className?: string;
}

export const SheetClose = Drawer.Close;

const WIDE = `(min-width: ${breakpoints.tablet})`;
const SNAP: Record<SheetDetent, number> = { half: 0.5, full: 1 };
const SNAP_POINTS = [SNAP.half, SNAP.full];

const subscribe = (fn: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener('change', fn);
  return () => mq.removeEventListener('change', fn);
};
const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );

/**
 * Modal sheet. Bottom (sp): two detents (half / full), drag to switch or pull down to close, plus a detent button.
 * Right (tablet / pc): full height. Focus is trapped while open; Esc closes it.
 */
export function Sheet({
  trigger,
  title,
  description,
  children,
  footer,
  side = 'auto',
  detent: detentProp,
  defaultDetent = 'half',
  onDetentChange,
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  closeLabel = '閉じる',
  expandLabel = '全体に広げる',
  collapseLabel = '半分に戻す',
  className,
}: SheetProps) {
  const { anchor, read, portalProps } = usePortalScope(open);
  const wide = useWide();
  const resolved = side === 'auto' ? (wide ? 'right' : 'bottom') : side;
  const bottom = resolved === 'bottom';

  const [innerDetent, setInnerDetent] = useState<SheetDetent>(defaultDetent);
  const detent = detentProp ?? innerDetent;
  const setDetent = useCallback(
    (d: SheetDetent) => {
      if (detentProp === undefined) setInnerDetent(d);
      onDetentChange?.(d);
    },
    [detentProp, onDetentChange],
  );
  // entered: the opening move (swell) is over; detent changes move with surface
  const [entered, setEntered] = useState(false);

  // content that overflows: focusable (keyboard scrolling), named by the title
  const titleId = useId();
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [scrolls, setScrolls] = useState(false);
  // a title cut at 3 lines: the full text in title
  const [titleEl, setTitleEl] = useState<HTMLElement | null>(null);
  useOverflowTitle(titleEl, undefined, [title]);
  useEffect(() => {
    if (!content) return;
    const update = () => setScrolls(content.scrollHeight > content.clientHeight + 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(content);
    for (const child of content.children) ro.observe(child);
    return () => ro.disconnect();
  }, [content, children, description]);

  return (
    <Drawer.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(o) => {
        if (o) {
          read();
          if (detentProp === undefined) setInnerDetent(defaultDetent);
        } else setEntered(false);
        onOpenChange?.(o);
      }}
      onOpenChangeComplete={(o) => {
        setEntered(o);
        onOpenChangeComplete?.(o);
      }}
      swipeDirection={bottom ? 'down' : 'right'}
      snapPoints={bottom ? SNAP_POINTS : undefined}
      snapPoint={SNAP[detent]}
      onSnapPointChange={(sp) => {
        if (sp === SNAP.half) setDetent('half');
        else if (sp === SNAP.full) setDetent('full');
      }}
    >
      {trigger && <Drawer.Trigger render={trigger} />}
      {anchor}
      <Drawer.Portal {...portalProps}>
        <Drawer.Backdrop className="nf-sheet__backdrop" />
        <Drawer.Viewport className="nf-sheet__viewport" data-side={resolved}>
          <Drawer.Popup
            className={className ? `nf-sheet ${className}` : 'nf-sheet'}
            data-side={resolved}
            data-detent={bottom ? detent : undefined}
            data-entered={entered || undefined}
            {...{ [TOAST_AVOID_ATTRIBUTE]: bottom ? undefined : 'side' }}
          >
            {bottom && (
              <div className="nf-sheet__grabber" aria-hidden="true">
                <span className="nf-sheet__grabber-bar" />
              </div>
            )}
            <div className="nf-sheet__header">
              <Drawer.Title ref={setTitleEl} id={titleId} className="nf-sheet__title">{title}</Drawer.Title>
              <div className="nf-sheet__tools">
                {bottom && (
                  <button
                    type="button"
                    className="nf-sheet__tool"
                    aria-label={detent === 'half' ? expandLabel : collapseLabel}
                    onClick={() => setDetent(detent === 'half' ? 'full' : 'half')}
                  >
                    {detent === 'half' ? <ExpandIcon /> : <CollapseIcon />}
                  </button>
                )}
                <Drawer.Close className="nf-sheet__tool" aria-label={closeLabel}>
                  <CloseIcon />
                </Drawer.Close>
              </div>
            </div>
            <Drawer.Content
              ref={setContent}
              className="nf-sheet__content"
              tabIndex={scrolls ? 0 : undefined}
              role={scrolls ? 'region' : undefined}
              aria-labelledby={scrolls ? titleId : undefined}
            >
              {description && <Drawer.Description className="nf-sheet__description">{description}</Drawer.Description>}
              {children && <div className="nf-sheet__body">{children}</div>}
            </Drawer.Content>
            {footer && (
              <div className="nf-sheet__footer" {...{ [TOAST_AVOID_ATTRIBUTE]: 'band' }}>
                {footer}
              </div>
            )}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
