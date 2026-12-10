import type { CSSProperties } from 'react';
import { fogTiles } from './noise';
import './material.css';

/** The fog that slides off an image as it clears (Kiribare on an image; the container carries `data-reveal`). */
export function KiribareVeil() {
  return <div className="nf-material-layer nf-kiribare-veil" style={{ '--nf-kiribare-veil': fogTiles().near } as CSSProperties} aria-hidden="true" />;
}
