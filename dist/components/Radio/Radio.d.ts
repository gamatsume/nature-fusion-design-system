import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { Radio as BaseRadio } from '@base-ui/react/radio';
export interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<typeof BaseRadioGroup>, 'className'> {
    label: ReactNode;
    className?: string;
}
/** Group of radio buttons. Children are `<Radio>`. */
export declare function RadioGroup({ label, className, children, ...props }: RadioGroupProps): import('react').JSX.Element;
export interface RadioProps extends Omit<ComponentPropsWithoutRef<typeof BaseRadio.Root>, 'className' | 'children'> {
    children?: ReactNode;
    className?: string;
}
export declare function Radio({ children, className, ...props }: RadioProps): import('react').JSX.Element;
