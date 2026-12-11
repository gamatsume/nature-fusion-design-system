'use client';
import { useRef, type CSSProperties, type ElementType } from 'react';
import { cx } from '../_shared/cx';
import { splitWords } from '../Utakata/Utakata';
import { useReveal } from '../../effects/material/motion';
import { seeded } from '../../effects/material/noise';
import './Kiribare.css';

export interface KiribareProps {
  /** The sentence. Read aloud once, as one piece (a visually hidden copy). */
  text: string;
  /** Element. Default: p. */
  as?: ElementType;
  /** Blur of a character before it clears, in em of the font size. Default: --nf-kiribare-text-blur (0.18em). */
  blur?: number;
  /** How far a character settles while it clears, in em. Default: --nf-kiribare-text-drift (0.25em). */
  drift?: number;
  className?: string;
  style?: CSSProperties;
}

/** Longest delay of a character (ms): the clearing spreads over this. */
export const KIRIBARE_SPREAD_MS = 600;

/** Kana that ends a phrase (particles, okurigana). */
const TAIL = /^[\p{Script=Hiragana}ー]+[、。，．・：；？！）」』】〉》…]*$/u;
/** Longest phrase made by joining kana to the word before (characters). */
const MAX_PHRASE = 8;
/** Kana tails join the word before, so lines break between phrases (like word-break: auto-phrase). */
const phrases = (words: string[]) =>
  words.reduce<string[]>((out, w) => {
    const last = out[out.length - 1];
    if (last !== undefined && TAIL.test(w) && [...last, ...w].length <= MAX_PHRASE) out[out.length - 1] = last + w;
    else out.push(w);
    return out;
  }, []);

/**
 * Kiribare (霧晴れ). For the Mist Theme; other Themes are not designed for it.
 * A sentence that clears out of the blur once, character by character, when it first comes into view, and stays.
 * Not tied to scrolling (for that, Utakata). Words are cut as in Utakata.
 * prefers-reduced-motion, the page's motion pause (or data-motion="paused" on an ancestor), print, or no JavaScript:
 * the sentence stays sharp and still.
 */
export function Kiribare({ text, as, blur, drift, className, style }: KiribareProps) {
  const Tag: ElementType = as ?? 'p';
  const ref = useRef<HTMLElement>(null);
  const split = splitWords(text);
  const spaced = split.spaced;
  const words = spaced ? split.words : phrases(split.words);
  // 'static' (no script, motion stopped) → 'wait' (blurred until in view) → 'play'
  const reveal = useReveal(ref);

  // a delay per character, a little from the reading order and mostly at random (≤ KIRIBARE_SPREAD_MS)
  const count = words.reduce((sum, w) => sum + [...w].length, 0);
  const rand = seeded(17);
  let n = 0;
  const delay = () => {
    const d = Math.round(KIRIBARE_SPREAD_MS * (0.3 * (count > 1 ? n / (count - 1) : 0) + 0.7 * rand()));
    n++;
    return { '--nf-kiribare-delay': `${d}ms` } as CSSProperties;
  };
  const rootStyle = {
    ...(blur !== undefined && { '--nf-kiribare-text-blur': `${blur}em` }),
    ...(drift !== undefined && { '--nf-kiribare-text-drift': `${drift}em` }),
    ...style,
  } as CSSProperties;

  return (
    <Tag ref={ref} className={cx('nf-kiribare', className)} style={rootStyle} data-reveal={reveal}>
      <span className="nf-kiribare__text">{text}</span>
      <span className="nf-kiribare__words" data-split={spaced ? 'space' : 'word'} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="nf-kiribare__word">
            {[...w].map((ch, j) => (
              <span key={j} className="nf-kiribare__char" style={delay()}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
