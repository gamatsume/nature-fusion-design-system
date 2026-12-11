import type { CSSProperties, Ref } from 'react';
import { fogTiles } from './noise';
import './material.css';

/** The fog that slides off an image as it clears (Kiribare on an image: Kirie; its root carries `data-reveal`). */
export function KiribareVeil({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return <div ref={ref} className="nf-material-layer nf-kiribare-veil" style={{ '--nf-kiribare-veil': fogTiles().near } as CSSProperties} aria-hidden="true" />;
}
