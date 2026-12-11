import { Kobo, Togasumi } from '../../effects/material';
import { cx } from '../_shared/cx';
import { Kiribare } from '../Kiribare';
import type { HeroProps } from './Hero';
import '../_shared/shared.css';
import './Hero.css';
import './Hero.mist.css';

/**
 * Hero of the Mist Theme (variant="mist"): a scene in mist, full-bleed. Haze (Togasumi) and rays (Kobo) over the
 * background; the bottom melts into the ground, where the text stands. A string title clears out of the blur once
 * (Kiribare); any other title as it is. Ignores effect and media.
 */
export function HeroMist({ title, lead, actions, eyebrow, background, headingLevel = 1, id, className }: HeroProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section id={id} className={cx('nf-hero', className)} data-variant="mist" data-has-background={background ? true : undefined}>
      <div className="nf-hero__background" aria-hidden="true">
        {background}
        <Togasumi ground={false} />
        <Kobo strength={0.8} motes={16} seed={11} />
      </div>
      <div className="nf-container nf-hero__content">
        {eyebrow && <p className="nf-hero__eyebrow">{eyebrow}</p>}
        {typeof title === 'string' ? <Kiribare as={Heading} className="nf-hero__title" text={title} /> : <Heading className="nf-hero__title">{title}</Heading>}
        {lead && <p className="nf-hero__lead">{lead}</p>}
        {actions && <div className="nf-hero__actions">{actions}</div>}
      </div>
    </section>
  );
}
