import { useRender } from '@base-ui/react/use-render';
import { mergeProps } from '@base-ui/react/merge-props';
import { cx } from '../_shared/cx';
import { ExternalIcon } from '../../icons';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Link.css';

export interface LinkProps extends Omit<useRender.ComponentProps<'a'>, 'className'> {
  className?: string;
  /** Opens in a new tab and adds an external-link icon + screen reader text. */
  external?: boolean;
}

/** Text link. `render`: router link (e.g. `render={<RouterLink to="/" />}`). */
export function Link({ render, external, className, children, ...props }: LinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        className: cx('nf-link', className),
        ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
        children: (
          <>
            {children}
            {external && (
              <>
                <ExternalIcon className="nf-link__external" />
                <span className="nf-visually-hidden">（新しいタブで開く）</span>
              </>
            )}
          </>
        ),
      },
      props,
    ),
  });
}
