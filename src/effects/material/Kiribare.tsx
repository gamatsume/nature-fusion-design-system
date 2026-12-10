import { Children, Fragment, isValidElement, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';
import { seeded } from './noise';
import { useReveal } from './motion';
import '../../components/_shared/shared.css';
import './material.css';

export interface KiribareProps {
  /** Element. Default: span. */
  as?: ElementType;
  /** Text (strings, numbers, <br>; other elements clear as one piece). */
  children: ReactNode;
  /** Order of the clearing (the same seed = the same order). Default 17. */
  seed?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

/** Marks that never start a line (kinsoku): joined to the group before. */
const CLOSE = /^[、。，．・：；？！ー）」』】〉》〕］｝〙〗…‥.,:;!?%)\]}’”]+$/;
/** Marks that never end a line: joined to the group after. */
const OPEN = /^[（「『【〈《〔［｛〘〖(\[{‘“]+$/;
/** Kana that ends a phrase (particles, okurigana): joined to the group before, like word-break: auto-phrase. */
const TAIL = /^[\p{Script=Hiragana}ー゛゜ぁぃぅぇぉっゃゅょゎ]+$/u;

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('ja', { granularity: 'word' }) : undefined;
/** Words of a string (Intl.Segmenter), or single characters (no Segmenter) with Latin runs kept together. */
const words = (text: string): string[] =>
  segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : (text.match(/\s+|[A-Za-z0-9\u00C0-\u024F'’-]+|./gsu) ?? []);

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Longest group joined by kana (characters): a run of kana alone still breaks. */
const MAX_GROUP = 8;

/** Longest delay of a character (ms): the clearing spreads over this. */
export const KIRIBARE_SPREAD_MS = 600;

type Piece = { kind: 'chars'; chars: string[] } | { kind: 'space' } | { kind: 'br' } | { kind: 'node'; node: ReactNode };

/** Flattens children into groups that never break inside (a word with its particles and marks), spaces, <br> and other nodes. */
function split(children: ReactNode, out: Piece[] = []): Piece[] {
  Children.forEach(children, (child) => {
    if (child === null || child === undefined || typeof child === 'boolean') return;
    if (typeof child === 'string' || typeof child === 'number') {
      let open = '';
      for (const w of words(String(child))) {
        const last = out[out.length - 1];
        if (/^\s+$/.test(w)) {
          if (last?.kind !== 'space') out.push({ kind: 'space' });
          continue;
        }
        if (OPEN.test(w)) {
          open += w;
          continue;
        }
        if (!open && last?.kind === 'chars' && (CLOSE.test(w) || (TAIL.test(w) && last.chars.length + w.length <= MAX_GROUP))) last.chars.push(...w);
        else out.push({ kind: 'chars', chars: [...open, ...w] });
        open = '';
      }
      if (open) out.push({ kind: 'chars', chars: [...open] });
      return;
    }
    if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>;
      if (el.type === 'br') out.push({ kind: 'br' });
      else if (el.type === Fragment) split(el.props.children, out);
      else out.push({ kind: 'node', node: child });
      return;
    }
    out.push({ kind: 'node', node: child });
  });
  return out;
}

/**
 * 霧晴れ (Kiribare): the text clears out of the fog once, character by character, in an uneven order.
 * Plays when it first comes into view. Reduced motion / the page's motion pause / before the script: the cleared text.
 * Screen readers get the original text; the split copy is aria-hidden. Lines break between phrases only
 * (a word with its kana and marks, by Intl.Segmenter; Latin words never break inside).
 */
export function Kiribare({ as: As = 'span', children, seed = 17, className, style, id }: KiribareProps) {
  const ref = useRef<HTMLElement>(null);
  const reveal = useReveal(ref);
  // split on the client only (word breaks of Intl.Segmenter may differ from the server's): the plain text first
  const [client, setClient] = useState(false);
  useIsoLayoutEffect(() => setClient(true), []);
  if (!client)
    return (
      <As ref={ref} id={id} className={['nf-kiribare', className].filter(Boolean).join(' ')} style={style} data-reveal="static">
        {children}
      </As>
    );
  const pieces = split(children);
  const count = pieces.reduce((n, p) => n + (p.kind === 'chars' ? p.chars.length : p.kind === 'node' ? 1 : 0), 0);
  const rand = seeded(seed);
  let i = 0;
  // delay: a little from the reading order, mostly at random (≤ KIRIBARE_SPREAD_MS)
  const delay = () => {
    const d = Math.round(KIRIBARE_SPREAD_MS * (0.3 * (count > 1 ? i / (count - 1) : 0) + 0.7 * rand()));
    i++;
    return { '--nf-kiribare-delay': `${d}ms` } as CSSProperties;
  };
  return (
    <As ref={ref} id={id} className={['nf-kiribare', className].filter(Boolean).join(' ')} style={style} data-reveal={reveal}>
      <span className="nf-visually-hidden">{children}</span>
      <span aria-hidden="true">
        {pieces.map((p, k) => {
          if (p.kind === 'space') return ' ';
          if (p.kind === 'br') return <br key={k} />;
          if (p.kind === 'node')
            return (
              <span key={k} className="nf-kiribare__char" style={delay()}>
                {p.node}
              </span>
            );
          return (
            <span key={k} className="nf-kiribare__word">
              {p.chars.map((ch, j) => (
                <span key={j} className="nf-kiribare__char" style={delay()}>
                  {ch}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </As>
  );
}
