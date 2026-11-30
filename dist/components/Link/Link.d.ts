import { useRender } from '@base-ui/react/use-render';
export interface LinkProps extends Omit<useRender.ComponentProps<'a'>, 'className'> {
    className?: string;
    /** Opens in a new tab and adds an external-link icon + screen reader text. */
    external?: boolean;
}
/** Text link. `render`: router link (e.g. `render={<RouterLink to="/" />}`). */
export declare function Link({ render, external, className, children, ...props }: LinkProps): import('react').ReactElement<unknown, string | import('react').JSXElementConstructor<any>>;
