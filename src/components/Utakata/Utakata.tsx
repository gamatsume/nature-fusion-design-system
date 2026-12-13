'use client';
import { useEffect, useId, useRef, type CSSProperties, type ElementType } from 'react';
import { cx } from '../_shared/cx';
import { isMotionPaused, subscribeMotionPaused } from '../MotionPreference/motionPause';
import { RISE_TARGET_ATTRIBUTE } from '../../motion/riseOnView';
import './Utakata.css';

/** A range of the word's place on the screen: 0 = the bottom edge, 1 = the top edge. */
export type UtakataRange = readonly [start: number, end: number];

/** scroll = each word follows its place on the screen. rise = the words form with the ancestor's --nf-rise (riseOnView). */
export type UtakataDrive = 'scroll' | 'rise';
/** none = the page sets the size. width = from 768px, one line as wide as Utakata; below, words wrap at --nf-utakata-fit-compact-size. */
export type UtakataFit = 'none' | 'width';

export interface UtakataProps {
  /** The sentence. Split into words at spaces; the whole sentence is read aloud once. */
  text: string;
  /** Element to render. Default: p. */
  as?: ElementType;
  /** What moves the words. Default: scroll. */
  drive?: UtakataDrive;
  /** Size to the width. Default: none. */
  fit?: UtakataFit;
  /** Largest blur, as a share of the font size. Default: --nf-utakata-blur (0.18em); rise: --nf-utakata-rise-blur (0.09em). */
  blur?: number;
  /** How far a word rises while it forms and while it melts, as a share of the font size. Default: --nf-utakata-drift (0.25em); rise: --nf-utakata-rise-drift (0.15em). */
  drift?: number;
  /** Where a word forms (melted → sharp). scroll only. Default: [0.05, 0.35]. */
  appear?: UtakataRange;
  /** Where a word melts away upward. false = it stays once formed. scroll only. Default: [0.68, 0.95]. */
  vanish?: UtakataRange | false;
  /** Lead of the first word over the last one in a line, as a share of the screen height. scroll only. Default: 0.08. */
  stagger?: number;
  /** rise only: once formed, the words keep melting and forming again, slowly (the left one a little ahead). Runs only while in view. Default: false. */
  tide?: boolean;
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

/** Below this blur (px) the filter comes off, so still text keeps smooth edges. */
const FILTER_OFF_PX = 0.4;
/** fit: the first letter's left side bearing, pulled in by margin-inline-start (Utakata.css). */
const FIT_BEARING_EM = 0.06;
const FIT_MIN_WIDTH = '(width >= 768px)';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Utakata (うたかた): a sentence whose words gather out of a blur into letters as they rise into view, and melt away
 * upward near the top. Tied to scrolling; each word follows its own place on the screen, the left one a little ahead.
 * drive="rise": the words form instead with the ancestor's light, --nf-rise (riseOnView), in CSS; the left one a little ahead.
 * tide (rise only): once formed, the words keep melting and forming again.
 * prefers-reduced-motion, the page's motion pause (or data-motion="paused" on an ancestor), or no JavaScript: the sentence stays
 * sharp and still.
 */
export function Utakata({
  text,
  as,
  drive = 'scroll',
  fit = 'none',
  blur,
  drift,
  appear = [0.05, 0.35],
  vanish = [0.68, 0.95],
  stagger = 0.08,
  tide = false,
  className,
  style,
}: UtakataProps) {
  const Tag: ElementType = as ?? 'p';
  const ref = useRef<HTMLElement>(null);
  const filterId = 'nf-utakata-' + useId().replace(/[^\w-]/g, '');
  const { words, spaced } = splitWords(text);
  const [a0, a1] = appear;
  const [v0, v1] = vanish || [2, 3];

  useEffect(() => {
    const el = ref.current;
    if (!el || drive !== 'scroll') return;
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
  }, [drive, text, blur, drift, a0, a1, v0, v1, stagger, filterId]);

  // tide: the loop runs only while the sentence is in view (Utakata.css pauses it without data-in-view)
  useEffect(() => {
    const el = ref.current;
    if (!el || drive !== 'rise' || !tide || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute('data-in-view', !!entry?.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeAttribute('data-in-view');
    };
  }, [drive, tide]);

  // fit="width": from 768px, the one-line size that fills the width (the line scales with the size; the bearing is pulled in)
  useEffect(() => {
    const el = ref.current;
    const line = el?.querySelector<HTMLElement>('.nf-utakata__words');
    if (!el || !line || fit !== 'width') return;
    const wide = window.matchMedia(FIT_MIN_WIDTH);
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (!wide.matches) return el.style.removeProperty('--nf-utakata-fit-size');
      const cs = getComputedStyle(el);
      const content = el.clientWidth - (parseFloat(cs.paddingInlineStart) || 0) - (parseFloat(cs.paddingInlineEnd) || 0);
      const size = parseFloat(getComputedStyle(line).fontSize);
      const width = line.getBoundingClientRect().width;
      if (!(content > 0 && size > 0 && width > size * FIT_BEARING_EM)) return;
      const next = (size * content) / (width - size * FIT_BEARING_EM);
      if (Math.abs(next - size) > 0.25) el.style.setProperty('--nf-utakata-fit-size', `${next.toFixed(2)}px`);
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const ro = new ResizeObserver(request);
    ro.observe(el);
    wide.addEventListener('change', request);
    let alive = true;
    document.fonts?.ready.then(() => alive && request());
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      wide.removeEventListener('change', request);
      el.style.removeProperty('--nf-utakata-fit-size');
    };
  }, [fit, text]);

  const rise = drive === 'rise';
  const last = Math.max(words.length - 1, 1);
  const rootStyle = rise
    ? ({
        '--_goo': `url(#${filterId})`,
        ...(blur !== undefined && { '--_blur': `${blur}em` }),
        ...(drift !== undefined && { '--_drift': `${drift}em` }),
        ...style,
      } as CSSProperties)
    : style;

  return (
    <Tag
      ref={ref}
      className={cx('nf-utakata', className)}
      style={rootStyle}
      data-drive={drive}
      data-tide={rise && tide ? '' : undefined}
      data-fit={fit === 'none' ? undefined : fit}
      {...(rise && { [RISE_TARGET_ATTRIBUTE]: '' })}
    >
      <span className="nf-utakata__text">{text}</span>
      <span className="nf-utakata__words" data-split={spaced ? 'space' : 'word'} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="nf-utakata__word" style={rise ? ({ '--_t': words.length > 1 ? i / last : 0 } as CSSProperties) : undefined}>
            {w}
          </span>
        ))}
      </span>
      <svg className="nf-utakata__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-20%" y="-50%" width="140%" height="200%">
          {/* only alpha is sharpened: blurred edges of neighbouring words join, the color stays */}
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" />
        </filter>
      </svg>
    </Tag>
  );
}
