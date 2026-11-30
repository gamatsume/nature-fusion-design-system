import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { Form } from '@base-ui/react/form';
import { Accordion, AccordionItem } from '@nf/components/Accordion';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Carousel } from '@nf/components/Carousel';
import { Checkbox } from '@nf/components/Checkbox';
import { Dialog, DialogClose } from '@nf/components/Dialog';
import { Footer } from '@nf/components/Footer';
import { Header } from '@nf/components/Header';
import { Hero } from '@nf/components/Hero';
import { SectionHeading } from '@nf/components/SectionHeading';
import { useReveal } from '@nf/components/Reveal';
import { Link } from '@nf/components/Link';
import { Navigation } from '@nf/components/Navigation';
import { Radio, RadioGroup } from '@nf/components/Radio';
import { Select } from '@nf/components/Select';
import { Tabs } from '@nf/components/Tabs';
import { TextField } from '@nf/components/TextField';
import { DemoShell, LetterForm, useSectionSpy, withLocation, Summary, formValues, upcomingDates, useHashAccordion, useInitialMode, useMediaQuery } from './DemoShell';
import { ThemeEffect } from '@nf/effects';
import { Bellflower, DemoImage, type DemoScene } from './DemoImage';

/* Kikyo (桔梗): a fictional brand of crafts and daily tools. Theme: base. */

const nav = [
  { label: '器ができるまで', href: '#process' },
  { label: '道具', href: '#tools' },
  { label: '工房の四季', href: '#seasons' },
  { label: '工房見学', href: '#visit' },
  { label: 'よくある質問', href: '#faq' },
];

function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <Bellflower />
    </svg>
  );
}

const sunIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
  </svg>
);
const moonIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
);

/** Section heading: small Japanese label + title. */
function Heading({ id, label, children, more }: { id: string; label: string; children: ReactNode; more?: ReactNode }) {
  return (
    <SectionHeading className="demo-heading nf-reveal" id={id} eyebrow={label} title={children} actions={more} />
  );
}

const steps: { n: string; kanji: string; title: string; text: string; scene: DemoScene }[] = [
  { n: '01', kanji: '土', title: '土を寝かせる', text: '信楽の土を、ひと冬かけて寝かせる。粘りが出るまで、待つ。', scene: 'clay' },
  { n: '02', kanji: '轆轤', title: '轆轤で挽く', text: '一日に挽けるのは30碗ほど。手の記憶で、厚みをそろえる。', scene: 'throw' },
  { n: '03', kanji: '釉', title: '藍釉をかける', text: '素焼きの器を、藍の釉に一息で沈める。濃淡はこの一瞬で決まる。', scene: 'glaze' },
  { n: '04', kanji: '窯', title: '窯で焼く', text: '1,250度で30時間。火を止めてから、3日かけて冷ます。', scene: 'fire' },
];

type Tool = {
  title: string; kind: 'utsuwa' | 'nuno' | 'ki'; meta: string; price: string; note: string; scene: DemoScene; caption: string; tag?: string;
  detail: string; size: string; care: string;
};

