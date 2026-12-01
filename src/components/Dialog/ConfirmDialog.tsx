'use client';
import { useRef, type ReactElement, type ReactNode } from 'react';
import { AlertDialog } from '@base-ui/react/alert-dialog';
import { Button } from '../Button';
import { usePortalScope } from '../_shared/usePortalScope';
import type { DialogSize } from './Dialog';
import { TOAST_AVOID_ATTRIBUTE } from '../Toast/toastAvoid';
import './Dialog.css';

export interface ConfirmDialogProps {
  /** Element that opens the dialog, e.g. `<Button>削除</Button>`. */
  trigger?: ReactElement;
  /** The question: what happens, e.g. 「3件の記録を削除しますか？」. */
  title: ReactNode;
  /** The consequence, e.g. 「削除した記録は元に戻せない。」. */
  description?: ReactNode;
  children?: ReactNode;
  /** The confirm button: a specific verb, e.g. 「削除する」. */
  confirmLabel: ReactNode;
  /** Default: キャンセル. */
  cancelLabel?: ReactNode;
  /** Called on the confirm button, then the dialog closes. */
  onConfirm?: () => void;
  /** destructive (default): the confirm button is error-coloured. default: primary. */
  tone?: 'destructive' | 'default';
  /** Default: s. */
  size?: DialogSize;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
}

/**
 * Confirmation before an action (role="alertdialog"). Focus starts on cancel; Esc cancels;
 * a click on the backdrop does nothing.
 */
export function ConfirmDialog({
  trigger,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel = 'キャンセル',
  onConfirm,
  tone = 'destructive',
  size = 's',
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const { anchor, read, portalProps } = usePortalScope(open);
  return (
    <AlertDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(o) => {
        if (o) read();
        onOpenChange?.(o);
      }}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      {trigger && <AlertDialog.Trigger render={trigger} />}
      {anchor}
      <AlertDialog.Portal {...portalProps}>
        <AlertDialog.Backdrop className="nf-dialog__backdrop" data-size={size} />
        <AlertDialog.Popup className="nf-dialog__popup nf-confirm-dialog" data-size={size} data-tone={tone} initialFocus={cancelRef}>
          <AlertDialog.Title className="nf-dialog__title">{title}</AlertDialog.Title>
          {description && <AlertDialog.Description className="nf-dialog__description">{description}</AlertDialog.Description>}
          {children && <div className="nf-dialog__body">{children}</div>}
          <div className="nf-dialog__footer" {...{ [TOAST_AVOID_ATTRIBUTE]: 'band' }}>
            <AlertDialog.Close ref={cancelRef} render={<Button variant="secondary" />}>
              {cancelLabel}
            </AlertDialog.Close>
            <AlertDialog.Close render={<Button className="nf-confirm-dialog__confirm" />} onClick={() => onConfirm?.()}>
              {confirmLabel}
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
