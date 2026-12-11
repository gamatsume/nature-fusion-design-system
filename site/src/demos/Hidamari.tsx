import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { NatureTheme } from '@nf/themes';
import type { MotionName, ThemeName } from '@nf/tokens';
import { Accordion, AccordionItem } from '@nf/components/Accordion';
import { Alert } from '@nf/components/Alert';
import { AnchorNav } from '@nf/components/AnchorNav';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Checkbox } from '@nf/components/Checkbox';
import { Dialog, DialogClose } from '@nf/components/Dialog';
import { Footer } from '@nf/components/Footer';
import { Header } from '@nf/components/Header';
import { Hero } from '@nf/components/Hero';
import { Link } from '@nf/components/Link';
import { Radio, RadioGroup } from '@nf/components/Radio';
import { useReveal } from '@nf/components/Reveal';
import { Section } from '@nf/components/Section';
import { Select } from '@nf/components/Select';
import { Switch } from '@nf/components/Switch';
import { Tabs } from '@nf/components/Tabs';
import { TextField } from '@nf/components/TextField';
import { ToggleButton, ToggleButtonGroup } from '@nf/components/ToggleButton';
import { Tooltip } from '@nf/components/Tooltip';
import { Komorebi } from '@nf/effects';
import { InfoIcon, MoonIcon, SunIcon } from '@nf/icons';
import { Bellflower, DemoImage, type DemoScene } from './DemoImage';
import { DemoShell, useInitialMode, useMediaQuery } from './DemoShell';
import './hidamari.css';

/* Hidamari (陽だまり): the design system walked through on one page, top layer to bottom. Theme: base. */

const toc = [
  { id: 'observe', label: '観察' },
  { id: 'words', label: '言葉' },
  { id: 'effect', label: 'Effect' },
  { id: 'parts', label: '部品' },
  { id: 'themes', label: 'Theme' },
  { id: 'demos', label: 'デモ' },
];

function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <Bellflower />
    </svg>
  );
}

const Logo = () => (
  <a href="#top" className="hd-logo">
    <Mark className="hd-logo__mark" />
    陽だまり<span className="hd-logo__en">HIDAMARI</span>
  </a>
);

/* ---------- 01 observation → word → value ---------- */

const observations: { scene: DemoScene; caption: string; seen: string; word: string; value: string; to: string }[] = [
  { scene: 'petal', caption: '仮の図：開いた桔梗の花。五枚の花びらの深い青紫', seen: '庭の桔梗は、日なたでも深く沈んだ青紫に見える。', word: '紺桔梗', value: '--nf-color-primary-fill', to: '#color' },
  { scene: 'wall', caption: '仮の図：漆喰の壁に左上から光が差し、器の影が右下へ落ちる', seen: '昼の工房。光は左上から差し、器の影は右下へ短く落ちる。', word: '斜めの光', value: '--nf-light-angle: 27deg', to: '#light' },
  { scene: 'ripple', caption: '仮の図：藍甕の水面に、ゆっくり広がる波紋', seen: '藍甕に指を入れると、波紋がゆっくり広がり、静かに止まる。', word: 'うねり', value: '--nf-motion-swell-*', to: '#motion' },
  { scene: 'dapple', caption: '仮の図：葉の影ごしに、工房の床に落ちる光のまだら', seen: '風が吹くと、床の光のまだらが少し遅れて揺れる。', word: '木漏れ日', value: 'Komorebi（follow = swell）', to: '#effect' },
];

/* ---------- 02 Style ---------- */

const swatches = [
  { role: 'primary', label: 'primary' },
  { role: 'primary-container', label: 'primary-container' },
  { role: 'secondary', label: 'secondary' },
  { role: 'secondary-container', label: 'secondary-container' },
  { role: 'tertiary', label: 'tertiary' },
  { role: 'tertiary-container', label: 'tertiary-container' },
  { role: 'surface-container-low', label: 'surface-container-low' },
  { role: 'surface-container-high', label: 'surface-container-high' },
];