const tools: Tool[] = [
  { title: '藍釉の飯碗', kind: 'utsuwa', meta: '器｜桔梗 信楽工房', price: '¥4,400', note: '手に収まる、径11.5cm。', scene: 'bowl', caption: '仮の図：藍釉の飯碗', tag: '定番', detail: '信楽の土に、藍の釉を一度だけ掛けた飯碗。縁の釉だまりが、器ごとに違う表情になります。', size: '径11.5cm・高さ6cm', care: '食洗機・電子レンジ可' },
  { title: '藍染の手ぬぐい', kind: 'nuno', meta: '布｜徳島・藍屋はなだ', price: '¥1,980', note: '洗うほどに、色が澄む。', scene: 'tenugui', caption: '仮の図：手ぬぐいの柄', detail: '藍の甕に10回あまりくぐらせた、総柄の手ぬぐい。はじめの数回は色落ちします。', size: '90×34cm', care: '手洗い・陰干し' },
  { title: '栗の木のへら', kind: 'ki', meta: '木と竹｜飛騨・木工ささめ', price: '¥2,750', note: '鍋肌に沿う、片減りの形。', scene: 'spatula', caption: '仮の図：栗の木べら', tag: '数量限定', detail: '鍋肌に沿う片減りの形。使うほど、手の形に削れていきます。', size: '長さ28cm', care: '洗ったらよく乾かす' },
  { title: '白磁の片口', kind: 'utsuwa', meta: '器｜有田・青窯', price: '¥5,500', note: '注ぎ口から、しずくが切れる。', scene: 'katakuchi', caption: '仮の図：片口と桔梗', detail: '注ぎ口の角度を何度も直し、しずくが切れる形にしました。', size: '径12cm・容量300ml', care: '食洗機可・電子レンジ不可' },
  { title: '麻のランチョンマット', kind: 'nuno', meta: '布｜近江・麻工房いと', price: '¥3,300', note: '2枚重ねの、張りのある麻。', scene: 'mat', caption: '仮の図：食卓の麻布', detail: '近江の麻を2枚重ねにした、張りのあるマット。洗うほど柔らかくなります。', size: '45×33cm', care: '洗濯機可（ネット使用）' },
  { title: '竹の盛りかご', kind: 'ki', meta: '木と竹｜別府・竹工ゆう', price: '¥6,600', note: '青竹から、5年で飴色に。', scene: 'basket', caption: '仮の図：竹の盛りかご', detail: '青竹を割って編んだかご。5年ほどで、飴色に変わります。', size: '径24cm・高さ7cm', care: '水洗い後によく乾かす' },
];

