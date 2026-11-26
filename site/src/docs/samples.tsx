import { useId, useRef, type ReactNode } from 'react';
import { ThemeEffect, usePointerFollow } from '@nf/effects';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Carousel } from '@nf/components/Carousel';
import { Footer, type FooterVariant } from '@nf/components/Footer';
import { Header, type HeaderVariant } from '@nf/components/Header';
import { Hero, type HeroVariant } from '@nf/components/Hero';
import { Navigation } from '@nf/components/Navigation';

/* Example content shared by the component pages and the theme pages. Links stay on the page (#…). */

export const navItems = [
  { label: 'ホーム', href: '#sample-home', current: true },
  { label: 'サービス', href: '#sample-service' },
  { label: '事例', href: '#sample-works' },
  { label: '会社概要', href: '#sample-about' },
];

export function SampleHeader({ variant }: { variant?: HeaderVariant }) {
  return (
    <Header
      variant={variant}
      logo={<a href="#sample-home">Nature Fusion</a>}
      navigation={<Navigation items={navItems} />}
      skipTo="#sample-main"
    />
  );
}

export function SampleHero({ variant, effect }: { variant?: HeroVariant; effect?: ReactNode }) {
  return (
    <Hero
      variant={variant}
      headingLevel={2}
      eyebrow="Nature Fusion"
      title="大きく、静かな海へ"
      lead="自然の情景をウェブサイトに溶け込ませる。"
      effect={effect}
      actions={
        <>
          <Button>はじめる</Button>
          <Button variant="secondary">詳しく見る</Button>
        </>
      }
    />
  );
}

export function SampleFooter({ variant }: { variant?: FooterVariant }) {
  return (
    <Footer
      variant={variant}
      logo={<a href="#sample-home">Nature Fusion</a>}
      description="自然をデザインシステムに。"
      groups={[
        { title: 'サービス', links: [{ label: '制作', href: '#sample-make' }, { label: '運用', href: '#sample-run' }] },
        { title: '会社', links: [{ label: '会社概要', href: '#sample-about' }, { label: '採用', href: '#sample-jobs' }] },
        { title: 'サポート', links: [{ label: 'お問い合わせ', href: '#sample-contact' }, { label: 'プライバシー', href: '#sample-privacy' }] },
      ]}
      copyright="© 2026 Nature Fusion"
    />
  );
}

/** Decorative scenes drawn with semantic colors (no external images). */
const scenes = (id: string) => ({
  surface: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-primary-container-fill)" />
      <path d="M0 70q40-14 80 0t80 0 80 0 80 0v110H0z" fill="var(--nf-color-surface-container-fill)" />
      <path d="M0 100q40-12 80 0t80 0 80 0 80 0v80H0z" fill="var(--nf-color-primary-fill)" opacity="0.35" />
    </>
  ),
  whale: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-fill)" />
      <path d="M40 104c0-24 40-42 100-40 50 2 78 16 108 6 6-10 18-18 34-18-6 6-10 14-10 20 10 2 18 8 24 18-16 2-30-2-40-8-30 30-90 44-150 40-40-2-66-6-66-18z" fill="var(--nf-color-secondary-fill)" opacity="0.8" />
      <circle cx="70" cy="100" r="3" fill="var(--nf-color-surface-container-fill)" />
    </>
  ),
  deep: (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--nf-color-primary-container-fill)" />
          <stop offset="1" stopColor="var(--nf-color-surface-container-low-fill)" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${id})`} />
      <path d="M120 0h30l40 180h-110zM210 0h14l30 180h-50z" fill="var(--nf-color-primary-fill)" opacity="0.12" />
    </>
  ),
});
export type Scene = keyof ReturnType<typeof scenes>;

export function SampleMedia({ scene }: { scene: Scene }) {
  const id = useId();
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {scenes(id)[scene]}
    </svg>
  );
}

const cards: { title: string; meta: string; text: string; scene: Scene; href: string }[] = [
  { title: '海面の光をトークンにする', meta: 'Color', text: '冷たい光を primary に。', scene: 'surface', href: '#sample-card-1' },
  { title: 'クジラの青灰', meta: 'Color', text: '補助の色を体色から取る。', scene: 'whale', href: '#sample-card-2' },
  { title: '深さで影が変わる', meta: 'Motion', text: '高さと光から影を決める。', scene: 'deep', href: '#sample-card-3' },
];

export function SampleCards({ count = 3 }: { count?: number }) {
  return (
    <div className="doc-card-grid">
      {cards.slice(0, count).map((c) => (
        <Card key={c.href} title={c.title} href={c.href} meta={c.meta} media={<SampleMedia scene={c.scene} />}>
          <p>{c.text}</p>
        </Card>
      ))}
    </div>
  );
}

export function SampleCarousel() {
  return (
    <Carousel label="注目の事例">
      {cards.map((c) => (
        <div key={c.href} className="doc-carousel-slide">
          <SampleMedia scene={c.scene} />
          <p className="doc-carousel-slide__caption">{c.title}</p>
        </div>
      ))}
    </Carousel>
  );
}

/** Header + Hero + Cards + Footer, variants from the current theme. */
export function SampleSite() {
  return (
    <div className="doc-sample-site">
      <SampleHeader />
      <div id="sample-main" tabIndex={-1}>
        <SampleHero effect={<ThemeEffect />} />
      </div>
      <div className="nf-container doc-sample-site__section">
        <SampleCards />
      </div>
      <SampleFooter />
    </div>
  );
}

/** pointerFollow on a plain box: a dot at (--nf-pointer-x, --nf-pointer-y). */
export function PointerFollowDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerFollow(ref);
  return (
    <div ref={ref} className="doc-pointer-demo" aria-hidden="true" data-enabled={enabled || undefined}>
      <span className="doc-pointer-demo__dot" />
      <span className="doc-pointer-demo__state">{enabled ? 'on' : 'off'}</span>
    </div>
  );
}

/** Ocean surface for an effect preview. */
export function EffectStage({ children }: { children: ReactNode }) {
  return <div className="doc-effect-stage">{children}</div>;
}
