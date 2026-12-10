import type { ElementType, ReactNode } from 'react';
import { Kobo, Togasumi } from '../../effects/material';
import { Utakata } from '../Utakata';
import './Hero.mist.css';

/* Hero variant="mist" (the Mist theme): the parts that differ from the other variants. Hero.tsx only switches to them. */

/** Haze (Togasumi) and rays (Kobo) over the background. */
export function HeroMistLayers() {
  return (
    <>
      <Togasumi ground={false} />
      <Kobo strength={0.8} motes={16} seed={11} />
    </>
  );
}

/** The title clears out of the blur once when it comes into view (Utakata play="once"). Not a string: as it is. */
export function HeroMistTitle({ as, className, title }: { as: ElementType; className: string; title: ReactNode }) {
  const Heading = as;
  if (typeof title === 'string') return <Utakata as={as} className={className} text={title} play="once" />;
  return <Heading className={className}>{title}</Heading>;
}
