import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
export interface SwitchProps extends Omit<ComponentPropsWithoutRef<typeof BaseSwitch.Root>, 'className' | 'children'> {
    /** Label: what the switch turns on. Required. */
    children: ReactNode;
    /** Supplementary text under the label. Linked with aria-describedby. */
    description?: ReactNode;
    /** Side of the switch. 'end' = label first, switch at the row's end (settings lists). @default 'start' */
    placement?: 'start' | 'end';
    className?: string;
}
/** On / off for a setting that applies at once. Built on Base UI Switch. */
export declare function Switch({ children, description, placement, className, ...props }: SwitchProps): import('react').JSX.Element;
