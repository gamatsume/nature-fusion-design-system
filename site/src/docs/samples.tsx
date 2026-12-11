import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { MistSceneImage } from './mistEffects';
import { DeepWater, ThemeEffect, usePointerFollow, type DeepWaterPattern } from '@nf/effects';
import { Button } from '@nf/components/Button';
import { Card, type CardVariant } from '@nf/components/Card';
import { Carousel } from '@nf/components/Carousel';
import { Footer, type FooterProps, type FooterVariant } from '@nf/components/Footer';
import { Header, type HeaderVariant } from '@nf/components/Header';
import { Hero, type HeroVariant } from '@nf/components/Hero';
import { Navigation } from '@nf/components/Navigation';
import { Media } from '@nf/components/Media';
import { Reveal } from '@nf/components/Reveal';
import { SectionHeading } from '@nf/components/SectionHeading';
import { ToggleButton, ToggleButtonGroup } from '@nf/components/ToggleButton';
import { Link } from '@nf/components/Link';
import { Utakata } from '@nf/components/Utakata';
import { BubblesIcon } from '@nf/icons';
import waterPhoto from '../assets/images/footer/water.webp';

/* Example content shared by the component pages and the theme pages. Links stay on the page (#…). */

export const navItems = [
  { label: 'ホーム', href: '#sample-home', current: true },
  { label: 'サービス', href: '#sample-service' },
  { label: '事例', href: '#sample-works' },
  { label: '会社概要', href: '#sample-about' },
];

/** navLabel: name of the sample's navigation landmark (unique when a page shows several samples). */
export function SampleHeader({ variant, navLabel }: { variant?: HeaderVariant; navLabel?: string }) {
  return (
    <Header
      variant={variant}
      logo={<a href="#sample-home">Nature Fusion</a>}
      navigation={<Navigation items={navItems} aria-label={navLabel} />}
      skipTo="#sample-main"
    />
  );
}

/** Placeholder picture: hills and a sun in semantic colors (follows theme and mode). */
export function SampleScene() {
  const c = (role: string) => `var(--nf-color-${role})`;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill={c('surface-container-high-fill')} />
      <circle cx="290" cy="90" r="34" fill={c('primary-container-fill')} />
      <path d="M0 210q90-70 190-20t210-30v140H0z" fill={c('primary-fill')} opacity="0.5" />
      <path d="M0 250q120-50 230-10t170-10v70H0z" fill={c('primary-fill')} opacity="0.8" />
    </svg>
  );
}

/** Hero words: the shared (Ocean) ones, or Mist's for the Mist Theme page. */
const heroWords = {
  ocean: { title: '大きく、静かな海へ', lead: '自然の情景をウェブサイトに溶け込ませる。' },
  mist: { title: '霧の朝、庭は灰色になる', lead: '灰色の濃さと広い間だけで、ページを組む。' },
};

export function SampleHero({ variant, effect, words = 'ocean' }: { variant?: HeroVariant; effect?: ReactNode; words?: keyof typeof heroWords }) {
  return (
    <Hero
      variant={variant}
      media={variant === 'split' ? <Media decorative ratio="auto"><SampleScene /></Media> : undefined}
      headingLevel={2}
      eyebrow="Nature Fusion"
      title={heroWords[words].title}
      lead={heroWords[words].lead}
      effect={effect}
      background={words === 'mist' ? <MistSceneImage /> : undefined}
      actions={
        <>
          <Button>はじめる</Button>
          <Button variant="secondary">詳しく見る</Button>
        </>
      }
    />
  );
}

