import { ReactNode } from 'react';
import { ButtonProps } from '../Button';
type Mode = 'light' | 'dark';
export interface ModeToggleProps extends Omit<ButtonProps, 'onClick' | 'children'> {
    /** Where the chosen mode is saved. Default: nf-mode (same key as modeScript). */
    storageKey?: string;
    /** Older key ("light" | "dark") moved to storageKey on mount. */
    legacyStorageKey?: string;
    /** Label shown in light mode (switches to dark). Default: ダーク. */
    darkLabel?: ReactNode;
    /** Label shown in dark mode (switches to light). Default: ライト. */
    lightLabel?: ReactNode;
    /** After the switch. */
    onModeChange?: (mode: Mode) => void;
}
/**
 * Light / dark switch on <html data-mode>, saved under `storageKey`.
 * Labels are switched by CSS ([data-mode="dark"]): the same HTML on the server and the client.
 */
export declare function ModeToggle({ storageKey, legacyStorageKey, darkLabel, lightLabel, onModeChange, variant, className, ...props }: ModeToggleProps): import('react').JSX.Element;
export {};
