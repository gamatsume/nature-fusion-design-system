import { cx } from '../_shared/cx';
import './Chart.css';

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
export function Sparkline({ values, label, description, area, width = 96, height = 24, className }: SparklineProps) {
  const n = values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 2;
  const pts = values.map((v, i) => [n < 2 ? width / 2 : pad + (i * (width - pad * 2)) / (n - 1), pad + (1 - (v - min) / span) * (height - pad * 2)] as const);
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const summary = description ?? (n ? `最初 ${values[0]}、最後 ${values[n - 1]}、最小 ${min}、最大 ${max}` : 'データなし');
  const last = pts[n - 1];
  return (
    <svg className={cx('nf-sparkline', className)} viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={`${label}：${summary}`} preserveAspectRatio="none">
      {area && n > 1 && <polygon className="nf-sparkline__area" points={`${pts[0][0]},${height} ${line} ${last[0]},${height}`} />}
      {n > 1 && <polyline className="nf-sparkline__line" points={line} vectorEffect="non-scaling-stroke" />}
      {last && <circle className="nf-sparkline__dot" cx={last[0]} cy={last[1]} r="2" />}
    </svg>
  );
}
