import { MouseEvent } from 'react';
/**
 * A menu (modal Dialog) with links to places in this page: after such a link the focus goes to that place, not back to
 * the menu button, so the next Tab goes on from there. The page's own scroll is left alone.
 * onClickCapture = on the popup. take = in finalFocus: true when the focus is taken (return false to the Dialog).
 */
export declare function useAnchorFocus(): {
    onClickCapture: (e: MouseEvent) => void;
    take: () => boolean;
};