function ToolGrid({ items, onOpen }: { items: Tool[]; onOpen: (t: Tool) => void }) {
  return (
    <ul className="nf-grid kikyo-tools__grid">
      {items.map((t) => (
        <li key={t.title} className="nf-col-span-2 nf-col-span-tablet-4 nf-col-span-pc-4">
          <Card
            title={t.title}
            linkRender={<button type="button" aria-haspopup="dialog" onClick={() => onOpen(t)} />}
            meta={t.meta}
            media={
              <>
                <DemoImage scene={t.scene} caption={t.caption} fill />
                {/* the tag sits on the image, so every card keeps the same height */}
                {t.tag && <span className="demo-tag kikyo-tool__tag">{t.tag}</span>}
              </>
            }
          >
            <p className="kikyo-tool__note">{t.note}</p>
            <p className="kikyo-tool__price">{t.price}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

const seasons: { season: string; title: string; text: string; scene: DemoScene }[] = [
  { season: '春', title: '芽吹きの窯出し', text: '冬に挽いた器を、桜の頃にまとめて焼く。', scene: 'blossom' },
  { season: '夏', title: '藍の布が揺れる', text: '藍がよく働く季節。手ぬぐいはこの時期に。', scene: 'drying' },
  { season: '秋', title: '木を割り、乾かす', text: '冬に伐った栗を割り、2年かけて乾かす。', scene: 'logs' },
  { season: '冬', title: '修理の季節', text: '戻ってきた器を、漆と金で食卓へ返す。', scene: 'repair' },
];

const news = [
  { date: '2026.11.20', label: 'お知らせ', title: '年末年始の発送について', fresh: true },
  { date: '2026.11.02', label: '催事', title: '「冬の器展」京都・寺町にて開催します' },
  { date: '2026.10.15', label: '入荷', title: '別府・竹工ゆうの盛りかごが再入荷しました' },
];

const studios = [
  { label: '桔梗 信楽工房（滋賀）', value: 'shigaraki' },
  { label: '徳島・藍屋はなだ（徳島）', value: 'tokushima' },
  { label: '飛騨・木工ささめ（岐阜）', value: 'hida' },
];
const peopleLabel: Record<string, string> = { '1': '1名', '2': '2名', '3': '3名以上' };
const saturdays = upcomingDates(4, 6);

/** Visit booking (controlled: opened from the section and from the SP drawer). */
function VisitDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const formId = useId();
  const closeId = useId();
  const [sent, setSent] = useState<Record<string, string> | null>(null);
  // Sent: move focus to the close button of the confirmation
  useEffect(() => {
    if (sent) document.getElementById(closeId)?.focus();
  }, [sent, closeId]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(formValues(e.currentTarget));
  };
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={sent ? 'お申し込みを受け付けました' : '工房見学の予約'}
      description={sent ? '確認のご連絡は3日以内にお送りします。（デモのため、実際には送信されません）' : '見学は毎週土曜、各回6名まで。所要時間は約90分です。'}
      onOpenChangeComplete={(o) => !o && setSent(null)}
      footer={
        sent ? (
          <DialogClose id={closeId} render={<Button />}>閉じる</DialogClose>
        ) : (
          <>
            <DialogClose render={<Button variant="secondary" />}>やめる</DialogClose>
            <Button type="submit" form={formId}>申し込む</Button>
          </>
        )
      }
    >
      {sent ? (
        <Summary
            title="控え"
          rows={[
            ['工房', studios.find((x) => x.value === sent.studio)?.label ?? ''],
            ['日付', saturdays.find((x) => x.value === sent.date)?.label ?? ''],
            ['人数', peopleLabel[sent.people] ?? ''],
            ['お名前', sent.name],
          ]}
        />
      ) : (
        <Form id={formId} className="demo-form" onSubmit={submit}>
          <p className="demo-form__note"><span aria-hidden="true">*</span> は必須</p>
          <Select label="工房" name="studio" required items={studios} />
          <Select label="日付（土曜）" name="date" required items={saturdays} />
          <RadioGroup label="人数" name="people" defaultValue="2">
            <Radio value="1">1名</Radio>
            <Radio value="2">2名</Radio>
            <Radio value="3">3名以上</Radio>
          </RadioGroup>
          <TextField label="お名前" name="name" required autoComplete="name" />
          <TextField label="メールアドレス" name="email" type="email" required autoComplete="email" description="確認のご連絡に使います。" />
          <Accordion className="kikyo-notes">
            <AccordionItem value="notes" title="見学の注意事項">
              <ul>
                <li>窯や甕には触れないでください。火と薬品を扱っています。</li>
                <li>撮影は、職人に声をかけてからお願いします。</li>
                <li>汚れてもよい、歩きやすい靴でお越しください。</li>
                <li>開始10分を過ぎると、ご案内できない場合があります。</li>
              </ul>
            </AccordionItem>
          </Accordion>
          <Field.Root name="agree" className="nf-field">
            <Checkbox name="agree" required>見学の注意事項に同意する</Checkbox>
            <Field.Error className="nf-field__error" match="valueMissing">同意が必要です</Field.Error>
          </Field.Root>
        </Form>
      )}
    </Dialog>
  );
}

/** Quick view of a tool (opened from its card). */
function ToolDialog({ tool, onClose }: { tool: Tool | null; onClose: () => void }) {
  const [added, setAdded] = useState(false);
  const shown = useRef<Tool | null>(null);
  if (tool) shown.current = tool;
  const t = shown.current;
  return (
    <Dialog
      open={!!tool}
      onOpenChange={(o) => !o && onClose()}
      onOpenChangeComplete={(o) => !o && setAdded(false)}
      title={t?.title ?? ''}
      description={t?.meta}
      footer={
        <>
          <DialogClose render={<Button variant="secondary" />}>閉じる</DialogClose>
          <Button onClick={() => setAdded(true)}>カートに入れる</Button>
        </>
      }
    >
      {t && (
        <div className="kikyo-quick">
          <DemoImage scene={t.scene} ratio="16 / 9" caption={t.caption} className="kikyo-quick__image" />
          <p>{t.detail}</p>
          <Summary rows={[['価格', `${t.price}（税込）`], ['大きさ', t.size], ['お手入れ', t.care]]} />
          <p className="demo-status" role="status">{added ? 'カートに入れました。（デモのため、購入はできません）' : ''}</p>
        </div>
      )}
    </Dialog>
  );
}

/** Steps track: shows "n / 4" and scrolls with a mouse drag (no text selection while dragging). */
function useStepsTrack() {
  const ref = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; left: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const step = el.firstElementChild as HTMLElement | null;
      const w = step ? step.offsetWidth : el.clientWidth;
      setIndex(Math.min(steps.length - 1, Math.round(el.scrollLeft / Math.max(1, w))));
    };
    el.addEventListener('scroll', update, { passive: true });
    return () => el.removeEventListener('scroll', update);
  }, []);
  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLOListElement>) => {
      if (e.pointerType !== 'mouse' || !ref.current) return;
      drag.current = { x: e.clientX, left: ref.current.scrollLeft };
      ref.current.dataset.dragging = '';
    },
    onPointerMove: (e: PointerEvent<HTMLOListElement>) => {
      if (!drag.current || !ref.current) return;
      ref.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
    },
    onPointerUp: () => {
      drag.current = null;
      if (ref.current) delete ref.current.dataset.dragging;
    },
  };
  return { ref, index, handlers };
}

