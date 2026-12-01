import { ReactElement, ReactNode } from 'react';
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
export declare const DialogClose: import('react').ForwardRefExoticComponent<Omit<import('@base-ui/react').AlertDialogCloseProps, "ref"> & import('react').RefAttributes<HTMLButtonElement>>;
/** Modal dialog. Focus is trapped while open; Esc and the close button dismiss it. */
export declare function Dialog({ trigger, title, description, children, footer, size, open, defaultOpen, onOpenChange, onOpenChangeComplete }: DialogProps): import('react').JSX.Element;
