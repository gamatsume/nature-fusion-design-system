import type { Ref } from 'react';
import { Kobo } from './Kobo';
import { KiribareVeil } from './KiribareVeil';
import { Kumorigarasu } from './Kumorigarasu';
import { Togasumi } from './Togasumi';
import type { ImageEffectName } from './catalog';

/** The layer of an image effect over a positioned frame (Kirie `effect`). Kiribare: Kirie's root carries `data-reveal`;
 * `veilRef` = the fog layer (its place on the screen starts the clearing). */
export function ImageEffectLayer({ effect, veilRef }: { effect: ImageEffectName; veilRef?: Ref<HTMLDivElement> }) {
  if (effect === 'kiribare') return <KiribareVeil ref={veilRef} />;
  if (effect === 'togasumi') return <Togasumi />;
  if (effect === 'kobo') return <Kobo />;
  return <Kumorigarasu />;
}
