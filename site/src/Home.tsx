import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { NatureTheme, useNatureTheme } from '@nf/themes';
import { themeNames } from '@nf/tokens';
import { Button } from '@nf/components/Button';
import { Badge } from '@nf/components/Badge';
import { CheckIcon, ChevronRightIcon, ExternalIcon } from '@nf/components/_shared/icons';
import { Link as NfLink } from '@nf/components/Link';
import { sectionHome, sections } from './nav';
import { ThemeScene } from './ThemeScene';
import './home.css';

interface Entry {
  to: string;
  label: string;
  description: string;
  beta?: boolean;
}

const extra: Record<string, Entry> = {
  demos: { to: '/demos', label: 'Demos', description: 'Theme ごとのウェブサイトのサンプル' },
  playground: { to: '/playground', label: 'Playground', description: 'Effect の実験室', beta: true },
};

const entry = (key: string): Entry => {
  const s = sections.find((x) => x.id === key);
  return s ? { to: sectionHome(s), label: s.label, description: s.description } : extra[key];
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
  principles: <span className="home-sample__word">自然</span>,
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
  assets: <span className="home-sample__wordmark">Nature Fusion</span>,
};

function LayerLink({ id }: { id: string }) {
  const { to, label, description, beta } = entry(id);
  const sample = samples[id];
  return (
    <Link to={to} className="home-layer__link" data-soon={id === 'icons' || undefined}>
      <span className="home-layer__label">
        {label}
        {beta && <span className="site-sections__beta">Beta</span>}
      </span>
      <span className="home-layer__description">{description}</span>
      {sample && (
        <span className="home-layer__sample" aria-hidden="true">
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
          <p className="home-scene__en" lang="en">
            Nature, fused into design
          </p>
          <h1 id="home-thesis" className="home-scene__title">
            <span>自然を、</span>
            <span>Designに</span>
            <span>溶け合わせて</span>
          </h1>
          <p className="home-scene__lead">自然の観察から取り出した言葉を、トークン・部品・Effect・Theme として形にしたデザインシステム。</p>
          <div className="home-scene__actions">
            <Button nativeButton={false} render={<Link to="/principles/getting-started" />}>
              Getting started
            </Button>
            <NfLink render={<Link to="/principles/overview" />}>原則を読む</NfLink>
          </div>
          <p className="home-scene__note">React と Base UI で作り、トークンを CSS・TypeScript・Tailwind から使う。</p>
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