const typeScale: { token: string; sample: string }[] = [
  { token: 'display-sm', sample: '陽だまり' },
  { token: 'headline', sample: '観察を、言葉に。' },
  { token: 'title-lg', sample: '桔梗の青と、斜めの光' },
  { token: 'body-md', sample: '光は左上から差し、影は右下へ短く落ちる。' },
  { token: 'label-md', sample: 'LABEL　ラベル' },
];

const spaces = ['3xs', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl'];

const motions: { name: MotionName; ja: string; use: string }[] = [
  { name: 'shimmer', ja: 'きらめき', use: '知らせる' },
  { name: 'surface', ja: '浮上', use: 'つなぐ' },
  { name: 'swell', ja: 'うねり', use: 'つなぐ（大きな面）' },
  { name: 'settle', ja: '着地', use: 'つなぐ（消える）' },
  { name: 'current', ja: '潮流', use: 'つなぐ（位置）' },
];

function Block({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="nf-grid hd-block nf-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="nf-col-span-pc-4 hd-block__head">
        <h3 className="hd-block__title" id={`${id}-title`}>{title}</h3>
        {lead && <p className="hd-block__lead">{lead}</p>}
      </div>
      <div className="nf-col-span-pc-8">{children}</div>
    </section>
  );
}

function MotionLanes() {
  const [played, setPlayed] = useState(false);
  const [slow, setSlow] = useState(false);
  // the values of the five names, read from the page (follow the theme)
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const css = getComputedStyle(el);
    const read = (k: string) => css.getPropertyValue(k).trim();
    setValues(Object.fromEntries(motions.map((m) => [m.name, `${read(`--nf-motion-${m.name}-duration`)}・${read(`--nf-motion-${m.name}-easing`)}`])));
  }, []);
  return (
    <div ref={ref} className="hd-motion" data-played={played || undefined} data-slow={slow || undefined}>
      <ul className="hd-motion__lanes">
        {motions.map((m) => (
          <li key={m.name} className="hd-motion__lane" data-motion={m.name}>
            <span className="hd-motion__name">
              <code>{m.name}</code> {m.ja}
            </span>
            <span className="hd-motion__track" aria-hidden="true">
              <span className="hd-motion__dot" />
            </span>
            <span className="hd-motion__use">{m.use}</span>
            <code className="hd-motion__value" title={values[m.name]}>{values[m.name] ?? ''}</code>
          </li>
        ))}
      </ul>
      <div className="hd-motion__controls">
        <Button variant="secondary" size="s" onClick={() => setPlayed((p) => !p)}>
          {played ? '戻す' : '5つを同時に動かす'}
        </Button>
        <Switch checked={slow} onCheckedChange={setSlow}>
          スロー（× 4）
        </Switch>
      </div>
    </div>
  );
}

/* ---------- 03 Effect ---------- */

function EffectStage({ mode }: { mode: 'light' | 'dark' }) {
  const fine = useMediaQuery('(pointer: fine)');
  const [live, setLive] = useState(false);
  return (
    <NatureTheme theme="base" mode={mode} scope="element" className="hd-effect__stage">
      <div className="hd-effect__field" data-live={live || undefined} onPointerEnter={() => fine && setLive(true)} onPointerLeave={() => setLive(false)}>
        {/* live while the pointer is over the stage; otherwise one still frame (touch, reduced motion) */}
        <Komorebi key={live ? 'live' : 'still'} still={!live} />
        <div className="hd-effect__note">
          <p className="hd-effect__name">
            Komorebi<span>木漏れ日</span>
          </p>
          <p>{mode === 'light' ? '葉の影ごしの光が、ポインタを遅れて追う。' : '夜は、窯の灯りが小さく揺れる。'}</p>
        </div>
      </div>
    </NatureTheme>
  );
}

/* ---------- 04 parts ---------- */

