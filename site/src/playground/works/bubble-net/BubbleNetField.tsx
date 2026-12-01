import { useEffect, useRef } from 'react';
import type { EffectBaseProps } from '@nf/effects';
import { useWebglField, type WebglFieldStatus } from '../../webgl/webglField';
import { resolve, type BubbleNetValues } from './params';
import { bubbleNetScene } from './scene';
import './bubble-net.css';

export interface BubbleNetFieldProps extends Partial<BubbleNetValues>, Omit<EffectBaseProps, 'demo'> {
  onStatusChange?: (status: WebglFieldStatus | undefined) => void;
}

/**
 * Bubble Net in the shape of an effect: params as props, still / allowTouch / allowReducedMotion, theme roles for color.
 * Playground only (not in the effect registry, not in dist). Unsupported or lost context: a gradient of theme roles.
 */
export function BubbleNetField({ className, allowTouch, allowReducedMotion, still, onStatusChange, ...props }: BubbleNetFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const values = resolve(props);
  const latest = useRef(values);
  latest.current = values;
  const [status, field] = useWebglField(ref, {
    ...bubbleNetScene(() => latest.current),
    allowTouch,
    allowReducedMotion,
    still,
  });
  // still / idle: draw the frame again with the new values
  const key = JSON.stringify(values);
  useEffect(() => {
    field.current?.redraw();
  }, [key, field]);
  useEffect(() => onStatusChange?.(status), [status, onStatusChange]);
  return <div ref={ref} className={['bn-field', className].filter(Boolean).join(' ')} data-status={status} aria-hidden="true" />;
}
