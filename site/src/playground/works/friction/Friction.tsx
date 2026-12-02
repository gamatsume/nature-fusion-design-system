import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { NatureTheme } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { useMotionPaused } from '@nf/components/MotionPreference';
import { LabFacts, LabStageBadge, PageHeader } from '../../../docs';
import { ref, type ThemeName } from '@nf/tokens';
import { routeMeta } from '../../../nav';
import { labEntry } from '../../lab';
import '../../playground.css';
import './friction.css';

const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/** current in the three media: each lane carries its Theme, so the dot moves with that Theme's current easing. */
const lanes: { id: string; theme: ThemeName; label: string; sub: string; easing: keyof typeof ref.easing }[] = [
  { id: 'air', theme: 'base', label: '空気', sub: 'Base の current', easing: 'in-out' },
  { id: 'water', theme: 'ocean', label: '水', sub: 'Ocean の current', easing: 'in-out-gentle' },
  { id: 'ground', theme: 'moss', label: '地面', sub: 'Moss の current', easing: 'out-friction' },
];

const entry = labEntry('friction')!;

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
/** Where the dot is at every tenth of the time (gaps that shrink by one step = one constant deceleration). */
const STEPS = Array.from({ length: 9 }, (_, i) => (i + 1) / 10);
const marks = (easing: keyof typeof ref.easing) => STEPS.map((t) => progress(ref.easing[easing], t));

export function Friction() {
  const row = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const paused = useMotionPaused();
  const still = reduced || paused;
  const play = () => {
    const el = row.current;
    if (!el) return;
    el.dataset.instant = '';
    delete el.dataset.on;
    void el.offsetWidth; // back to the start, without a transition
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
    <div className="pg fr">
      <PageHeader title="Friction" lab="friction" lead="地面の上で、摩擦で止まる滑り。" meta={routeMeta['/playground/friction']} />
      <LabFacts name="friction" stage={false} />

      <section className="fr-section" aria-labelledby="fr-stage">
        <h2 id="fr-stage" className="pg-heading">
          見比べ
        </h2>
        <figure className="fr-figure">
          <NatureTheme theme="moss" mode="dark" scope="element" className="pg-stage fr-stage">
            <div ref={row} className="fr-lanes" data-still={still || undefined} role="group" aria-label="3つの媒質の current の見本">
              {lanes.map((l) => (
                <NatureTheme key={l.id} theme={l.theme} mode="dark" scope="element" className="fr-lane-theme">
                  <div className="fr-lane" data-lane={l.id}>
                    <span className="fr-label">
                      {l.label}
                      <span className="fr-label__sub">{l.sub}</span>
                      <code>{l.easing}</code>
                    </span>
                    <span className="fr-track" aria-hidden="true">
                      {marks(l.easing).map((at) => (
                        <span key={at} className="fr-mark" style={{ '--fr-at': at } as CSSProperties} />
                      ))}
                      <span className="fr-dot" />
                    </span>
                  </div>
                </NatureTheme>
              ))}
            </div>
          </NatureTheme>
          <figcaption className="fr-caption">
            <Button size="s" variant="secondary" onClick={play}>
              再生
            </Button>
            <span className="fr-note">
              空気 = Base の current（in-out）。時間 = Moss の current × 8（3本とも同じ）。薄い点 = 時間の 1/10 ごとの位置（間隔が同じ割合で縮む = 一定の減速）。{still ? '動きを減らす設定・一時停止：最後の位置だけ。' : ''}
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="fr-section" aria-labelledby="fr-values">
        <h2 id="fr-values" className="pg-heading">
          値
        </h2>
        <table className="doc-table">
          <tbody>
            <tr>
              <th scope="row">観察</th>
              <td>
                <span className="doc-cell">
                  苔の上の小石や落ち葉は、押されると滑り出し、同じ割合で遅くなって止まる。浮かず、行き過ぎない（<Link to="/themes/moss#由来">Moss の由来</Link>）
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">言葉</th>
              <td>すぐ動く・一定に遅くなる・その場で止まる（水の潮流 = 始めと終わりが緩やか、とは分ける）</td>
            </tr>
            <tr>
              <th scope="row">モデル</th>
              <td>位置 = 1 − (1 − t)²（t = 0〜1、時間を 1 として）。速さ = 2(1 − t)</td>
            </tr>
            <tr>
              <th scope="row">CSS</th>
              <td>
                <code>{ref.easing['out-friction']}</code>（誤差 0.3% 未満）
              </td>
            </tr>
            <tr>
              <th scope="row">トークン</th>
              <td>
                <code>--nf-ref-easing-out-friction</code> → Moss の <code>--nf-motion-current-easing</code>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="fr-section" aria-labelledby="fr-history">
        <h2 id="fr-history" className="pg-heading">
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

export default Friction;
