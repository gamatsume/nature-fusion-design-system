'use client';
import { useEffect, useId, useRef, type CSSProperties, type ElementType } from 'react';
import { cx } from '../_shared/cx';
import { isMotionPaused, subscribeMotionPaused } from '../MotionPreference/motionPause';
import { useReveal } from '../../effects/material/motion';
import { seeded } from '../../effects/material/noise';
import './Utakata.css';

/** A range of the word's place on the screen: 0 = the bottom edge, 1 = the top edge. */
export type UtakataRange = readonly [start: number, end: number];

export interface UtakataProps {
  /** The sentence. Split into words at spaces; the whole sentence is read aloud once. */
  text: string;
  /** Element to render. Default: p. */
  as?: ElementType;
  /** Largest blur, as a share of the font size. Default: --nf-utakata-blur (0.18em). */
  blur?: number;
  /** How far a word rises while it forms and while it melts, as a share of the font size. Default: --nf-utakata-drift (0.25em). */
  drift?: number;
  /** Where a word forms (melted → sharp). Default: [0.05, 0.35]. */
  appear?: UtakataRange;
  /** Where a word melts away upward. false = it stays once formed. Default: [0.68, 0.95]. */
  vanish?: UtakataRange | false;
  /** Lead of the first word over the last one in a line, as a share of the screen height. Default: 0.08. */
  stagger?: number;
  /**
   * scroll (default) = tied to scrolling (appear / vanish / stagger). once = not tied to scrolling: when it first comes
   * into view, each character clears out of the blur once and stays (appear / vanish / stagger are ignored).
   */
  play?: 'scroll' | 'once';
  className?: string;
  style?: CSSProperties;
}

/** Words at spaces; text without spaces (Japanese) by Intl.Segmenter's words, punctuation kept on the word before it. */
function splitWords(text: string): { words: string[]; spaced: boolean } {
  const spaced = text.split(/\s+/).filter(Boolean);
  if (spaced.length > 1 || typeof Intl === 'undefined' || !('Segmenter' in Intl)) return { words: spaced, spaced: true };
  const out: string[] = [];
  for (const { segment, isWordLike } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(text.trim())) {
    if (!isWordLike && out.length) out[out.length - 1] += segment;
    else out.push(segment);
  }
  return { words: out, spaced: false };
}

/** Longest delay of a character in play="once" (ms): the clearing spreads over this. */
export const UTAKATA_ONCE_SPREAD_MS = 600;

/** Kana that ends a phrase (particles, okurigana). */
const TAIL = /^[\p{Script=Hiragana}ー]+[、。，．・：；？！）」』】〉》…]*$/u;
/** Longest phrase made by joining kana to the word before (characters). */
const MAX_PHRASE = 8;
/** play="once": kana tails join the word before, so lines break between phrases (like word-break: auto-phrase). */
const phrases = (words: string[]) =>
  words.reduce<string[]>((out, w) => {
    const last = out[out.length - 1];
    if (last !== undefined && TAIL.test(w) && [...last, ...w].length <= MAX_PHRASE) out[out.length - 1] = last + w;
    else out.push(w);
    return out;
  }, []);

/** Below this blur (px) the filter comes off, so still text keeps smooth edges. */
const FILTER_OFF_PX = 0.4;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Utakata (うたかた): a sentence whose words gather out of a blur into letters as they rise into view, and melt away
 * upward near the top. Tied to scrolling; each word follows its own place on the screen, the left one a little ahead.
 * play="once": not tied to scrolling; clears out of the blur once when it first comes into view, character by character.
 * prefers-reduced-motion, the page's motion pause (or data-motion="paused" on an ancestor), or no JavaScript: the sentence stays
 * sharp and still.
 */
