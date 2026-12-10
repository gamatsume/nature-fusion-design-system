import { Kobo } from './Kobo';
import { KiribareVeil } from './KiribareVeil';
import { Kumorigarasu } from './Kumorigarasu';
import { Togasumi } from './Togasumi';
import type { ImageEffectName } from './catalog';

/** The layer of an image effect over a positioned frame (Media `effect`). Kiribare: the frame's container carries `data-reveal`. */
export function ImageEffectLayer({ effect }: { effect: ImageEffectName }) {
  if (effect === 'kiribare') return <KiribareVeil />;
  if (effect === 'togasumi') return <Togasumi />;
  if (effect === 'kobo') return <Kobo />;
  return <Kumorigarasu />;
}
