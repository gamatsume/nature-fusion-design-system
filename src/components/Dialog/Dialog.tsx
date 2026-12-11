'use client';
import { useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Button } from '../Button';
import { CloseIcon } from '../../icons';
import { usePortalScope } from '../_shared/usePortalScope';
import { TOAST_AVOID_ATTRIBUTE } from '../Toast/toastAvoid';
import './Dialog.css';

/** s 400px · m 560px (default) · l 800px, each capped by the viewport. full: the whole viewport. */
export type DialogSize = 's' | 'm' | 'l' | 'full';

export interface DialogProps {
  /** Element that opens the dialog, e.g. `<Button>開く</Button>`. */
  trigger?: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Action buttons. Close = `<DialogClose render={…} />`. Default: 閉じる. */
  footer?: ReactNode;
  /** Default: m. */
  size?: DialogSize;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** After the open / close animation ends. */
  onOpenChangeComplete?: (open: boolean) => void;
}

export const DialogClose = BaseDialog.Close;

/** Modal dialog. Focus is trapped while open; Esc and the close button dismiss it. */
export function Dialog({ trigger, title, description, children, footer, size = 'm', open, defaultOpen, onOpenChange, onOpenChangeComplete }: DialogProps) {
  const { anchor, read, portalProps } = usePortalScope(open);
  const titleId = useId();
  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(o) => {
        if (o) read();
        onOpenChange?.(o);
      }}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      {trigger && <BaseDialog.Trigger render={trigger} />}
      {anchor}
      <BaseDialog.Portal {...portalProps}>
        <BaseDialog.Backdrop className="nf-dialog__backdrop" data-size={size} />
        <BaseDialog.Popup className="nf-dialog__popup" data-size={size}>
          <BaseDialog.Title id={titleId} className="nf-dialog__title">{title}</BaseDialog.Title>
          {description && <BaseDialog.Description className="nf-dialog__description">{description}</BaseDialog.Description>}
          {children && <DialogBody labelledBy={titleId}>{children}</DialogBody>}
          <div className="nf-dialog__footer" {...{ [TOAST_AVOID_ATTRIBUTE]: 'band' }}>
            {footer ?? <BaseDialog.Close render={<Button variant="secondary" />}>閉じる</BaseDialog.Close>}
          </div>
          <BaseDialog.Close className="nf-dialog__close" aria-label="閉じる">
            <CloseIcon />
          </BaseDialog.Close>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/**
 * The body. When its content scrolls, it is a focusable region named by the title, so the keyboard can scroll it
 * (WCAG 2.1.1; axe scrollable-region-focusable). Otherwise a plain block.
 */
function DialogBody({ labelledBy, children }: { labelledBy: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScrolls(el.scrollHeight > el.clientHeight + 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    for (const c of el.children) ro.observe(c);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="nf-dialog__body" {...(scrolls ? { tabIndex: 0, role: 'region', 'aria-labelledby': labelledBy } : null)}>
      {children}
    </div>
  );
}