export function Utakata({
  text,
  as,
  blur,
  drift,
  appear = [0.05, 0.35],
  vanish = [0.68, 0.95],
  stagger = 0.08,
  play = 'scroll',
  className,
  style,
}: UtakataProps) {
  const once = play === 'once';
  const Tag: ElementType = as ?? 'p';
  const ref = useRef<HTMLElement>(null);
  const filterId = 'nf-utakata-' + useId().replace(/[^\w-]/g, '');
  const split = splitWords(text);
  const spaced = split.spaced;
  const words = once && !spaced ? phrases(split.words) : split.words;
  const [a0, a1] = appear;
  const [v0, v1] = vanish || [2, 3];
  // play="once": 'static' (no script, motion stopped, or scroll) → 'wait' (blurred until in view) → 'play'
  const reveal = useReveal(ref, once);

  useEffect(() => {
    const el = ref.current;
    if (!el || once) return;
    const spans = [...el.querySelectorAll<HTMLElement>('.nf-utakata__word')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;

    const reset = () => {
      el.style.filter = '';
      for (const s of spans) {
        s.style.filter = '';
        s.style.opacity = '';
        s.style.transform = '';
      }
    };

    const update = () => {
      raf = 0;
      if (reduce.matches || isMotionPaused() || el.closest('[data-motion="paused"]')) return reset();
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const width = el.clientWidth || 1;
      const cs = getComputedStyle(el);
      const fontPx = parseFloat(cs.fontSize);
      // em tokens (number before "em"); a prop wins
      const token = (name: string, fallback: number) => parseFloat(cs.getPropertyValue(name)) || fallback;
      const maxBlur = fontPx * (blur ?? token('--nf-utakata-blur', 0.18));
      const rise = fontPx * (drift ?? token('--nf-utakata-drift', 0.25));
      let most = 0;
      for (const s of spans) {
        // the place before moving (offsetTop ignores transform)
        const center = rect.top + s.offsetTop + s.offsetHeight / 2;
        const x = (s.offsetLeft + s.offsetWidth / 2) / width;
        const q = (vh - center) / vh + (0.5 - x) * stagger;
        const shown = smooth(a0, a1, q);
        const gone = smooth(v0, v1, q);
        const v = shown * (1 - gone);
        const b = (1 - v) * maxBlur;
        most = Math.max(most, b);
        // up from below while forming, on upward while melting (a bubble rising to the surface)
        const y = (1 - shown) * rise - gone * rise;
        s.style.filter = b > FILTER_OFF_PX ? `blur(${b.toFixed(2)}px)` : '';
        s.style.opacity = String(smooth(0, 0.55, v));
        s.style.transform = `translateY(${y.toFixed(2)}px)`;
      }
      el.style.filter = most > FILTER_OFF_PX ? `url(#${filterId})` : '';
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    reduce.addEventListener('change', request);
    const unsubscribe = subscribeMotionPaused(request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      reduce.removeEventListener('change', request);
      unsubscribe();
      reset();
    };
  }, [text, blur, drift, a0, a1, v0, v1, stagger, filterId, once]);

  // play="once": a delay per character, a little from the reading order and mostly at random (≤ UTAKATA_ONCE_SPREAD_MS)
  const count = once ? words.reduce((sum, w) => sum + [...w].length, 0) : 0;
  const rand = seeded(17);
  let n = 0;
  const delay = () => {
    const d = Math.round(UTAKATA_ONCE_SPREAD_MS * (0.3 * (count > 1 ? n / (count - 1) : 0) + 0.7 * rand()));
    n++;
    return { '--nf-utakata-delay': `${d}ms` } as CSSProperties;
  };
  // the blur / drift props reach the CSS of play="once" as em
  const rootStyle = once
    ? ({ ...(blur !== undefined && { '--nf-utakata-blur': `${blur}em` }), ...(drift !== undefined && { '--nf-utakata-drift': `${drift}em` }), ...style } as CSSProperties)
    : style;

  return (
    <Tag
      ref={ref}
      className={cx('nf-utakata', className)}
      style={rootStyle}
      data-play={once ? 'once' : undefined}
      data-reveal={once ? reveal : undefined}
    >
      <span className="nf-utakata__text">{text}</span>
      <span className="nf-utakata__words" data-split={spaced ? 'space' : 'word'} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="nf-utakata__word">
            {once
              ? [...w].map((ch, j) => (
                  <span key={j} className="nf-utakata__char" style={delay()}>
                    {ch}
                  </span>
                ))
              : w}
          </span>
        ))}
      </span>
      {!once && (
        <svg className="nf-utakata__defs" width="0" height="0" aria-hidden="true" focusable="false">
          <filter id={filterId} x="-20%" y="-50%" width="140%" height="200%">
            {/* only alpha is sharpened: blurred edges of neighbouring words join, the color stays */}
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" />
          </filter>
        </svg>
      )}
    </Tag>
  );
}