const origins = [
  { label: '信楽（滋賀）', value: 'shigaraki' },
  { label: '徳島', value: 'tokushima' },
  { label: '飛騨（岐阜）', value: 'hida' },
];

/** Columns of the page grid: one part a column (2 / 2 / 3 a row); wide = the full row below wide pc, full = at every width. */
const partSpan = {
  normal: 'nf-col-span-tablet-4 nf-col-span-pc-6 nf-col-span-wide-4',
  wide: 'nf-col-span-tablet-8 nf-col-span-pc-12 nf-col-span-wide-4',
  full: 'nf-col-span-full',
};

function Part({ name, path, wide, full, children }: { name: string; path: string; wide?: boolean; full?: boolean; children: ReactNode }) {
  return (
    <li className={`${partSpan[full ? 'full' : wide ? 'wide' : 'normal']} hd-part nf-reveal`} data-wide={wide || full || undefined}>
      <h3 className="hd-part__name">
        <Link render={<RouterLink to={path} />}>{name}</Link>
      </h3>
      <div className="hd-part__body">{children}</div>
    </li>
  );
}

function PartsGallery() {
  const [kind, setKind] = useState<string[]>(['utsuwa']);
  const [wrapped, setWrapped] = useState(false);
  return (
    <ul className="nf-grid hd-parts">
      <Part name="Button" path="/components/button">
        <div className="hd-row">
          <Button>包む</Button>
          <Button variant="secondary">戻る</Button>
        </div>
      </Part>
      <Part name="ToggleButton" path="/components/toggle-button">
        <ToggleButtonGroup aria-label="素材" value={kind} onValueChange={(v) => v.length && setKind(v)}>
          <ToggleButton value="utsuwa" size="s">器</ToggleButton>
          <ToggleButton value="nuno" size="s">布</ToggleButton>
          <ToggleButton value="ki" size="s">木</ToggleButton>
        </ToggleButtonGroup>
      </Part>
      <Part name="Switch" path="/components/switch">
        <Switch defaultChecked description="昼の光を入れる。">窓を開ける</Switch>
      </Part>
      <Part name="Checkbox" path="/components/checkbox">
        <Checkbox defaultChecked>藍を建てる</Checkbox>
      </Part>
      <Part name="Radio" path="/components/radio-group">
        <RadioGroup label="時間帯" name="hd-time" defaultValue="noon">
          <Radio value="morning">朝</Radio>
          <Radio value="noon">昼</Radio>
          <Radio value="evening">夕</Radio>
        </RadioGroup>
      </Part>
      <Part name="Select" path="/components/select">
        <Select label="産地" name="hd-origin" items={origins} defaultValue="shigaraki" />
      </Part>
      <Part name="TextField" path="/components/text-field">
        <TextField label="器の名前" name="hd-name" placeholder="藍釉の飯碗" />
      </Part>
      <Part name="Tooltip" path="/components/tooltip">
        <div className="hd-row">
          <Tooltip content="27deg：左上から">
            <Button variant="secondary" size="s" aria-label="光の向き">
              <InfoIcon />
            </Button>
          </Tooltip>
          {/* touch: the tooltip does not open; the same words beside the button */}
          <span className="hd-tip-note">27deg：左上から</span>
        </div>
      </Part>
      <Part name="Dialog" path="/components/dialog">
        <Dialog
          trigger={<Button variant="secondary">器を包む</Button>}
          title="藍染の風呂敷で包む"
          description="贈りものの包み。のしとカードは無料。"
          onOpenChangeComplete={(o) => !o && setWrapped(false)}
          footer={
            <>
              <DialogClose render={<Button variant="secondary" />}>やめる</DialogClose>
              <Button onClick={() => setWrapped(true)}>包む</Button>
            </>
          }
        >
          <p className="demo-status" role="status">
            {wrapped ? '包みました。（デモのため、何も送られません）' : ''}
          </p>
        </Dialog>
      </Part>
      <Part name="Badge" path="/dashboard/badge">
        <div className="hd-row">
          <Badge>定番</Badge>
          <Badge tone="accent">新入荷</Badge>
          <Badge variant="outline">数量限定</Badge>
        </div>
      </Part>
      <Part name="Tabs" path="/components/tabs" wide>
        <Tabs
          aria-label="道具の種類"
          items={[
            { value: 'utsuwa', label: '器', content: <p>信楽の土に、藍の釉を一度だけ掛ける。</p> },
            { value: 'nuno', label: '布', content: <p>藍の甕に10回あまりくぐらせる。</p> },
            { value: 'ki', label: '木と竹', content: <p>栗の木を割り、2年かけて乾かす。</p> },
          ]}
        />
      </Part>
      <Part name="Accordion" path="/components/accordion" wide>
        <Accordion>
          <AccordionItem value="care" title="土ものの器のお手入れ">
            使う前に水にくぐらせ、使ったらよく乾かす。
          </AccordionItem>
          <AccordionItem value="repair" title="欠けたときは">
            金継ぎで直す。仕上がりまで3か月。
          </AccordionItem>
        </Accordion>
      </Part>
      <Part name="Alert" path="/components/alert" full>
        <Alert title="窯出しは土曜の午後">冷めるまで3日。窯の前は熱いので、近づかない。</Alert>
      </Part>
    </ul>
  );
}

