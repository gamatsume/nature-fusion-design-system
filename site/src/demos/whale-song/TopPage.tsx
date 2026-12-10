import { useEffect, useRef, useState } from 'react';
import { ThemeEffect } from '@nf/effects';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Carousel } from '@nf/components/Carousel';
import { Hero } from '@nf/components/Hero';
import { Link } from '@nf/components/Link';
import { SectionHeading } from '@nf/components/SectionHeading';
import { LetterForm, useMediaQuery } from '../DemoShell';
import { DemoImage, whalePath } from '../DemoImage';
import { Band, Heading, research, zones, tours, whales, wsHref } from './shared';

/* Whale Song — top page: the hero, numbers, the song (signature), and the ways into the other pages. */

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
        <path d={whalePath} fillRule="evenodd" />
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

export function TopPage() {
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
    <>
      <Hero
        id={zones.surface.id}
        diveHref={`#${zones.epi.id}`}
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
            <Button nativeButton={false} render={<a href={wsHref('tours', 'reserve')} />}>ウォッチングを予約</Button>
            <Button variant="secondary" nativeButton={false} render={<a href="#listen" />}>歌を聴く</Button>
          </>
        }
      />

      <Band zone="epi" page="top">
        {/* numbers */}
        <section className="demo-section ws-numbers" aria-labelledby="ws-numbers-title">
          <div className="nf-container">
            <Heading id="ws-numbers-title">数字で見る、28年の観測。</Heading>
            <dl className="nf-grid ws-numbers__list">
              {[
                { n: '1,000', unit: 'km', label: '鯨の歌が届く距離' },
                { n: '1,240', unit: '頭', label: '尾びれで見分けた個体' },
                { n: '28', unit: '年', label: '観測を続けた年数' },
              ].map((x) => (
                <div key={x.label} className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-number nf-reveal">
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
            <Heading id="ws-listen-title">千キロ先へ届く、低い歌。</Heading>
            <p className="demo-lead ws-listen__lead nf-reveal">
              ザトウクジラの雄は、同じ旋律を何時間も繰り返して歌います。低いうなりから、一気に<span className="ws-nowrap">駆け上がり</span>、短く鳴いて、また沈む。
            </p>
          </div>
          <figure className="ws-listen__figure nf-reveal">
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
                <div key={p.term} className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-listen__part nf-reveal" data-part={i}>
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
      </Band>

      <Band zone="meso" page="top">
        {/* whales: this season's four, the rest in the catalog */}
        <section id="whales" className="demo-section ws-whales" aria-labelledby="ws-whales-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-4 ws-whales__text nf-reveal">
              <SectionHeading className="demo-heading-inline" id="ws-whales-title" title={<>尾びれの模様で、<br /><span className="ws-nobr">一頭ずつ</span><span className="ws-nobr">名前を呼ぶ。</span></>} />
              <p>今シーズン、観測船が再会した鯨たち。</p>
              <p className="ws-more"><Link href={wsHref('whales')}>尾びれの図鑑</Link></p>
            </div>
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-8 nf-reveal">
              <Carousel label="今季の鯨たち">
                {whales.slice(0, 4).map((w) => (
                  <figure key={w.id} className="ws-whale">
                    <DemoImage scene="fluke" seed={w.seed} pattern={w.pattern} ratio="16 / 9" caption={`仮の図：${w.name}の尾びれ`} />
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
  
        {/* research: the three studies, each a way into the research page */}
        <section id="research" className="demo-section ws-research" aria-labelledby="ws-research-title">
          <div className="nf-container">
            <Heading id="ws-research-title" more={<Link href={wsHref('research')}>研究の一覧</Link>}>
              聴いて、見分けて、追いかける。
            </Heading>
            <ul className="nf-grid ws-research__list">
              {research.map((r, i) => (
                <li
                  key={r.id}
                  className={`nf-col-span-4 ${i === 0 ? 'nf-col-span-tablet-8 ws-research__lead' : 'nf-col-span-tablet-4'} nf-col-span-pc-4 nf-reveal`}
                >
                  <Card title={r.title} href={wsHref('research', r.id)} meta={r.meta} media={<DemoImage scene={r.scene} caption={r.caption} fill />}>
                    <p>{r.text}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Band>

      <Band zone="bathy" page="top">
        {/* watching: the three seas, one line each */}
        <section id="watching" className="demo-section ws-seas" aria-labelledby="ws-seas-title">
          <div className="nf-container">
            <Heading id="ws-seas-title" more={<Link href={wsHref('tours')}>ウォッチングの案内</Link>}>
              会いにいく。
            </Heading>
            <ul className="ws-seas__list">
              {tours.map((t) => (
                <li key={t.value} className="ws-seas__item nf-reveal">
                  <a className="ws-seas__link" href={wsHref('tours', t.value)}>
                    <span className="ws-seas__season">{t.season}</span>
                    <span className="ws-seas__name">{t.label}・{t.spot}</span>
                    <span className="ws-seas__text">{t.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
  
        {/* letter */}
        <section id="letter" className="demo-section ws-letter" aria-labelledby="ws-letter-title">
          <div className="nf-container nf-grid">
            <div className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-5 nf-reveal">
              <SectionHeading className="demo-heading-inline" id="ws-letter-title" title="海からの便り" />
              <p>鯨の目撃情報と、録れたての歌を月に一度。</p>
            </div>
            <LetterForm className="nf-col-span-4 nf-col-span-tablet-8 nf-col-span-pc-7 ws-letter__form" />
          </div>
        </section>
      </Band>
    </>
  );
}