export function SampleFooter({
  variant,
  navigationLabel,
  ...more
}: { variant?: FooterVariant; navigationLabel?: string } & Pick<FooterProps, 'compactLayout' | 'density' | 'wordmark' | 'ambient'>) {
  return (
    <Footer
      {...more}
      variant={variant}
      navigationLabel={navigationLabel}
      logo={<a href="#sample-home">Nature Fusion</a>}
      description="Nature, fused into design"
      groups={[
        { title: 'サービス', links: [{ label: '制作', href: '#sample-make' }, { label: '運用', href: '#sample-run' }] },
        { title: '会社', links: [{ label: '会社概要', href: '#sample-about' }, { label: '採用', href: '#sample-jobs' }] },
        { title: 'サポート', links: [{ label: 'お問い合わせ', href: '#sample-contact' }, { label: 'プライバシー', href: '#sample-privacy' }] },
      ]}
      copyright="© 2026 Nature Fusion"
    />
  );
}

/** Footer, ocean, layout="stage": the words sunk in the scene, the water under it (DeepWater; runs on touch too). */
export function SampleFooterStage({ pattern = 'photo', still, navigationLabel }: { pattern?: DeepWaterPattern; still?: boolean; navigationLabel?: string }) {
  return (
    <Footer
      variant="ocean"
      layout="stage"
      navigationLabel={navigationLabel}
      logo={<a href="#sample-home">Nature Fusion</a>}
      logoVisibility="hidden"
      description="Nature, fused into design"
      groups={[
        { title: 'サービス', links: [{ label: '制作', href: '#sample-make' }, { label: '運用', href: '#sample-run' }] },
        { title: '会社', links: [{ label: '会社概要', href: '#sample-about' }, { label: '採用', href: '#sample-jobs' }] },
      ]}
      copyright="© 2026 Nature Fusion"
      mark={[0, 1, 2].map((i) => <BubblesIcon key={i} size={24} />)}
      credit={<>Built with <a href="#sample-home">Nature Fusion Design System</a></>}
      scene={<Utakata text="Into the deep" drive="rise" fit="width" />}
      effect={<DeepWater pattern={pattern} src={pattern === 'photo' ? waterPhoto : undefined} still={still} allowTouch />}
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
      {/* a humpback from the side (the shape of Whale Song's whalePath): long pectoral fin, horizontal flukes, the mouth line cut out */}
      <path
        d="M4 44C20 36 50 30 90 28C150 24 200 26 236 32L248 27 256 34C280 38 300 40 320 40L330 39C342 37 352 36 360 37C352 41 342 43 332 43L320 44C300 46 270 50 230 58C200 66 150 70 110 68C70 66 30 60 4 44ZM98 66C130 76 172 86 214 94C182 94 136 86 120 70ZM8 46C30 51 58 55 88 55C58 58 30 55 8 46Z"
        fillRule="evenodd"
        transform="translate(22 52) scale(0.78)"
        fill="var(--nf-color-secondary-fill)"
        opacity="0.8"
      />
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
  /* Mist's pictures: a garden in mist, in grays. Raked sand, one stone, three stones. */
  raked: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <path d="M0 51h320v2H0zM0 75h320v2H0zM0 99h320v2H0zM0 123h320v2H0zM0 147h320v2H0z" fill="var(--nf-color-on-surface-variant)" opacity="0.28" />
    </>
  ),
  stone: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <ellipse cx="166" cy="130" rx="64" ry="8" fill="var(--nf-color-on-surface-variant)" opacity="0.25" />
      <ellipse cx="160" cy="98" rx="56" ry="33" fill="var(--nf-color-on-surface-variant)" />
    </>
  ),
  stones: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <ellipse cx="92" cy="104" rx="40" ry="24" fill="var(--nf-color-on-surface-variant)" />
      <ellipse cx="196" cy="114" rx="24" ry="14" fill="var(--nf-color-on-surface-variant)" opacity="0.7" />
      <ellipse cx="254" cy="118" rx="14" ry="9" fill="var(--nf-color-on-surface-variant)" opacity="0.5" />
    </>
  ),
  /* two grounds one step apart, no line between them */
  edge: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <rect x="160" width="160" height="180" fill="var(--nf-color-surface-container-fill)" />
    </>
  ),
  /* three steps of gray, light to dark */
  steps: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <rect y="60" width="320" height="120" fill="var(--nf-color-surface-container-fill)" />
      <rect y="120" width="320" height="60" fill="var(--nf-color-surface-container-high-fill)" />
    </>
  ),
  /* one small stone in a wide ground */
  space: (
    <>
      <rect width="320" height="180" fill="var(--nf-color-surface-container-low-fill)" />
      <ellipse cx="252" cy="138" rx="18" ry="4" fill="var(--nf-color-on-surface-variant)" opacity="0.25" />
      <ellipse cx="250" cy="128" rx="16" ry="10" fill="var(--nf-color-on-surface-variant)" />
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

/** title: | marks where the line may break (<wbr>); the sample cards' titles break only there (keep-all, site.css) */
type SampleCard = { title: string; meta: string; text: string; scene: Scene; href: string };
const cards: SampleCard[] = [
  { title: '海面の光を|トークンにする', meta: 'Color', text: '冷たい光を primary に。', scene: 'surface', href: '#sample-card-1' },
  { title: 'クジラの青灰', meta: 'Color', text: '補助の色を体色から取る。', scene: 'whale', href: '#sample-card-2' },
  { title: '深さで影が変わる', meta: 'Motion', text: '高さと光から影を決める。', scene: 'deep', href: '#sample-card-3' },
  { title: '苔の密度', meta: '制作中', text: '小さな角と詰めた余白。', scene: 'surface', href: '#sample-card-4' },
  { title: '波の周期', meta: '2026', text: 'swell と settle の時間。', scene: 'whale', href: '#sample-card-5' },
  { title: '砂の粒', meta: '2025', text: '素材の面に細かな粒を重ねる。', scene: 'deep', href: '#sample-card-6' },
];

/** Mist's Theme page: six cards about mist, garden and space, each with its own picture (six fill every row of 1, 2 or 3 columns). */
export const mistSampleCards: SampleCard[] = [
  { title: '霧の中の石を|灰色の段にする', meta: 'Color', text: '白から黒までの灰色だけで組む。', scene: 'stone', href: '#sample-card-1' },
  { title: '砂紋の間隔', meta: 'Grid', text: '同じ間を空けて並べ、揃いを見せる。', scene: 'raked', href: '#sample-card-2' },
  { title: '動かない霧', meta: 'Motion', text: '影は短く、動きは小さく。', scene: 'stones', href: '#sample-card-3' },
  { title: '灰色の段で分ける', meta: '制作中', text: '面の違いを濃さだけで示す。', scene: 'steps', href: '#sample-card-4' },
  { title: '線のない境', meta: '2026', text: '枠の代わりに、地の濃さを1段変える。', scene: 'edge', href: '#sample-card-5' },
  { title: '広い余白', meta: '2025', text: '少ない部品を、間を空けて置く。', scene: 'space', href: '#sample-card-6' },
];

export function SampleCards({
  items = cards,
  count = 3,
  headingLevel,
  variant,
  media = true,
}: {
  /** Default: the shared six (Ocean's words first). */
  items?: SampleCard[];
  count?: number;
  headingLevel?: 2 | 3 | 4;
  variant?: CardVariant;
  /** false = cards without an image. */
  media?: boolean;
}) {
  return (
    <div className="doc-card-grid" data-variant={variant}>
      {items.slice(0, count).map((c) => (
        <Card
          key={c.href}
          variant={variant}
          title={c.title.split('|').flatMap((p, i) => (i ? [<wbr key={i} />, p] : [p]))}
          href={c.href}
          meta={c.meta}
          media={media ? <SampleMedia scene={c.scene} /> : undefined}
          headingLevel={headingLevel}
        >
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
          <p className="doc-carousel-slide__caption">{c.title.replace('|', '')}</p>
        </div>
      ))}
    </Carousel>
  );
}

/** Header + Hero + Cards + Footer, variants from the current theme. */
/** cards: the sample cards (default: the first three shared ones). Six fill every row whether the grid holds 1, 2 or 3 columns. */
/** words: the Hero's words ('mist' on Mist's Theme page). */
export function SampleSite({ cards: items = cards.slice(0, 3), words }: { cards?: SampleCard[]; words?: 'ocean' | 'mist' } = {}) {
  return (
    <div className="doc-sample-site">
      <SampleHeader />
      <div id="sample-main" tabIndex={-1}>
        <SampleHero effect={<ThemeEffect />} words={words} />
      </div>
      <div className="nf-container doc-sample-site__section">
        <SampleCards items={items} count={items.length} />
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
type StageRun = 'live' | 'demo' | 'still';
/**
 * Effect pages' sample. Touch or a dark ground: a virtual pointer moves it (demo; a real pointer would leave it empty or faint).
 * Reduced motion: one still frame. Otherwise it follows the pointer.
 */
export function EffectStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState<StageRun>('live');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const touch = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      const dark = getComputedStyle(el).colorScheme.includes('dark');
      setRun(reduced.matches ? 'still' : touch.matches || dark ? 'demo' : 'live');
    };
    update();
    const qs = [touch, reduced, scheme];
    qs.forEach((q) => q.addEventListener('change', update));
    // the site's mode switch: <html data-mode>
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme'] });
    return () => {
      qs.forEach((q) => q.removeEventListener('change', update));
      mo.disconnect();
    };
  }, []);
  const props = run === 'demo' ? { demo: true, allowTouch: true } : run === 'still' ? { still: true } : {};
  return (
    <div ref={ref} className="doc-effect-stage" data-run={run}>
      {Children.map(children, (c) => (isValidElement(c) && typeof c.type !== 'string' ? cloneElement(c, { key: run, ...props } as object) : c))}
    </div>
  );
}

