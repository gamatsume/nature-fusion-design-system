import { ReactNode } from 'react';
export interface DepthSectionProps {
    /** id of the section: the target of DepthGauge's link. */
    id: string;
    /** Depth at the top of the band, in m. The ground darkens with it (0 = the page surface, 1000m and deeper = the darkest). */
    depth: number;
    /** Depth of the next band, in m. The ground darkens halfway toward it, so the next band starts a step darker. Default: depth. */
    to?: number;
    /** Name of the depth, e.g. 表層. Shown with the depth at the top of the band. */
    label: ReactNode;
    /** Large picture behind the band (decorative: aria-hidden), covered by the water's color. */
    media?: ReactNode;
    /** id of the band's heading (aria-labelledby). Default: the depth and its name. */
    labelledBy?: string;
    children?: ReactNode;
    className?: string;
}
/** Ocean only. One full-screen band of a dive: the deeper, the darker its ground. Not guaranteed in other Themes. */
export declare function DepthSection({ id, depth, to, label, media, labelledBy, children, className }: DepthSectionProps): import('react').JSX.Element;
