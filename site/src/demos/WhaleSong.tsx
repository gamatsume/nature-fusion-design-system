import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Form } from '@base-ui/react/form';
import { ThemeEffect } from '@nf/effects';
import { Accordion, AccordionItem } from '@nf/components/Accordion';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Carousel } from '@nf/components/Carousel';
import { Dialog, DialogClose } from '@nf/components/Dialog';
import { Footer } from '@nf/components/Footer';
import { Header } from '@nf/components/Header';
import { Hero } from '@nf/components/Hero';
import { Link } from '@nf/components/Link';
import { Navigation } from '@nf/components/Navigation';
import { Radio, RadioGroup } from '@nf/components/Radio';
import { Select } from '@nf/components/Select';
import { Tabs } from '@nf/components/Tabs';
import { TextField } from '@nf/components/TextField';
import { DemoShell, LetterForm, useSectionSpy, withLocation, Summary, formValues, seasonDates, useHashAccordion, useMediaQuery, useReveal } from './DemoShell';
import { DemoImage, whalePath, type DemoScene } from './DemoImage';

/* Whale Song (鯨の歌): a fictional foundation for whale research and whale watching. Theme: ocean. */

const nav = [
  { label: '歌を聴く', href: '#listen' },
  { label: '鯨たち', href: '#whales' },
  { label: '研究', href: '#research' },
  { label: 'ウォッチング', href: '#watching' },
  { label: '支援する', href: '#support' },
  { label: 'FAQ', href: '#faq' },
];

/** Section heading: small English label + Japanese title. */
function Heading({ id, label, children, more }: { id: string; label: string; children: ReactNode; more?: ReactNode }) {
  return (
    <div className="demo-heading" data-reveal>
      <p className="demo-eyebrow">{label}</p>
      <h2 id={id} className="demo-title">{children}</h2>
      {more}
    </div>
  );
}

/** Depth gauge: scroll progress shown as depth (decorative). */
const MAX_DEPTH = 1000;
function DepthGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const [depth, setDepth] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty('--ws-depth', String(p));
      setDepth(Math.round((p * MAX_DEPTH) / 10) * 10);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  const zone = depth < 200 ? '表層' : depth < 600 ? '中深層' : '深層';
  return (
    <div ref={ref} className="ws-depth" aria-hidden="true">
      <span className="ws-depth__value">{depth}<small>m</small></span>
      <span className="ws-depth__track"><span className="ws-depth__thumb" /></span>
      <span className="ws-depth__zone">{zone}</span>
      {/* SP: a thin progress bar under the header, with the depth */}
      <span className="ws-depth__bar" />
      <span className="ws-depth__bar-value">{depth}m</span>
    </div>
  );
}

const playIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
);
const stopIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 7h10v10H7z" /></svg>
);

/** A large whale swimming slowly in the lower band of the Hero (decorative). */
function HeroWhale() {
  return (
    <div className="ws-hero-whale">
      <svg viewBox="0 0 360 96" focusable="false">
        <path d={whalePath} />
      </svg>
    </div>
  );
}

/* ---------- spectrogram (decorative SVG, no audio) ---------- */

const SPEC_W = 1200;
const SPEC_H = 320;
/** Frequency (Hz) → y. Log scale, 20 Hz at the bottom, 4 kHz at the top. */
const fy = (hz: number) => SPEC_H - 24 - ((Math.log10(hz) - Math.log10(20)) / (Math.log10(4000) - Math.log10(20))) * (SPEC_H - 48);

/** One phrase: a low moan, a rising sweep, a short cry. Repeated with small changes. */
function phrase(x: number, k: number) {
  const moan = `M${x} ${fy(60 + k * 6)}q40 ${-6 - k} 80 0t80 4`;
  const sweep = `M${x + 180} ${fy(120)}C${x + 210} ${fy(160)} ${x + 230} ${fy(700 + k * 80)} ${x + 260} ${fy(1100 + k * 100)}`;
  const cry = `M${x + 290} ${fy(1600)}q14 ${-10 - k * 2} 28 0`;
  return [moan, sweep, cry];
}

