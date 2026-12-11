import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { NatureTheme, useNatureTheme } from '@nf/themes';
import { themeNames } from '@nf/tokens';
import { Button } from '@nf/components/Button';
import { Badge } from '@nf/components/Badge';
import { CheckIcon, ChevronRightIcon, ExternalIcon } from '@nf/icons';
import { Link as NfLink } from '@nf/components/Link';
import { sectionHome, sections } from './nav';
import { ThemeScene } from './ThemeScene';
import { VERSION } from './version';
import './home.css';

interface Entry {
  to: string;
  label: string;
  beta?: boolean;
}

const extra: Record<string, Entry> = {
  demos: { to: '/demos', label: 'Demos' },
  playground: { to: '/playground', label: 'Playground', beta: true },
};

const entry = (key: string): Entry => {
  const s = sections.find((x) => x.id === key);
  return s ? { to: sectionHome(s), label: s.label } : extra[key];
};

/** The layers, from the top: principles → Style → icons → Effects → Components → Themes → Demos / Assets. */
const layers = [['principles'], ['styles'], ['icons'], ['effects'], ['components'], ['themes'], ['demos', 'assets']];
/** Outside the layers. */
const apart = ['guidelines', 'playground'];

/** Small swatches of each theme (its own tokens), as a sky over ground. */
const themeChips = (kind: 'chip' | 'sky') =>
  themeNames.map((name) => (
    <NatureTheme key={name} theme={name} scope="element" className={`home-sample__${kind}`} />
  ));

/** A small piece of each layer, decorative (the whole layer is the link). */
const samples: Record<string, ReactNode> = {
  // a type specimen: one large letter in the frame of Style's Aa
  principles: <span className="home-sample__glyph">自</span>,
  styles: (
    <>
      <span className="home-sample__pair" data-role="primary">Aa</span>
      <span className="home-sample__pair" data-role="secondary">Aa</span>
      <span className="home-sample__type">
        <span>A</span>
        <span>A</span>
        <span>A</span>
      </span>
    </>
  ),
  icons: (
    <span className="home-sample__icons">
      <CheckIcon />
      <ChevronRightIcon />
      <ExternalIcon />
    </span>
  ),
  effects: <span className="home-sample__effect" />,
  components: (
    <>
      <Button size="s" nativeButton={false} render={<span />} tabIndex={-1}>
        Button
      </Button>
      <Badge tone="accent">Badge</Badge>
    </>
  ),
  themes: themeChips('chip'),
  demos: themeChips('sky'),
  // a mark (a figure, one line at every width): the monogram in a tile
  assets: <span className="home-sample__mark">NF</span>,
};

function LayerLink({ id }: { id: string }) {
  const { to, label, beta } = entry(id);
  const sample = samples[id];
  return (
    <Link to={to} className="home-layer__link">
      {/* data-initial: the first letter's bearing taken back (home.css) */}
      <span className="home-layer__label" data-initial={label[0]} lang="en">
        {label}
        {/* the space: a pause when read out, and the place to go under the name on a narrow row */}
        {beta && <> <span className="site-sections__beta">Beta</span></>}
      </span>
      {sample && (
        // inert: the sample's Button stays out of the link's name and out of reach
        <span className="home-layer__sample" aria-hidden="true" inert>
          {sample}
        </span>
      )}
      <span className="home-layer__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

export function Home() {
  const { theme } = useNatureTheme();
  return (
    <div className="home" data-scene={theme.name}>
      <section className="home-scene" aria-labelledby="home-thesis">
        <ThemeScene theme={theme.name} />
        <div className="home-container home-scene__text">
          <h1 id="home-thesis" className="home-scene__title">
            <span>自然を、</span>
            <span>Designに</span>
            <span>溶け合わせて</span>
          </h1>
          {/* line breaks: only between phrases (word-break: keep-all in home.css; <wbr> and the spaces are the places) */}
          <p className="home-scene__lead">
            自然の<wbr />観察から<wbr />取り出した<wbr />言葉を、<wbr />トークン・<wbr />部品・<wbr />Effect・<wbr />Theme{'\u00a0'}として<wbr />形にした<wbr />デザインシステム。
          </p>
          <div className="home-scene__actions">
            <Button nativeButton={false} render={<Link to="/principles/getting-started" />}>
              Getting started
            </Button>
            <NfLink render={<Link to="/principles/overview" />}>原則を読む</NfLink>
          </div>
          {/* the status: the Beta mark of Playground, then the version (what may change: About) */}
          <p className="home-scene__note home-scene__status">
            <span className="site-sections__beta" data-lead="">Beta</span>
            {'\u00a0'}{VERSION}
          </p>
        </div>
      </section>
      <section className="home-structure" aria-labelledby="home-structure">
        <div className="home-container home-structure__head">
          <span className="home-structure__line" aria-hidden="true" />
          <h2 id="home-structure" className="home-structure__title">
            構造
          </h2>
        </div>
        <ol className="home-layers">
          {layers.map((ids, i) => (
            <li key={ids.join()} className="home-layer" style={{ '--home-layer': i } as CSSProperties}>
              <div className="home-container home-layer__inner">
                {ids.map((id) => (
                  <LayerLink key={id} id={id} />
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="home-container">
          <ul className="home-apart">
            {apart.map((id) => (
              <li key={id}>
                <LayerLink id={id} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
