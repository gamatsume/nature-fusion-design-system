import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { NatureTheme } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { useMotionPaused } from '@nf/components/MotionPreference';
import { LabFacts, LabStageBadge, PageHeader } from '../../../docs';
import { ref } from '@nf/tokens';
import { routeMeta } from '../../../nav';
import { labEntry } from '../../lab';
import '../../playground.css';
import './terminal.css';

const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/** The three curves side by side: air (Base), Ocean before the promotion, water (Ocean now). */
const lanes = [
  { id: 'air', label: '空気', sub: 'Base の settle', easing: 'in' },
  { id: 'before', label: '昇格前', sub: 'Ocean の旧 settle', easing: 'in-out-gentle' },
  { id: 'water', label: '水', sub: 'Ocean の settle', easing: 'in-terminal' },
] as const;

const entry = labEntry('terminal')!;

/** Progress of a cubic-bezier() easing at time t (0..1). */
function progress(easing: string, t: number) {
  const [x1, y1, x2, y2] = (easing.match(/-?[\d.]+/g) ?? []).map(Number);
  const at = (a: number, b: number, s: number) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const s = (lo + hi) / 2;
    if (at(x1, x2, s) < t) lo = s;
    else hi = s;
  }
  return at(y1, y2, (lo + hi) / 2);
}
/** Where the dot is at every tenth of the time (even steps = one speed). */
const STEPS = Array.from({ length: 9 }, (_, i) => (i + 1) / 10);
const marks = (easing: keyof typeof ref.easing) => STEPS.map((t) => progress(ref.easing[easing], t));

export function Terminal() {
  const row = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const paused = useMotionPaused();
  const still = reduced || paused;
  const play = () => {
    const el = row.current;
    if (!el) return;
    el.dataset.instant = '';
    delete el.dataset.on;
    void el.offsetWidth; // back to the top, without a transition
    delete el.dataset.instant;
    el.dataset.on = '';
  };
  // once on open; reduced motion / paused: the last position only
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    if (still) el.dataset.on = '';
    else requestAnimationFrame(play);
  }, []);

  return (
    <div className="pg tm">
      <PageHeader
        title="Terminal"
        lab="terminal"
        lead="水の中で、すぐ一定になる速さ。"
        meta={routeMeta['/playground/terminal']}
      />
      <LabFacts name="terminal" stage={false} />

      <section className="tm-section" aria-labelledby="tm-stage">
        <h2 id="tm-stage" className="pg-heading">
          見比べ
        </h2>
        <figure className="tm-figure">
          <NatureTheme theme="ocean" mode="dark" scope="element" className="pg-stage tm-stage">
            <div ref={row} className="tm-lanes" data-still={still || undefined} role="group" aria-label="3つの緩急の見本">
              {lanes.map((l) => {
                const lane = (
                  <div className="tm-lane" data-lane={l.id}>
                    <span className="tm-track" aria-hidden="true">
                      {marks(l.easing).map((at) => (
                        <span key={at} className="tm-mark" style={{ '--tm-at': at } as CSSProperties} />
                      ))}
                      <span className="tm-dot" />
                    </span>
                    <span className="tm-label">
                      {l.label}
                      <span className="tm-label__sub">{l.sub}</span>
                      <code>{l.easing}</code>
                    </span>
                  </div>
                );
                // air: Base's settle inside the Ocean stage
                return l.id === 'air' ? (
                  <NatureTheme key={l.id} theme="base" mode="dark" scope="element" className="tm-lane-theme">
                    {lane}
                  </NatureTheme>
                ) : (
                  <div key={l.id} className="tm-lane-theme">
                    {lane}
                  </div>
                );
              })}
            </div>
          </NatureTheme>
          <figcaption className="tm-caption">
            <Button size="s" variant="secondary" onClick={play}>
              再生
            </Button>
            <span className="tm-note">
              時間 = Ocean の settle × 8（同じ時間）。薄い点 = 時間の 1/10 ごとの位置（間隔が同じ = 速さが一定）。{still ? '動きを減らす設定・一時停止：最後の位置だけ。' : ''}
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="tm-section" aria-labelledby="tm-values">
        <h2 id="tm-values" className="pg-heading">
          値
        </h2>
        <table className="doc-table">
          <tbody>
            <tr>
              <th scope="row">観察</th>
              <td>
                <span className="doc-cell">
                  水の中では、沈む砂粒も浮かぶ泡も、すぐに一定の速さになる（<Link to="/playground/bubble-net">Bubble Net</Link> の泡の言葉：浮かぶ速さは大きさで決まる終端速度）
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">言葉</th>
              <td>すぐ一定・速くなり続けない（空気の in と分ける）</td>
            </tr>
            <tr>
              <th scope="row">モデル</th>
              <td>速さ = 1 − e^(−t / 0.15)（t = 0〜1、時間を 1 として）</td>
            </tr>
            <tr>
              <th scope="row">CSS</th>
              <td>
                <code>cubic-bezier(0.16, 0, 0.42, 0.32)</code>（誤差 0.2% 未満）
              </td>
            </tr>
            <tr>
              <th scope="row">トークン</th>
              <td>
                <code>--nf-ref-easing-in-terminal</code> → Ocean の <code>--nf-motion-settle-easing</code>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="tm-section" aria-labelledby="tm-history">
        <h2 id="tm-history" className="pg-heading">
          昇格
        </h2>
        <table className="doc-table">
          <thead>
            <tr>
              <th scope="col">段階</th>
              <th scope="col">日付</th>
              <th scope="col">内容</th>
            </tr>
          </thead>
          <tbody>
            {entry.history.map((h) => (
              <tr key={h.stage}>
                <td>
                  <LabStageBadge stage={h.stage} />
                </td>
                <td className="pg-date">
                  <time dateTime={h.date}>{h.date}</time>
                </td>
                <td className="pg-what">{h.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Terminal;
