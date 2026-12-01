import { ReactElement, ReactNode } from 'react';
import { DialogSize } from './Dialog';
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
export declare function ConfirmDialog({ trigger, title, description, children, confirmLabel, cancelLabel, onConfirm, tone, size, open, defaultOpen, onOpenChange, onOpenChangeComplete, }: ConfirmDialogProps): import('react').JSX.Element;