/* ---------- 05 themes ---------- */

const themeScenes: { theme: ThemeName; label: string; seen: string }[] = [
  { theme: 'base', label: 'Base', seen: '昼の工房。紺桔梗の器に、左上から柔らかい光。' },
  { theme: 'ocean', label: 'Ocean', seen: '深い海。真上からの光の筋の中を、ゆっくり泳ぐ。' },
  { theme: 'moss', label: 'Moss', seen: '雨上がりの苔庭。小さく、細かく、速い。' },
];

function ThemePreview({ theme, seen, mode }: { theme: ThemeName; seen: string; mode: 'light' | 'dark' }) {
  return (
    <NatureTheme theme={theme} mode={mode} scope="element" className="hd-theme">
      <p className="hd-theme__seen">{seen}</p>
      <ul className="hd-theme__chips" aria-hidden="true">
        {['primary', 'secondary', 'tertiary', 'surface-container'].map((r) => (
          <li key={r} style={{ '--hd-chip': `var(--nf-color-${r}-fill)` } as CSSProperties} />
        ))}
      </ul>
      <div className="hd-theme__card">
        <p className="hd-theme__eyebrow">同じ部品</p>
        <p className="hd-theme__title">今日の道具</p>
        <div className="hd-row">
          <Button size="s" tabIndex={-1} nativeButton={false} render={<span />}>
            見る
          </Button>
          <Badge tone="accent">新入荷</Badge>
        </div>
      </div>
    </NatureTheme>
  );
}

/* ---------- 06 demos ---------- */

const demoLinks: { slug: string; name: string; ja: string; theme: ThemeName; text: string }[] = [
  { slug: 'kikyo', name: 'Kikyo', ja: '桔梗', theme: 'base', text: '工芸・暮らしの道具のブランドサイト。' },
  { slug: 'whale-song', name: 'Whale Song', ja: '鯨の歌', theme: 'ocean', text: '海洋研究とホエールウォッチングの財団。' },
  { slug: 'kokeniwa', name: 'Kokeniwa', ja: '苔庭の手帳', theme: 'moss', text: '苔庭を手入れする人のダッシュボード。' },
];