function Spectrogram({ progress }: { progress: number | null }) {
  const phrases = [0, 1, 2, 3].map((k) => phrase(30 + k * 300, k));
  return (
    <svg className="ws-spectrogram" viewBox={`0 0 ${SPEC_W} ${SPEC_H}`} preserveAspectRatio="none" focusable="false" aria-hidden="true">
      {[20, 100, 500, 2000].map((hz) => (
        <g key={hz}>
          <path d={`M0 ${fy(hz)}H${SPEC_W}`} className="ws-spectrogram__grid" />
        </g>
      ))}
      {phrases.map((paths, k) =>
        paths.map((d, i) => (
          <g key={`${k}-${i}`} className="ws-spectrogram__voice" data-part={i}>
            {/* harmonics: the same shape, fainter, an octave up */}
            <path d={d} transform={`translate(0 ${-(fy(100) - fy(200))})`} className="ws-spectrogram__harmonic" />
            <path d={d} className="ws-spectrogram__glow" />
            <path d={d} className="ws-spectrogram__line" />
          </g>
        )),
      )}
      {progress !== null && (
        <path d={`M0 ${SPEC_H - 24}V0`} className="ws-spectrogram__playhead" transform={`translate(${progress * SPEC_W} 0)`} />
      )}
    </svg>
  );
}

/* ---------- content ---------- */

const research: { title: string; meta: string; text: string; scene: DemoScene; caption: string }[] = [
  { title: 'ザトウクジラの歌は、毎年すこし変わる', meta: '音響研究｜2019–', text: '小笠原で録った12年分の歌から、流行のように広がる旋律を追う。', scene: 'song', caption: '図：歌の波形' },
  { title: '海に浮かぶ32の耳', meta: '観測網｜2021–', text: '太平洋に浮かべた音響ブイで、鯨の声と船の音を同時に聴く。', scene: 'buoy', caption: '写真：音響ブイ' },
  { title: '尾びれは、指紋になる', meta: '個体識別｜1998–', text: '尾びれの模様から1,240頭を見分け、回遊の道すじを描く。', scene: 'catalog', caption: '図：尾びれの識別台帳' },
];

const whales: { id: string; name: string; text: string; seed: number }[] = [
  { id: 'No.042', name: 'ルリ', text: '28年前に初めて記録された雌。今年は子連れ。', seed: 2 },
  { id: 'No.317', name: 'ウタ', text: 'いちばん長く歌う雄。最長の記録は22時間。', seed: 5 },
  { id: 'No.588', name: 'カイ', text: '根室と小笠原を往復する、4,000kmの旅人。', seed: 7 },
  { id: 'No.903', name: 'シズク', text: '昨年生まれた子鯨。尾びれの白い点が目印。', seed: 11 },
];

const tours: {
  value: string; label: string; spot: string; pref: string; season: string; text: string; scene: DemoScene;
  hours: string; capacity: string; price: string; months: number[];
}[] = [
  { value: 'ogasawara', label: '小笠原', spot: '父島', pref: '東京都', season: '2月〜4月', text: '繁殖のために南下したザトウクジラ。親子の姿と、海中マイクで歌を聴けます。', scene: 'calf', hours: '約3時間', capacity: '12名', price: '¥9,800〜', months: [2, 3, 4] },
  { value: 'nemuro', label: '根室', spot: '羅臼', pref: '北海道', season: '7月〜9月', text: '知床の海で、マッコウクジラとシャチ。深く潜る前の尾びれが見どころです。', scene: 'cape', hours: '約2時間30分', capacity: '20名', price: '¥8,800〜', months: [7, 8, 9] },
  { value: 'zamami', label: '座間味', spot: '座間味島', pref: '沖縄県', season: '1月〜3月', text: '港から30分。島の展望台から群れを探し、船で近づきます。', scene: 'boat', hours: '約2時間', capacity: '10名', price: '¥6,600〜', months: [1, 2, 3] },
];
/** Bookable dates of a tour: every weekend of its (next) season, 8 days ahead or later (details are sent 7 days before). */
const datesOf = (area: string) => seasonDates(tours.find((t) => t.value === area)?.months ?? [], 60);
/** The season's months that still have dates, e.g. [{ value: '2027-02', label: '2027年2月' }]. */
const monthsOf = (area: string) =>
  [...new Map(datesOf(area).map((d) => [d.value.slice(0, 7), `${Number(d.value.slice(0, 4))}年${Number(d.value.slice(5, 7))}月`])).entries()].map(
    ([value, label]) => ({ value, label }),
  );
