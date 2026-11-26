import type { ReactElement, ReactNode } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Button } from '../Button';
import { CloseIcon } from '../_shared/icons';
import './Dialog.css';

export interface DialogProps {
  /** Element that opens the dialog, e.g. `<Button>開く</Button>`. */
  trigger?: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Action buttons. Close = `<DialogClose render={…} />`. Default: 閉じる. */
  footer?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** After the open / close animation ends. */
  onOpenChangeComplete?: (open: boolean) => void;
}

export const DialogClose = BaseDialog.Close;

/** Modal dialog. Focus is trapped while open; Esc and the close button dismiss it. */
export function Dialog({ trigger, title, description, children, footer, open, defaultOpen, onOpenChange, onOpenChangeComplete }: DialogProps) {
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={(o) => onOpenChange?.(o)} onOpenChangeComplete={onOpenChangeComplete}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="nf-dialog__backdrop" />
        <BaseDialog.Popup className="nf-dialog__popup">
          <BaseDialog.Title className="nf-dialog__title">{title}</BaseDialog.Title>
          {description && <BaseDialog.Description className="nf-dialog__description">{description}</BaseDialog.Description>}
          {children && <div className="nf-dialog__body">{children}</div>}
          <div className="nf-dialog__footer">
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
