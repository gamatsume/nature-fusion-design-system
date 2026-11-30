export interface SparklineProps {
    values: number[];
    /** Accessible name, e.g. 体重（30日）. The summary (first, last, min, max) is added. */
    label: string;
    /** Text used instead of the automatic summary. */
    description?: string;
    /** Fill under the line. */
    area?: boolean;
    /** Viewbox size; the SVG scales to its box. Default: 96 × 24. */
    width?: number;
    height?: number;
    className?: string;
}
/** Trend line without axes. */
export declare function Sparkline({ values, label, description, area, width, height, className }: SparklineProps): import('react').JSX.Element;
