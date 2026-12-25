'use client';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/tone.css';
import '../_shared/focus.css';

export interface ToneActionProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
  className?: string;
}

/** Button for the `action` of Alert / Banner (same look as the Toast action): outlined in the tone's text color. */
export function ToneAction({ className, ...props }: ToneActionProps) {
  return <BaseButton {...props} className={cx('nf-tone-action', className)} />;
}
