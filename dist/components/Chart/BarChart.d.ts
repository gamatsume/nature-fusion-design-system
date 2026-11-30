import { ReactNode } from 'react';
export interface BarDatum {
    label: string;
    value: number;
    /** Second, lighter value behind the bar (e.g. days with any record vs. days done). */
    secondary?: number;
}
export interface BarChartProps {
    data: BarDatum[];
    /** Table name for screen readers and the caption, e.g. 日ごとの達成（直近14日）. */
    label: string;
    /** Show the label above the chart. */
    showLabel?: boolean;
    /** vertical: columns (daily). horizontal: rows with label and value (monthly). Default: vertical. */
    orientation?: 'vertical' | 'horizontal';
    /** Top of the scale. Default: largest value. */
    max?: number;
    /** Value text in the hidden table and the horizontal rows. Default: the number. */
    format?: (value: number) => ReactNode;
    /** vertical: chart height (CSS length). Default: 4rem. */
    height?: string;
    /** vertical: label under the first and last column. Default: true. */
    edgeLabels?: boolean;
    className?: string;
}
/** Bar chart without dependencies. The bars are decorative; the values are in a hidden table. */
export declare function BarChart({ data, label, showLabel, orientation, max, format, height, edgeLabels, className }: BarChartProps): import('react').JSX.Element;