/** Most people in one booking (each boat holds 10–20). */
const MAX_PER_BOOKING = 6;

/** Watching booking (controlled; the area comes from where it was opened). */
function ReserveDialog({ open, area, onOpenChange }: { open: boolean; area: string; onOpenChange: (open: boolean) => void }) {
  const formId = useId();
  const closeId = useId();
  const [sent, setSent] = useState<Record<string, string> | null>(null);
  // area in the form: starts from where the dialog was opened
  const [chosen, setChosen] = useState(area);
  const [month, setMonth] = useState<string | null>(null);
  useEffect(() => {
    if (open) setChosen(area);
  }, [open, area]);
  useEffect(() => setMonth(null), [chosen]);
  useEffect(() => {
    if (sent) document.getElementById(closeId)?.focus();
  }, [sent, closeId]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(formValues(e.currentTarget));
  };
  const tour = (v?: string) => tours.find((t) => t.value === v);
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={sent ? '予約を受け付けました' : 'ウォッチングの予約'}
      description={sent ? '乗船の詳細を、出航の7日前までにお送りします。（デモのため、実際には送信されません）' : '売上の一部は観測の費用になります。'}
      onOpenChangeComplete={(o) => !o && setSent(null)}
      footer={
        sent ? (
          <DialogClose id={closeId} render={<Button />}>閉じる</DialogClose>
        ) : (
          <>
            <DialogClose render={<Button variant="secondary" />}>やめる</DialogClose>
            <Button type="submit" form={formId}>予約する</Button>
          </>
        )
      }
    >
      {sent ? (
        <Summary
            title="控え"
          rows={[
            ['海域', `${tour(sent.area)?.label}・${tour(sent.area)?.spot}`],
            ['日付', datesOf(sent.area).find((d) => d.value === sent.date)?.label ?? ''],
            ['便', sent.slot === 'morning' ? '午前便 8:00' : '午後便 13:00'],
            ['人数', `${sent.people}名`],
            ['代表者', sent.name],
          ]}
        />
      ) : (
        <Form id={formId} className="demo-form" onSubmit={submit}>
          <p className="demo-form__note"><span aria-hidden="true">*</span> は必須</p>
          <Select
            label="海域"
            name="area"
            required
            value={chosen}
            onValueChange={(v) => v && setChosen(v)}
            items={tours.map((t) => ({ label: `${t.label}・${t.spot}（${t.season}）`, value: t.value }))}
          />
          {/* a new area / month = choose the date again (key resets the field) */}
          <div className="ws-date">
            <Select key={chosen} label="月" name="month" required items={monthsOf(chosen)} value={month} onValueChange={(v) => setMonth(v)} />
            <Select
              key={`${chosen}-${month}`}
              label="日（土日）"
              name="date"
              required
              disabled={!month}
              placeholder={month ? '選択してください' : '先に月を選択'}
              items={datesOf(chosen).filter((d) => d.value.startsWith(month ?? '-'))}
            />
          </div>
          <p className="ws-date__note">出航の8日前まで予約できます。</p>
          <RadioGroup label="便" name="slot" defaultValue="morning">
            <Radio value="morning">午前便 8:00</Radio>
            <Radio value="afternoon">午後便 13:00</Radio>
          </RadioGroup>
          <TextField label="代表者のお名前" name="name" required autoComplete="name" />
          <TextField label="メールアドレス" name="email" type="email" required autoComplete="email" />
          <TextField
            label="人数"
            name="people"
            type="number"
            min={1}
            max={MAX_PER_BOOKING}
            defaultValue={2}
            required
            description={`1回の予約で最大${MAX_PER_BOOKING}名（船の定員は海域ごとに10〜20名）`}
          />
        </Form>
      )}
    </Dialog>
  );
}

const amounts = [
  { value: '500', label: '月500円', note: '音響ブイ1基の1日分' },
  { value: '1000', label: '月1,000円', note: '尾びれ写真100枚の照合' },
  { value: '3000', label: '月3,000円', note: '観測船1時間分の燃料' },
];

