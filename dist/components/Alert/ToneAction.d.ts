import { Button as BaseButton } from '@base-ui/react/button';
import { ComponentProps } from 'react';
export interface ToneActionProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
    className?: string;
}
/** Button for the `action` of Alert / Banner (same look as the Toast action): outlined in the tone's text color. */
export declare function ToneAction({ className, ...props }: ToneActionProps): import('react').JSX.Element;
