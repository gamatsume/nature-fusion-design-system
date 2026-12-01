import { ReactElement, ReactNode } from 'react';
import { Drawer } from '@base-ui/react/drawer';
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
export declare const SheetClose: Drawer.Close;
/**
 * Modal sheet. Bottom (sp): two detents (half / full), drag to switch or pull down to close, plus a detent button.
 * Right (tablet / pc): full height. Focus is trapped while open; Esc closes it.
 */
export declare function Sheet({ trigger, title, description, children, footer, side, detent: detentProp, defaultDetent, onDetentChange, open, defaultOpen, onOpenChange, onOpenChangeComplete, closeLabel, expandLabel, collapseLabel, className, }: SheetProps): import('react').JSX.Element;