/** Monthly supporter sign-up. */
function SupportDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const formId = useId();
  const closeId = useId();
  const [sent, setSent] = useState<Record<string, string> | null>(null);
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
      title={sent ? 'ありがとうございます' : 'マンスリーサポーター'}
      description={sent ? '手続きの案内をメールでお送りします。（デモのため、実際には送信されません）' : '毎月の支援額を選んでください。いつでも変更・停止できます。'}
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
            ['支援額', amounts.find((a) => a.value === sent.amount)?.label ?? ''],
            ['お名前', sent.name],
            ['メール', sent.email],
          ]}
        />
      ) : (
        <Form id={formId} className="demo-form" onSubmit={submit}>
          <p className="demo-form__note"><span aria-hidden="true">*</span> は必須</p>
          <RadioGroup label="支援額" name="amount" defaultValue="500">
            {amounts.map((a) => (
              <Radio key={a.value} value={a.value}>
                {a.label}
                <span className="ws-amount__note">{a.note}</span>
              </Radio>
            ))}
          </RadioGroup>
          <TextField label="お名前" name="name" required autoComplete="name" />
          <TextField label="メールアドレス" name="email" type="email" required autoComplete="email" />
        </Form>
      )}
    </Dialog>
  );
}

/* ---------- song: synthesized with Web Audio (no file), only on user request ---------- */

const SONG_SECONDS = 10;
/** Four phrases of 2.5 s, matching the spectrogram: moan → sweep → cry. */
function playSong(ctx: AudioContext, out: AudioNode) {
  const t0 = ctx.currentTime + 0.05;
  const tone = (start: number, end: number, from: number, to: number, type: OscillatorType, level: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t0 + start);
    osc.frequency.exponentialRampToValueAtTime(to, t0 + end);
    gain.gain.setValueAtTime(0.0001, t0 + start);
    gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + end);
    osc.connect(gain).connect(out);
    osc.start(t0 + start);
    osc.stop(t0 + end + 0.05);
  };
  for (let k = 0; k < 4; k++) {
    const p = k * 2.5;
    tone(p, p + 1.2, 70 + k * 6, 64 + k * 6, 'sine', 0.9); // moan
    tone(p, p + 1.2, 140 + k * 12, 128 + k * 12, 'sine', 0.25); // its harmonic
    tone(p + 1.4, p + 2.0, 120, 1100 + k * 100, 'triangle', 0.35); // sweep
    tone(p + 2.1, p + 2.4, 1600, 1500, 'sine', 0.2); // cry
  }
  return t0;
}

/** Play / stop button; reports progress (0–1) for the playhead. */
function useSong(onProgress: (p: number | null) => void) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const frame = useRef(0);
  const stop = () => {
    cancelAnimationFrame(frame.current);
    ctxRef.current?.close();
    ctxRef.current = null;
    setPlaying(false);
    onProgress(null);
  };
  const start = () => {
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.12; // quiet
    master.connect(ctx.destination);
    const t0 = playSong(ctx, master);
    setPlaying(true);
    const tick = () => {
      const p = (ctx.currentTime - t0) / SONG_SECONDS;
      if (p >= 1) return stop();
      onProgress(Math.max(0, p));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    ctxRef.current?.close();
  }, []);
  return { playing, toggle: () => (playing ? stop() : start()) };
}