export function MediaSamples() {
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-space-xs)', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', width: '100%' }}>
      <Media ratio="4 / 3" caption="丘と日の出（below）" label="丘と日の出の絵">
        <SampleScene />
      </Media>
      <Media ratio="16 / 9" caption="写真：海辺の朝" captionPlacement="overlay" rounded label="海辺の朝の絵">
        <SampleScene />
      </Media>
      <Media ratio="1 / 1" caption="画像なし（placeholder）" />
    </div>
  );
}

export function SectionHeadingSample({ lead }: { lead?: boolean }) {
  return (
    <div style={{ width: '100%' }}>
      <SectionHeading
        eyebrow="Journal"
        title="季節のたより"
        lead={lead ? '工房と海辺の、月に一度の記録。' : undefined}
        actions={<Link href="#sample-journal">すべて見る</Link>}
      />
    </div>
  );
}

export function RevealSample() {
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-space-xs)', width: '100%' }}>
      {['ひとつめ', 'ふたつめ', 'みっつめ'].map((t) => (
        <Reveal key={t} style={{ padding: 'var(--nf-space-xs)', borderRadius: 'var(--nf-shape-corner-m)', background: 'var(--nf-color-surface-container-fill)' }}>
          {t}
        </Reveal>
      ))}
    </div>
  );
}

export function ToggleButtonSample() {
  const [on, setOn] = useState(false);
  return (
    <ToggleButton pressed={on} onPressedChange={setOn}>
      お気に入り
    </ToggleButton>
  );
}

export function ToggleButtonGroupSample({ multiple }: { multiple?: boolean }) {
  const [value, setValue] = useState<string[]>(multiple ? ['ki'] : ['all']);
  const items = multiple
    ? [{ value: 'utsuwa', label: '器' }, { value: 'nuno', label: '布' }, { value: 'ki', label: '木' }]
    : [{ value: 'all', label: 'すべて' }, { value: 'day', label: '昼' }, { value: 'night', label: '夜' }];
  return (
    <ToggleButtonGroup aria-label={multiple ? '素材' : '時間帯'} multiple={multiple} value={value} onValueChange={(v) => (multiple || v.length ? setValue(v) : undefined)}>
      {items.map((i) => (
        <ToggleButton key={i.value} value={i.value} size="s">
          {i.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
