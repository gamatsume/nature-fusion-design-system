import { ReactNode } from 'react';
/** viewport = at least the screen's height; the rail stays on screen while the page scrolls. auto = as tall as its content (a preview inside a page). */
export type AppShellHeight = 'viewport' | 'auto';
export interface AppShellProps {
    /** `<NavRail />`. 768px and up: the left column. Below: a bar stuck to the bottom of the screen. */
    nav?: ReactNode;
    /** `<AppHeader />` or `<Header />`: above the content, in the right column. One element. */
    header?: ReactNode;
    /** `<StatusBar />` or `<Footer />`: under the content. 768px and up: stuck to the bottom of the screen. One element. */
    status?: ReactNode;
    /** The content, inside the shell's <main>. */
    children: ReactNode;
    /** id of the <main> (target of the skip link). */
    mainId?: string;
    /** Target of the skip link at the very start of the shell (before the rail). Default: `#${mainId}` when mainId is set; none without it. */
    skipTo?: string;
    /** Default: 本文へスキップ. */
    skipLabel?: string;
    /** main = the page's main landmark. div = no landmark (a preview inside a page that has its own <main>). Default: main. */
    mainAs?: 'main' | 'div';
    /** Default: viewport. */
    height?: AppShellHeight;
    className?: string;
}
/** Moss only. Navigation rail + header + content + status row, laid out by CSS grid. */
export declare function AppShell({ nav, header, status, children, mainId, skipTo, skipLabel, mainAs, height, className }: AppShellProps): import('react').JSX.Element;