export default function WhaleSong() {
  const section = useSectionSpy(nav.map((n) => n.href.slice(1)));
  const faq = useHashAccordion(['volunteer', 'report', 'contact']);
  const ref = useReveal<HTMLDivElement>();
  const [area, setArea] = useState(tours[0].value);
  const [reserve, setReserve] = useState<{ open: boolean; area: string }>({ open: false, area: tours[0].value });
  const openReserve = (a = area) => setReserve({ open: true, area: a });
  const [supportOpen, setSupportOpen] = useState(false);
  // song: the playhead follows the audio; reduced motion = sound only, the line stays still
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [progress, setProgress] = useState<number | null>(null);
  const song = useSong(setProgress);
  const plotScroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = plotScroll.current;
    if (!el || progress === null || reduced || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = progress * el.scrollWidth - el.clientWidth / 2;
  }, [progress, reduced]);
  return (
    <DemoShell theme="ocean" title="Whale Song 鯨の歌財団">
      <div ref={ref} className="ws" id="top">
        <Header
          logo={
            <a href="#top" className="ws-logo">
              Whale Song<span className="ws-logo__ja">鯨の歌財団</span>
            </a>
          }
          navigation={<Navigation items={withLocation(nav, section)} />}
          actions={<Button size="s" aria-haspopup="dialog" onClick={() => openReserve()}>予約</Button>}
          drawerActions={<Button onClick={() => openReserve()}>ウォッチングを予約</Button>}
          skipTo="#ws-main"
        />
        <ReserveDialog open={reserve.open} area={reserve.area} onOpenChange={(o) => setReserve((r) => ({ ...r, open: o }))} />
        <SupportDialog open={supportOpen} onOpenChange={setSupportOpen} />
        <DepthGauge />

        <main id="ws-main" tabIndex={-1} className="demo-main">
          <Hero
            className="ws-hero"
            eyebrow="Whale Song Foundation"
            title={
              <>
                深い海で、
                <br />
                歌は千キロを渡る。
              </>
            }
            lead="私たちは、鯨の声を聴き、記録し、海に返す財団です。研究とウォッチングで、冷たく大きな海の今を伝えています。"
            effect={
              <>
                <HeroWhale />
                <ThemeEffect />
              </>
            }
            actions={
              <>
                <Button aria-haspopup="dialog" onClick={() => openReserve()}>ウォッチングを予約</Button>
                <Button variant="secondary" nativeButton={false} render={<a href="#listen" />}>歌を聴く</Button>
              </>
            }
          />

          {/* numbers */}
          <section className="demo-section ws-numbers" aria-labelledby="ws-numbers-title">
            <div className="nf-container">
              <Heading id="ws-numbers-title" label="Since 1998">数字で見る、28年の観測。</Heading>
              <dl className="nf-grid ws-numbers__list">
                {[
                  { n: '1,000', unit: 'km', label: '鯨の歌が届く距離' },
                  { n: '1,240', unit: '頭', label: '尾びれで見分けた個体' },
                  { n: '28', unit: '年', label: '観測を続けた年数' },
                ].map((x) => (
                  <div key={x.label} className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-number" data-reveal>
                    <dt>{x.label}</dt>
                    <dd>
                      {x.n}
                      <span>{x.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* listen: the signature section — a full-width spectrogram */}
          <section id="listen" className="demo-section ws-listen" aria-labelledby="ws-listen-title">
            <div className="nf-container">
              <Heading id="ws-listen-title" label="Listen">千キロ先へ届く、低い歌。</Heading>
              <p className="demo-lead ws-listen__lead" data-reveal>
                ザトウクジラの雄は、同じ旋律を何時間も繰り返して歌います。低いうなりから、一気に<span className="ws-nowrap">駆け上がり</span>、短く鳴いて、また沈む。
              </p>
            </div>
            <figure className="ws-listen__figure" data-reveal>
              {/* SP: the figure scrolls sideways and follows the playhead */}
              <div ref={plotScroll} className="ws-listen__scroll" tabIndex={0} role="region" aria-label="スペクトログラム（横にスクロール）">
              <div className="ws-listen__plot">
                <div className="ws-listen__axis" aria-hidden="true">
                  {[
                    [2000, '2kHz'],
                    [500, '500Hz'],
                    [100, '100Hz'],
                    [20, '20Hz'],
                  ].map(([hz, label]) => (
                    <span key={label} style={{ top: `${(fy(Number(hz)) / SPEC_H) * 100}%` }}>{label}</span>
                  ))}
                </div>
                <Spectrogram progress={reduced ? null : progress} />
              </div>
              </div>
              <figcaption className="nf-container ws-listen__caption">
                <span>図：ザトウクジラの歌のスペクトログラム（2025年2月・小笠原 水深40m）</span>
              </figcaption>
            </figure>
            <div className="nf-container ws-listen__player">
              <Button variant="secondary" onClick={song.toggle}>
                {song.playing ? stopIcon : playIcon}
                {song.playing ? '停止' : '歌を再生（10秒）'}
              </Button>
              <span className="ws-listen__elapsed" aria-hidden="true">
                0:{String(Math.floor((progress ?? 0) * SONG_SECONDS)).padStart(2, '0')} / 0:{SONG_SECONDS}
              </span>
              <p className="ws-listen__note">音：デモ用に合成した音。再生は押したときだけ。</p>
            </div>
            <div className="nf-container">
              <dl className="nf-grid ws-listen__parts">
                {[
                  { term: 'うなり', hz: '40–80Hz', text: '海の深くまで届く、いちばん低い声。' },
                  { term: '駆け上がり', hz: '100Hz–1kHz', text: '数秒で十倍の高さへ。年ごとに形が変わる。' },
                  { term: '鳴き', hz: '1.5kHz', text: '短く高い声。群れの中で聞き分けられる。' },
                ].map((p, i) => (
                  <div key={p.term} className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-listen__part" data-part={i} data-reveal>
                    <dt>
                      {p.term}
                      <span>{p.hz}</span>
                    </dt>
                    <dd>{p.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* whales */}
          <section id="whales" className="demo-section ws-whales" aria-labelledby="ws-whales-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-whales__text" data-reveal>
                <p className="demo-eyebrow">Whales this season</p>
                <h2 id="ws-whales-title" className="demo-title">尾びれの模様で、<br />一頭ずつ名前を呼ぶ。</h2>
                <p>今シーズン、観測船が再会した鯨たち。</p>
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8" data-reveal>
                <Carousel label="今季の鯨たち">
                  {whales.map((w) => (
                    <figure key={w.id} className="ws-whale">
                      <DemoImage scene="fluke" seed={w.seed} ratio="16 / 9" caption={`写真：${w.name}の尾びれ`} />
                      <figcaption className="ws-whale__caption">
                        <span className="ws-whale__id">{w.id}</span>
                        <strong className="ws-whale__name">{w.name}</strong>
                        <span className="ws-whale__text">{w.text}</span>
                      </figcaption>
                    </figure>
                  ))}
                </Carousel>
              </div>
            </div>
          </section>

          {/* research */}
          <section id="research" className="demo-section ws-research" aria-labelledby="ws-research-title">
            <div className="nf-container">
              <Heading id="ws-research-title" label="Research" more={<Link href="#research" className="demo-heading__more">研究の一覧</Link>}>
                聴いて、見分けて、追いかける。
              </Heading>
              <ul className="nf-grid ws-research__list">
                {research.map((r, i) => (
                  <li
                    key={r.title}
                    className={`nf-col-span-4 ${i === 0 ? 'nf-col-span-tablet-8 ws-research__lead' : 'nf-col-span-tablet-4'} nf-col-span-pc-4`}
                    data-reveal
                  >
                    <Card title={r.title} href="#research" meta={r.meta} media={<DemoImage scene={r.scene} caption={r.caption} />}>
                      <p>{r.text}</p>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* watching */}
          <section id="watching" className="demo-section ws-watching" aria-labelledby="ws-watching-title">
            <div className="nf-container">
              <Heading id="ws-watching-title" label="Whale watching">会いにいく。</Heading>
              <div data-reveal>
                <Tabs
                  aria-label="海域"
                  className="ws-tabs"
                  value={area}
                  onValueChange={setArea}
                  items={tours.map((t) => ({
                    value: t.value,
                    label: t.label,
                    content: (
                      <div className="nf-grid ws-tour">
                        <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-7">
                          <DemoImage scene={t.scene} ratio="16 / 9" caption={`写真：${t.label}の海`} meaningful />
                        </div>
                        <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-5 ws-tour__body">
                          <h3 className="ws-tour__title">
                            {t.label}・{t.spot}
                            <span className="ws-tour__pref">{t.pref}</span>
                          </h3>
                          <p>{t.text}</p>
                          <dl className="ws-tour__facts">
                            <div><dt>季節</dt><dd>{t.season}</dd></div>
                            <div><dt>所要</dt><dd>{t.hours}</dd></div>
                            <div><dt>定員</dt><dd>{t.capacity}</dd></div>
                            <div><dt>料金</dt><dd>{t.price}</dd></div>
                          </dl>
                          <Button aria-haspopup="dialog" onClick={() => openReserve(t.value)}>{t.label}の便を予約</Button>
                        </div>
                      </div>
                    ),
                  }))}
                />
              </div>
            </div>
          </section>

          {/* support */}
          <section id="support" className="demo-section ws-support" aria-labelledby="ws-support-title">
            {/* the deep: a whale's shadow far below */}
            <svg className="ws-deep-whale" viewBox="0 0 360 96" aria-hidden="true" focusable="false">
              <path d={whalePath} />
            </svg>
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 ws-support__cta" data-reveal>
                <p className="demo-eyebrow">Support</p>
                <h2 id="ws-support-title" className="ws-support__title">一頭の歌を、<br />百年後の海へ。</h2>
                <p>月500円から、音響ブイ1基の1日分の観測を支えられます。</p>
                <div className="ws-support__actions">
                  <Button aria-haspopup="dialog" onClick={() => setSupportOpen(true)}>マンスリーサポーターになる</Button>
                  <Link href="#faq">寄付金の使いみち</Link>
                </div>
              </div>
            </div>
          </section>

          {/* faq */}
          <section id="faq" className="demo-section ws-faq" aria-labelledby="ws-faq-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4" data-reveal>
                <p className="demo-eyebrow">FAQ</p>
                <h2 id="ws-faq-title" className="demo-title">乗船の前に。</h2>
              </div>
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8" data-reveal>
                <Accordion {...faq}>
                  <AccordionItem value="faq-1" title="船酔いが心配です">
                    出航前に酔い止めを配っています。座間味便は港から近く、揺れの少ない海域です。
                  </AccordionItem>
                  <AccordionItem value="faq-2" title="鯨に会えなかったら？">
                    会えなかった場合は、同じシーズン内の便に一度無料で乗船できます。
                  </AccordionItem>
                  <AccordionItem value="faq-3" title="子どもも乗れますか？">
                    4歳から乗船できます。救命胴衣は子ども用を用意しています。
                  </AccordionItem>
                  <AccordionItem value="volunteer" id="volunteer" title="ボランティアに参加できますか？">
                    観測船での記録係と、港での受付を募集しています。春と秋に説明会を開きます。
                  </AccordionItem>
                  <AccordionItem value="report" id="report" title="活動の報告は見られますか？">
                    毎年6月に年次報告を公開しています。観測の記録と、寄付金の使いみちを載せています。
                  </AccordionItem>
                  <AccordionItem value="contact" id="contact" title="問い合わせ先を教えてください">
                    平日10時から17時まで、事務局が電話とフォームで受け付けています。
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>

          {/* letter */}
          <section id="letter" className="demo-section ws-letter" aria-labelledby="ws-letter-title">
            <div className="nf-container nf-grid">
              <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-5" data-reveal>
                <p className="demo-eyebrow">Letter</p>
                <h2 id="ws-letter-title" className="demo-title">海からの便り</h2>
                <p>鯨の目撃情報と、録れたての歌を月に一度。</p>
              </div>
              <LetterForm className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-7 ws-letter__form" />
            </div>
          </section>
        </main>

        <Footer
          logo={
            <a href="#top" className="ws-logo">
              Whale Song<span className="ws-logo__ja">鯨の歌財団</span>
            </a>
          }
          description="鯨の声を聴き、記録し、海に返す。"
          groups={[
            { title: '活動', links: [{ label: '歌を聴く', href: '#listen' }, { label: '研究', href: '#research' }, { label: 'ウォッチング', href: '#watching' }] },
            { title: '参加する', links: [{ label: '支援する', href: '#support' }, { label: '海からの便り', href: '#letter' }, { label: 'ボランティア', href: '#volunteer' }] },
            { title: '財団について', links: [{ label: 'よくある質問', href: '#faq' }, { label: '年次報告', href: '#report' }, { label: 'お問い合わせ', href: '#contact' }] },
          ]}
          copyright={
            <>
              © 2026 Whale Song Foundation<span className="demo-fiction">鯨の歌財団と、登場する団体・人物の名前はすべて架空です。Nature Fusion Design System のデモ。</span>
            </>
          }
        />
      </div>
    </DemoShell>
  );
}
