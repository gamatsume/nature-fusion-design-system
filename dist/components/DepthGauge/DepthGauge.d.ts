import { ReactNode } from 'react';
export interface DepthGaugeItem {
    /** id of the band (DepthSection, or the Ocean Hero's id). */
    id: string;
    /** Name of the depth, e.g. 表層. */
    label: ReactNode;
    /** Depth at the top of the band, in m. */
    depth: number;
}
export interface DepthGaugeProps {
    /** The page's bands, top to bottom. */
    items: DepthGaugeItem[];
    /** Accessible name of the <nav>. Default: 深さ. */
    label?: string;
    /** true = fixed to the screen (pc: the right edge, vertical; below pc: the bottom edge). false = in the flow, one row. Default: true. */
    floating?: boolean;
    className?: string;
}
/** Ocean only. Links to the page's DepthSections and the current depth. Not guaranteed in other Themes. */
export declare function DepthGauge({ items, label, floating, className }: DepthGaugeProps): import('react').JSX.Element;