export default function Hidamari() {
  const [mode, setMode] = useInitialMode();
  const [effectMode, setEffectMode] = useState<string[]>(() => [mode]);
  const ref = useReveal<HTMLDivElement>();
  const compactHeader = useMediaQuery('(max-width: 1023px)');
  const dark = mode === 'dark';
  return (
    <DemoShell theme="base" mode={mode} name="hidamari" motion title="陽だまり HIDAMARI — Nature Fusion の見本帖">
      <div ref={ref} className="hidamari" id="top">
        <Header
          logo={<Logo />}
          actions={
            <Button size={compactHeader ? 'm' : 's'} variant="secondary" onClick={() => setMode(dark ? 'light' : 'dark')} className="hd-mode">
              {dark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
              <span className="hd-mode__text">{dark ? '昼の表示' : '夜の表示'}</span>
            </Button>
          }
          skipTo="#hd-main"
        />

        <main id="hd-main" tabIndex={-1} className="demo-main">
          <Hero
            className="hd-hero"
            eyebrow="Nature Fusion Design System の見本帖"
            title={
              <>
                観察を、言葉に。
                <br />
                言葉を、形に。
              </>
            }
            lead={
              <>
                桔梗の青、左上からの光、水面の揺れ。見たものが<span className="hd-nowrap">トークン・</span>
                <span className="hd-nowrap">部品・</span>
                <span className="hd-nowrap">Theme</span> になるまでを、1ページでたどる。
              </>
            }
            actions={
              <>
                <Button nativeButton={false} render={<a href="#observe" />}>
                  観察から見る
                </Button>
                <Link render={<RouterLink to="/principles/overview" />}>原則を読む</Link>
              </>
            }
            effect={<Komorebi />}
            background={<DemoImage scene="shelf" focus="xMaxYMid" fill caption="仮の図：藍釉の碗と一輪の桔梗に、斜めの光の帯が差す工房の棚" captionPosition={compactHeader ? 'top-end' : 'bottom-end'} className="hd-hero__image" />}
          />

          <div className="hd-body" style={{ '--nf-anchor-nav-top': 'var(--nf-header-height)' } as CSSProperties}>
            <AnchorNav items={toc} title="見本帖" label="見本帖の目次" className="hd-toc" />
            <div className="hd-sections">
              <Section id="observe" number="01" eyebrow="観察" title="見たものから、はじめる。">
                <ol className="nf-grid hd-observe">
                  {observations.map((o, i) => (
                    <li key={o.scene} className="nf-col-span-tablet-4 nf-col-span-pc-6 nf-col-span-wide-3 hd-observe__item nf-reveal" style={{ '--hd-i': i } as CSSProperties}>
                      <DemoImage scene={o.scene} ratio="4 / 5" caption={o.caption} meaningful />
                      <p className="hd-observe__seen">{o.seen}</p>
                      <p className="hd-observe__chain">
                        <span className="hd-observe__word">{o.word}</span>
                        <span aria-hidden="true">→</span>
                        <a href={o.to} className="hd-observe__value">
                          <code>{o.value}</code>
                        </a>
                      </p>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section id="words" number="02" eyebrow="言葉（Style）" title="言葉は、値になる。">
                <div className="hd-words">
                  <Block id="color" title="色" lead="紺桔梗を基準に、役割で名付ける。面と文字は組で使う。">
                    <ul className="nf-grid hd-swatches">
                      {swatches.map((s) => (
                        <li key={s.role} className="nf-col-span-2 nf-col-span-pc-3 hd-swatch" style={{ '--hd-fill': `var(--nf-color-${s.role}-fill)`, '--hd-on': `var(--nf-color-${s.role}-on-fill)` } as CSSProperties}>
                          <span className="hd-swatch__aa" aria-hidden="true">Aa</span>
                          <code>{s.label}</code>
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block id="type" title="文字">
                    <ul className="hd-type">
                      {typeScale.map((t) => (
                        <li key={t.token} className="hd-type__row" style={{ '--hd-size': `var(--nf-typescale-${t.token}-size)`, '--hd-lh': `var(--nf-typescale-${t.token}-line-height)` } as CSSProperties}>
                          <code className="hd-type__token">{t.token}</code>
                          <span className="hd-type__sample">{t.sample}</span>
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block id="dimension" title="Dimension" lead="余白は画面の幅で伸び縮みする。名前は同じ。">
                    <ul className="hd-space">
                      {spaces.map((s) => (
                        <li key={s} className="hd-space__row">
                          <code>space-{s}</code>
                          <span className="hd-space__bar" style={{ '--hd-space': `var(--nf-space-${s})` } as CSSProperties} aria-hidden="true" />
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block id="light" title="光" lead="光は左上から1つ。影は右下へ落ち、高さで深くなる。">
                    <div className="hd-light">
                      <div className="hd-light__dial" aria-hidden="true">
                        <span className="hd-light__ray" />
                      </div>
                      <ul className="hd-light__levels">
                        {[0, 1, 2].map((l) => (
                          <li key={l} className="hd-light__level" style={{ '--hd-shadow': `var(--nf-elevation-level${l})` } as CSSProperties}>
                            <code>level{l}</code>
                          </li>
                        ))}
                      </ul>
                      <p className="hd-light__values">
                        <code>--nf-light-angle</code> 27deg・<code>--nf-light-intensity</code> {dark ? '1' : '0.35'}
                      </p>
                    </div>
                  </Block>
                  <Block id="motion" title="動き">
                    <MotionLanes />
                  </Block>
                </div>
              </Section>

              <Section
                id="effect"
                number="03"
                eyebrow="Effect"
                title="光が、指先を追う。"
                actions={
                  <ToggleButtonGroup aria-label="Effect の時間帯" value={effectMode} onValueChange={(v) => v.length && setEffectMode(v)}>
                    <ToggleButton value="light" size="s">昼</ToggleButton>
                    <ToggleButton value="dark" size="s">夜</ToggleButton>
                  </ToggleButtonGroup>
                }
              >
                <EffectStage mode={effectMode[0] === 'dark' ? 'dark' : 'light'} />
              </Section>

              <Section id="parts" number="04" eyebrow="部品" title="名前だけで、組む。">
                <PartsGallery />
              </Section>

              <Section id="themes" number="05" eyebrow="Theme" title="同じ名前、ちがう情景。">
                <div className="nf-reveal">
                  <Tabs
                    aria-label="Theme"
                    className="hd-themes"
                    items={themeScenes.map((t) => ({ value: t.theme, label: t.label, content: <ThemePreview theme={t.theme} seen={t.seen} mode={mode} /> }))}
                  />
                </div>
              </Section>

              <Section id="demos" number="06" eyebrow="デモ" title="情景を、サイトで。">
                <ul className="nf-grid hd-demos">
                  {demoLinks.map((d) => (
                    <li key={d.slug} className="nf-col-span-tablet-4 nf-col-span-pc-4 nf-reveal">
                      <Card
                        title={d.name}
                        headingLevel={3}
                        linkRender={<RouterLink to={`/demos/${d.slug}`} />}
                        meta={`${d.ja}｜Theme：${d.theme === 'base' ? 'Base' : d.theme === 'ocean' ? 'Ocean' : 'Moss'}`}
                        media={
                          <NatureTheme theme={d.theme} mode={mode} scope="element" className="hd-demo__ground">
                            <span className="hd-demo__ja" aria-hidden="true">{d.ja}</span>
                          </NatureTheme>
                        }
                      >
                        <p>{d.text}</p>
                      </Card>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          </div>
        </main>

        <Footer
          logo={<Logo />}
          description="Nature Fusion Design System を、1ページでたどる見本帖。"
          groups={[
            { title: 'このページ', links: toc.map((t) => ({ label: t.label, href: `#${t.id}` })) },
            { title: '言葉', links: [{ label: '色', href: '#color' }, { label: '文字', href: '#type' }, { label: 'Dimension', href: '#dimension' }, { label: '光', href: '#light' }, { label: '動き', href: '#motion' }] },
          ]}
          copyright={
            <>
              © 2026 Nature Fusion Design System<span className="demo-fiction">陽だまりは見本のためのページ。登場する工房・産地の話は架空。</span>
            </>
          }
        />
      </div>
    </DemoShell>
  );
}
