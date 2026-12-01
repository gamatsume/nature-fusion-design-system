import { ReactElement } from 'react';
/**
 * Theme / mode for a portal. Reads data-theme / data-mode from the nearest ancestors of the place
 * the component is rendered (closest('[data-theme]'), closest('[data-mode="light"],[data-mode="dark"]')) and returns them for the
 * outermost portal element. No data-mode → no attribute.
 *
 * - `anchor`: render it where the component sits (a hidden <span>)
 * - `read`: call when the popup opens (it also runs on mount and when `open` changes)
 * - `portalProps`: spread on the Base UI Portal
 */
export declare function usePortalScope(open?: boolean): {
    anchor: ReactElement;
    read: () => void;
    portalProps: {
        'data-theme'?: string;
        'data-mode'?: string;
    };
};