export default function Kikyo() {
  const section = useSectionSpy(nav.map((n) => n.href.slice(1)));
  const [visitOpen, setVisitOpen] = useState(false);
  const [season, setSeason] = useState(0);
  const [tool, setTool] = useState<Tool | null>(null);
  const track = useStepsTrack();
  const faq = useHashAccordion(['repair', 'shop']);
  const [mode, setMode] = useInitialMode();
  const ref = useReveal<HTMLDivElement>();
  const compactHeader = useMediaQuery('(max-width: 1023px)');
  // #tools-<kind> (footer links) opens that tab
  const [kind, setKind] = useState('all');
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#tools-(utsuwa|nuno|ki)$/);
      if (m) setKind(m[1]);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const dark = mode === 'dark';
  return (
    <DemoShell theme="base" mode={mode} name="kikyo" title="桔梗 KIKYO — 暮らしの道具">
      <div ref={ref} className="kikyo" id="top">
        <Header
          logo={
            <a href="#top" className="kikyo-logo">
              <Mark className="kikyo-logo__mark" />
              桔梗<span className="kikyo-logo__en">KIKYO</span>
            </a>
          }
          navigation={<Navigation items={withLocation(nav, section)} />}
          actions={
            <>
            <Button size="s" className="kikyo-header-cta" aria-haspopup="dialog" onClick={() => setVisitOpen(true)}>
              見学を予約
            </Button>
            <Button
              size={compactHeader ? 'm' : 's'}
              variant="secondary"
              data-on={dark || undefined}
              onClick={() => setMode(dark ? 'light' : 'dark')}
              className="kikyo-mode"
            >
              {dark ? sunIcon : moonIcon}
              {/* the label names what the button does: a pressed state would contradict a changing label */}
              <span className="kikyo-mode__text">{dark ? '昼の表示' : '夜の表示'}</span>
            </Button>
            </>
          }
          drawerActions={<Button onClick={() => setVisitOpen(true)}>見学を予約する</Button>}
          skipTo="#kikyo-main"
        />
        <VisitDialog open={visitOpen} onOpenChange={setVisitOpen} />
        <ToolDialog tool={tool} onClose={() => setTool(null)} />

        <main id="kikyo-main" tabIndex={-1} className="demo-main">
          <Hero
            className="kikyo-hero"
            eyebrow="暮らしの道具　桔梗"
            title={
              <>
                手のひらに、
                <br />
                紺桔梗の静けさを。
              </>
            }
            lead="全国37の工房と、毎日の食卓で使う器・布・木の道具をつくっています。"
            actions={
              <>
                <Button nativeButton={false} render={<a href="#tools" />}>道具を見る</Button>
                <Button variant="secondary" nativeButton={false} render={<a href="#visit" />}>工房を訪ねる</Button>
              </>
            }
            effect={<ThemeEffect />}
            variant="split"
            media={<DemoImage scene="wheel" fill caption="仮の図：ろくろを挽く手元" captionPosition={compactHeader ? 'bottom-end' : 'top-end'} className="kikyo-hero__image" />}
            background={<Mark className="kikyo-hero__mark" />}
          />

          {/* intro */}
          <section className="demo-section kikyo-intro" aria-labelledby="kikyo-intro-title">
            <div className="nf-container nf-grid">
              <div className="kikyo-intro__head nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-3 nf-reveal">
                <p className="nf-section-heading__eyebrow">はじめに</p>
                <h2 id="kikyo-intro-title" className="kikyo-intro__title">
                  道具は、<br />季節とともに育つ。
                </h2>
              </div>
              <div className="kikyo-intro__body nf-col-span-4 nf-col-span-tablet-5 nf-col-span-pc-5 nf-reveal">
                <p className="demo-lead">土を挽き、藍を建て、木を割る。桔梗の道具は、どれも自然の素材が持つ時間から生まれます。</p>
                <p>使うほどに手になじみ、欠けたら直して、また使う。100年先の食卓まで残る道具を、工房の人たちと一緒に考えています。</p>
                <p>
                  <Link href="#journal">桔梗の考え方を読む</Link>
                </p>
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-3 nf-col-span-pc-4 nf-reveal">
                <DemoImage scene="room" caption="仮の図：窓辺の棚" meaningful className="kikyo-intro__image" />
              </div>
            </div>
          </section>

          {/* process: the signature section — clay to kiln, flowing sideways */}
          <section id="process" className="demo-section kikyo-process" aria-labelledby="kikyo-process-title">
            <div className="nf-container">
              <Heading id="kikyo-process-title" label="器ができるまで">
                土から、食卓へ。<span className="kikyo-process__days">40日の旅。</span>
              </Heading>
            </div>
            <ol
              ref={track.ref}
              className="kikyo-process__track"
              tabIndex={0}
              aria-label="器ができるまでの工程（横にスクロール）"
              {...track.handlers}
              onPointerLeave={track.handlers.onPointerUp}
            >
              {steps.map((s, i) => (
                <li key={s.n} className="kikyo-step nf-reveal" style={{ '--kikyo-step': i } as CSSProperties}>
                  <span className="kikyo-step__kanji" aria-hidden="true">{s.kanji}</span>
                  <DemoImage scene={s.scene} ratio="4 / 3" caption={`仮の図：${s.title}`} />
                  <p className="kikyo-step__n">{s.n}</p>
                  <h3 className="kikyo-step__title">{s.title}</h3>
                  <p className="kikyo-step__text">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="nf-container kikyo-process__pos" aria-hidden="true">
              <span>{String(track.index + 1).padStart(2, '0')}</span> / {String(steps.length).padStart(2, '0')}
            </p>
          </section>

          {/* tools */}
          <section id="tools" className="demo-section kikyo-tools" aria-labelledby="kikyo-tools-title">
            {/* targets of the footer links (each opens its tab) */}
            <span id="tools-utsuwa" className="kikyo-anchor" />
            <span id="tools-nuno" className="kikyo-anchor" />
            <span id="tools-ki" className="kikyo-anchor" />
            <div className="nf-container">
              <Heading id="kikyo-tools-title" label="道具" more={<Link href="#tools">すべての道具（128）</Link>}>
                定番の道具
              </Heading>
              <div className="nf-reveal">
                <Tabs
                  aria-label="道具の種類"
                  className="kikyo-tabs"
                  value={kind}
                  onValueChange={setKind}
                  items={[
                    { value: 'all', label: 'すべて', content: <ToolGrid items={tools} onOpen={setTool} /> },
                    { value: 'utsuwa', label: '器', content: <ToolGrid items={tools.filter((t) => t.kind === 'utsuwa')} onOpen={setTool} /> },
                    { value: 'nuno', label: '布', content: <ToolGrid items={tools.filter((t) => t.kind === 'nuno')} onOpen={setTool} /> },
                    { value: 'ki', label: '木と竹', content: <ToolGrid items={tools.filter((t) => t.kind === 'ki')} onOpen={setTool} /> },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* promise */}
          <section className="demo-section kikyo-promise" aria-labelledby="kikyo-promise-title">
            <div className="nf-container">
              <Heading id="kikyo-promise-title" label="約束">桔梗の約束</Heading>
              <ul className="nf-grid kikyo-promise__list">
                {[
                  { n: '37', unit: 'の工房', text: '産地の工房と直接つくる。顔の見える分だけ、ていねいに。' },
                  { n: '100', unit: '年', text: '欠けても、割れても、直して使う。修理は何度でも受け付けます。' },
                  { n: '0', unit: 'プラスチック', text: '梱包は紙と布だけ。届いた箱は、そのまま収納に。' },
                ].map((p) => (
                  <li key={p.n} className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 kikyo-promise__item nf-reveal">
                    <p className="kikyo-promise__number">
                      {p.n}
                      <span className="kikyo-promise__unit">{p.unit}</span>
                    </p>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* seasons */}
          <section id="seasons" className="demo-section kikyo-seasons" data-season={season} aria-labelledby="kikyo-seasons-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 kikyo-seasons__text nf-reveal">
                <SectionHeading className="demo-heading-inline" eyebrow="工房の四季" id="kikyo-seasons-title" title={<>窯の火も、藍の甕も、<br />季節で表情を変える。</>} />
                <p>工房の一年を、季節ごとに。</p>
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 nf-reveal">
                <Carousel label="工房の四季" index={season} onIndexChange={setSeason}>
                  {seasons.map((s) => (
                    <figure key={s.season} className="kikyo-season">
                      <DemoImage scene={s.scene} ratio="16 / 9" caption={`仮の図：${s.title}`} />
                      <figcaption className="kikyo-season__caption">
                        <span className="kikyo-season__name" aria-hidden="true">{s.season}</span>
                        <span>
                          <strong>
                            <span className="nf-visually-hidden">{s.season}：</span>
                            {s.title}
                          </strong>
                          <span className="kikyo-season__text">{s.text}</span>
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </Carousel>
              </div>
            </div>
          </section>

          {/* journal + news */}
          <section id="journal" className="demo-section kikyo-journal" aria-labelledby="kikyo-journal-title">
            <div className="nf-container">
              <Heading id="kikyo-journal-title" label="読みもの">工房をたずねて</Heading>
              <div className="nf-grid kikyo-journal__grid">
                <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-7 kikyo-journal__cards nf-reveal">
                  <Card className="kikyo-journal__lead" title="藍は、生きている" href="#journal" meta="工房をたずねて｜徳島" media={<DemoImage scene="vat" caption="仮の図：藍甕の水面" fill />}>
                    <p>すくもを発酵させ、毎朝かき混ぜる。藍屋はなだの一日。</p>
                  </Card>
                  <Card title="金継ぎのある食卓" href="#journal" meta="使い手の声" media={<DemoImage scene="kintsugi" caption="仮の図：金継ぎした飯碗" fill />}>
                    <p>割れた飯碗が、家族でいちばん好きな器になるまで。</p>
                  </Card>
                </div>
                <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-5 kikyo-news nf-reveal">
                  <h3 className="kikyo-news__title">お知らせ</h3>
                  <ul className="demo-news">
                    {news.map((n) => (
                      <li key={n.title}>
                        <p className="demo-news__meta">
                          <time dateTime={n.date.replace(/\./g, '-')}>{n.date}</time>
                          <span>{n.label}</span>
                          {n.fresh && <span className="demo-tag" data-tone="tertiary">NEW</span>}
                        </p>
                        <Link href="#journal" className="demo-news__link">{n.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* visit */}
          <section id="visit" className="kikyo-visit" aria-labelledby="kikyo-visit-title">
            <div className="kikyo-visit__image">
              <DemoImage scene="kiln" focus="xMidYMax" caption="仮の図：信楽の登り窯" captionPosition="top-end" fill />
            </div>
            <div className="nf-container kikyo-visit__inner">
              <div className="kikyo-visit__panel nf-reveal">
                <SectionHeading className="demo-heading-inline" eyebrow="工房見学" id="kikyo-visit-title" title="つくる場所を、訪ねる。" />
                <p>信楽・徳島・飛騨の3つの工房で、毎週土曜に見学を受け付けています。ろくろ体験つきの回もあります。</p>
                <Button aria-haspopup="dialog" onClick={() => setVisitOpen(true)}>見学を予約する</Button>
              </div>
            </div>
          </section>

          {/* faq */}
          <section id="faq" className="demo-section kikyo-faq" aria-labelledby="kikyo-faq-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 nf-reveal">
                <SectionHeading className="demo-heading-inline" eyebrow="よくある質問" id="kikyo-faq-title" title="お手入れと、修理のこと。" />
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 nf-reveal">
                <Accordion {...faq}>
                  <AccordionItem value="repair" id="repair" title="欠けた器の修理はできますか？">
                    桔梗で買った器は、金継ぎ・共直しで修理します。費用は見積もりのうえ、3,000円からです。
                  </AccordionItem>
                  <AccordionItem value="faq-2" title="食洗機や電子レンジで使えますか？">
                    器ごとに異なります。各商品ページの「お手入れ」に記載しています。
                  </AccordionItem>
                  <AccordionItem value="faq-3" title="贈りものの包装はできますか？">
                    藍染の風呂敷か、和紙の包みを選べます。のし・メッセージカードも無料です。
                  </AccordionItem>
                  <AccordionItem value="shop" id="shop" title="店舗はありますか？">
                    京都・寺町に店舗があります。営業は木曜から日曜の11時から18時です。
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>

          {/* letter (CTA) */}
          <section className="demo-section kikyo-letter" aria-labelledby="kikyo-letter-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-6 nf-reveal">
                <Mark className="kikyo-letter__mark" />
                <SectionHeading className="demo-heading-inline" eyebrow="季節のたより" id="kikyo-letter-title" title="月に一度、工房から。" />
                <p>新しい道具と、工房の便りをお届けします。</p>
                <p className="kikyo-letter__past">
                  <Link href="#journal">これまでのたより</Link>
                </p>
              </div>
              <LetterForm className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-6 kikyo-letter__form" />
            </div>
          </section>
        </main>

        <Footer
          logo={
            <a href="#top" className="kikyo-logo">
              <Mark className="kikyo-logo__mark" />
              桔梗<span className="kikyo-logo__en">KIKYO</span>
            </a>
          }
          description="産地の工房と、毎日の食卓で使う道具をつくる。"
          groups={[
            { title: '道具', links: [{ label: '器', href: '#tools-utsuwa' }, { label: '布', href: '#tools-nuno' }, { label: '木と竹', href: '#tools-ki' }] },
            { title: '桔梗について', links: [{ label: '器ができるまで', href: '#process' }, { label: '工房の四季', href: '#seasons' }, { label: '工房見学', href: '#visit' }] },
            { title: 'サポート', links: [{ label: 'よくある質問', href: '#faq' }, { label: '修理の受付', href: '#repair' }, { label: '店舗', href: '#shop' }] },
          ]}
          copyright={
            <>
              © 2026 KIKYO<span className="demo-fiction">桔梗と、登場する工房・団体・人物の名前はすべて架空です。Nature Fusion Design System のデモ。</span>
            </>
          }
        />
      </div>
    </DemoShell>
  );
}
