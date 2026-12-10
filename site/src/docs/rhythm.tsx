import { Fragment, useEffect, useRef, useState } from 'react';
import { themeTokens, tokens, type ThemeName } from '@nf/tokens';
import { NatureTheme, themeDefinitions } from '@nf/themes';
import type { Rhythm } from '@nf/components/Stack';
import { DocTable } from './index';
import './rhythm.css';

/*
 * Styles › Rhythm: the relations (--nf-rhythm-*) and their values by theme, and one page fragment in Base / Ocean / Moss side by side.
 * Every value comes from the tokens (tokens / themeTokens). The gaps are drawn as bands so the space itself is seen.
 */

const relations: Rhythm[] = ['tight', 'group', 'lead', 'section'];
const compared = ['base', 'ocean', 'moss'] as const satisfies readonly ThemeName[];
const bps = ['sp', 'tablet', 'pc'] as const;

type Tree = { [k: string]: unknown };
const at = (o: unknown, path: string[]) => path.reduce<unknown>((x, k) => (x as Tree | undefined)?.[k], o);
const value = (t: ThemeName, name: Rhythm) => at(themeTokens[t], ['rhythm', name]) ?? at(tokens, ['rhythm', name]);
/** { sp, tablet, pc } → "64 → 84 → 84px"; the same at every width → "64px（変わらない）". */
const steps = (v: unknown) => {
  if (v && typeof v === 'object') {
    const list = bps.map((b) => parseInt(String((v as Record<string, unknown>)[b])));
    return new Set(list).size === 1 ? `${list[0]}px（変わらない）` : `${list.join(' → ')}px`;
  }
  return `${parseInt(String(v))}px（変わらない）`;
};

const use: Record<Rhythm, string> = {
  tight: '見出しとその中身・画像どうし',
  group: '一覧の項目どうし・文と画像',
  lead: 'ページの題とリード → 本文',
  section: '節どうし',
};

/** The relations and their values in Base / Ocean / Moss (sp → tablet → pc). */
export function RhythmTable() {
  return (
    <DocTable
      stack
      head={['トークン', '関係', ...compared.map((t) => themeDefinitions[t].label)]}
      rows={relations.map((r) => [
        <code className="doc-name">{`--nf-rhythm-${r}`}</code>,
        use[r],
        ...compared.map((t) => <code className="doc-wrap">{steps(value(t, r))}</code>),
      ])}
    />
  );
}

/** The height of an element in px, followed as the width changes. */
function useHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [px, setPx] = useState<number>();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setPx(Math.round(el.getBoundingClientRect().height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, px] as const;
}

/**
 * A band the height of one gap, named by its relation and measured in px at the current width.
 * tight is thinner than its label: the band has no label; its value is in the name row (TightValue).
 */
function Gap({ r }: { r: Rhythm }) {
  const [ref, px] = useHeight<HTMLDivElement>();
  return (
    <div ref={ref} className="rhythm-gap" data-rhythm={r}>
      {r !== 'tight' && (
        <span className="rhythm-gap__label">
          {r}
          {px !== undefined && ` ${px}px`}
        </span>
      )}
    </div>
  );
}

/** The tight value of the theme, for the name row: a hidden probe as high as --nf-rhythm-tight. */
function TightValue() {
  const [ref, px] = useHeight<HTMLSpanElement>();
  return (
    <span className="rhythm-compare__tight">
      <span ref={ref} className="rhythm-gap rhythm-compare__probe" data-rhythm="tight" aria-hidden="true" />
      細い帯 = tight{px !== undefined && ` ${px}px`}
    </span>
  );
}

/** A blank 3:2 image (the fill comes from .rhythm-media): stands for a photo in the examples. */
export const mediaSrc = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 3 2%22/%3E';

const Media = () => <div className="rhythm-media" />;

/** One page fragment in Base / Ocean / Moss side by side. The space between blocks = the bands. */
export function RhythmCompare() {
  return (
    // below 40rem the three pages scroll side by side (one at a time); the scroller takes focus for the keyboard
    <div className="rhythm-wrap">
    <div className="rhythm-compare" role="region" aria-label="Base・Ocean・Moss の余白" tabIndex={0}>
      {compared.map((t) => (
        <NatureTheme key={t} theme={t} scope="element" className="rhythm-compare__theme">
          <figure className="rhythm-compare__page" aria-label={`${themeDefinitions[t].label} の余白`}>
            <figcaption className="rhythm-compare__name">
              {themeDefinitions[t].label}
              <TightValue />
            </figcaption>
            <p className="rhythm-title">庭の記録</p>
            <p className="rhythm-text">観察と、道具のメモ。</p>
            <Gap r="lead" />
            {[
              { h: '観察', body: '朝の苔は水を含んで、色が濃い。', media: 2 },
              { h: '道具', body: '竹の熊手と、目の細かいふるい。', items: ['熊手', 'ふるい', '霧吹き'] },
            ].map((s, i) => (
              <Fragment key={s.h}>
                {i > 0 && <Gap r="section" />}
                <p className="rhythm-heading">{s.h}</p>
                <Gap r="tight" />
                <p className="rhythm-text">{s.body}</p>
                {s.media && (
                  <>
                    <Gap r="group" />
                    <Media />
                    <Gap r="tight" />
                    <Media />
                  </>
                )}
                {s.items?.map((item) => (
                  <Fragment key={item}>
                    <Gap r="group" />
                    <p className="rhythm-item">{item}</p>
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </figure>
        </NatureTheme>
      ))}
    </div>
    </div>
  );
}
