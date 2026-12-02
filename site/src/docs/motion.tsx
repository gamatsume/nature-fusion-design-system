import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@nf/components/Button';
import { startViewTransition } from '@nf/motion';
import './motion.css';

/** Samples on the Motion page: the stage only (the rest of the page is not captured, header / list stay live). */
const LOCAL = 'data-doc-vt-local';
async function localTransition(sample: 'page' | 'card', update: () => void) {
  const root = document.documentElement;
  root.setAttribute(LOCAL, sample);
  try {
    await startViewTransition(() => flushSync(update));
  } finally {
    root.removeAttribute(LOCAL);
  }
}

/** view-transition-name of a card part, applied only during the card sample's transition (motion.css). */
const vtName = (name: string) => ({ '--doc-vt': name }) as CSSProperties;

function Sample({ label, controls, children, fit }: { label: string; controls: ReactNode; children: ReactNode; fit?: boolean }) {
  return (
    <figure className="doc-pattern">
      <div className="doc-pattern__stage" data-fit={fit || undefined} role="group" aria-label={label}>
        {children}
      </div>
      <figcaption className="doc-pattern__controls">{controls}</figcaption>
    </figure>
  );
}

/* ---------- page transition ---------- */

const pages = [
  { id: 'forest', title: '森', lines: 3 },
  { id: 'shore', title: '浜', lines: 2 },
  { id: 'moss', title: '苔', lines: 4 },
];

export function PageTransitionSample() {
  const [page, setPage] = useState(pages[0]);
  return (
    <Sample
      label="ページ遷移の見本"
      controls={pages.map((p) => (
        <Button key={p.id} size="s" variant={p.id === page.id ? 'primary' : 'secondary'} aria-pressed={p.id === page.id} onClick={() => p.id !== page.id && localTransition('page', () => setPage(p))}>
          {p.title}
        </Button>
      ))}
    >
      <div className="doc-pattern-site" aria-hidden="true">
        <div className="doc-pattern-site__bar">
          {pages.map((p) => (
            <span key={p.id} data-current={p.id === page.id || undefined}>
              {p.title}
            </span>
          ))}
        </div>
        <div className="doc-pattern-site__page" data-page={page.id}>
          <span className="doc-pattern-site__title">{page.title}</span>
          {Array.from({ length: page.lines }, (_, i) => (
            <span key={i} className="doc-pattern-site__line" />
          ))}
        </div>
      </div>
    </Sample>
  );
}

/* ---------- card → detail ---------- */

const cards = [
  { id: 'leaf', title: '葉' },
  { id: 'water', title: '水' },
  { id: 'stone', title: '石' },
];

export function CardDetailSample() {
  const [open, setOpen] = useState<string | null>(null);
  const card = cards.find((c) => c.id === open);
  return (
    <Sample
      label="カードから詳細への見本"
      controls={
        card ? (
          <Button size="s" variant="secondary" onClick={() => localTransition('card', () => setOpen(null))}>
            戻る
          </Button>
        ) : (
          cards.map((c) => (
            <Button key={c.id} size="s" variant="secondary" onClick={() => localTransition('card', () => setOpen(c.id))}>
              {c.title}を開く
            </Button>
          ))
        )
      }
    >
      <div className="doc-pattern-cards" aria-hidden="true">
        {card ? (
          <div className="doc-pattern-detail">
            <span className="doc-pattern-card__media" data-card={card.id} style={vtName(`doc-vt-media-${card.id}`)} />
            <span className="doc-pattern-detail__body">
              <span className="doc-pattern-card__title" style={vtName(`doc-vt-title-${card.id}`)}>
                {card.title}
              </span>
              <span className="doc-pattern-site__line" />
              <span className="doc-pattern-site__line" />
            </span>
          </div>
        ) : (
          cards.map((c) => (
            <span key={c.id} className="doc-pattern-card">
              <span className="doc-pattern-card__media" data-card={c.id} style={vtName(`doc-vt-media-${c.id}`)} />
              <span className="doc-pattern-card__title" style={vtName(`doc-vt-title-${c.id}`)}>
                {c.title}
              </span>
            </span>
          ))
        )}
      </div>
    </Sample>
  );
}

/* ---------- anchor ---------- */

/** In-page links to headings of this page (the anchor motion of the site layout). */
export function AnchorSample({ links }: { links: [href: string, label: string][] }) {
  return (
    <nav className="doc-pattern-anchors" aria-label="このページの見出しへのリンク（見本）">
      {links.map(([href, label]) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

/* ---------- enter / exit ---------- */

const layers = [
  { id: 'dialog', label: 'Dialog' },
  { id: 'sheet', label: 'Sheet' },
  { id: 'drawer', label: 'ドロワー' },
  { id: 'toast', label: 'Toast' },
] as const;
type LayerId = (typeof layers)[number]['id'];

/** settle duration of the stage (ms), for the end of "closing". */
const settleMs = (el: Element | null) => (el ? parseFloat(getComputedStyle(el).getPropertyValue('--nf-motion-settle-duration')) || 0 : 0);

export function EnterExitSample() {
  const [open, setOpen] = useState<LayerId | null>(null);
  const [closing, setClosing] = useState<LayerId | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = (id: LayerId) => {
    clearTimeout(timer.current);
    const prev = open;
    setOpen(prev === id ? null : id);
    setClosing(prev);
    if (prev) timer.current = window.setTimeout(() => setClosing(null), settleMs(stage.current));
  };
  const state = (id: LayerId) => (open === id ? 'open' : closing === id ? 'closing' : undefined);
  const scrimOf = (id: LayerId | null) => id === 'dialog' || id === 'sheet' || id === 'drawer';
  return (
    <Sample
      label="出入りの見本"
      controls={layers.map((l) => (
        <Button key={l.id} size="s" variant={open === l.id ? 'primary' : 'secondary'} aria-pressed={open === l.id} onClick={() => toggle(l.id)}>
          {l.label}
        </Button>
      ))}
    >
      <div ref={stage} className="doc-pattern-layers" aria-hidden="true">
        <span className="doc-pattern-site__line" />
        <span className="doc-pattern-site__line" />
        <span className="doc-pattern-site__line" />
        <span className="doc-pattern-layer__scrim" data-state={scrimOf(open) ? 'open' : scrimOf(closing) ? 'closing' : undefined} />
        {layers.map((l) => (
          <span key={l.id} className="doc-pattern-layer" data-layer={l.id} data-state={state(l.id)}>
            {l.label}
          </span>
        ))}
      </div>
    </Sample>
  );
}

/* ---------- choreography ---------- */

export function StaggerSample({ count = 5 }: { count?: number }) {
  const [shown, setShown] = useState(true);
  const play = () => {
    flushSync(() => setShown(false));
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };
  return (
    <Sample label="時差の見本" controls={<Button size="s" variant="secondary" onClick={play}>再生</Button>}>
      <ul className="doc-pattern-stagger" data-shown={shown || undefined} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} style={{ '--doc-i': Math.min(i, 5) } as CSSProperties} />
        ))}
      </ul>
    </Sample>
  );
}

/** The stagger in Base / Ocean / Moss: the step comes from each Theme's shimmer. */
export function StaggerCompare() {
  const [shown, setShown] = useState(true);
  const [slow, setSlow] = useState(false);
  const play = () => {
    flushSync(() => setShown(false));
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };
  return (
    <Sample
      label="Theme ごとの時差の見本"
      fit
      controls={
        <>
          <Button size="s" variant="secondary" onClick={play}>
            再生
          </Button>
          <SlowToggle slow={slow} onChange={setSlow} />
        </>
      }
    >
      <div className="doc-stagger-compare" data-slow={slow || undefined} aria-hidden="true">
        {([['base', 'Base'], ['ocean', 'Ocean'], ['moss', 'Moss']] as const).map(([t, name]) => (
          <div key={t} className="doc-stagger-compare__row">
            <span className="doc-stagger-compare__label">{name}</span>
            <ul className="doc-pattern-stagger" data-theme={t === 'base' ? undefined : t} data-shown={shown || undefined}>
              {Array.from({ length: 5 }, (_, i) => (
                <li key={i} style={{ '--doc-i': i } as CSSProperties} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Sample>
  );
}

/* ---------- the same motion in each theme ---------- */

/** Slow playback of the Theme comparisons: duration (and stagger step) × 4. */
function SlowToggle({ slow, onChange }: { slow: boolean; onChange: (slow: boolean) => void }) {
  return (
    <Button size="s" variant={slow ? 'primary' : 'secondary'} aria-pressed={slow} onClick={() => onChange(!slow)}>
      ゆっくり（× 4）
    </Button>
  );
}

const compareNames = ['surface', 'swell', 'settle', 'current'] as const;
type CompareName = (typeof compareNames)[number];
const compareThemes = [
  { id: 'base', label: 'Base' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'moss', label: 'Moss' },
] as const;

/** One motion, played at once in Base / Ocean / Moss (each stage carries its data-theme). */
export function MotionCompare() {
  const [name, setName] = useState<CompareName>('surface');
  const [slow, setSlow] = useState(false);
  const row = useRef<HTMLDivElement>(null);
  const play = () => {
    const stages = [...(row.current?.querySelectorAll<HTMLElement>('.doc-motion__stage') ?? [])];
    stages.forEach((el) => {
      el.dataset.instant = '';
      delete el.dataset.on;
    });
    void row.current?.offsetWidth; // the start, without a transition
    stages.forEach((el) => {
      delete el.dataset.instant;
      el.dataset.on = '';
    });
  };
  const choose = (n: CompareName) => {
    flushSync(() => setName(n));
    play();
  };
  return (
    <figure className="doc-pattern">
      <div ref={row} className="doc-motion-compare" data-slow={slow || undefined} role="group" aria-label={`${name} の Theme ごとの見本`}>
        {compareThemes.map((t) => (
          <div key={t.id} className="doc-motion-compare__item">
            <span className="doc-motion__stage" data-motion={name} data-theme={t.id === 'base' ? undefined : t.id} aria-hidden="true">
              <span className="doc-motion__ghost" />
              <span className="doc-motion__box" />
            </span>
            <span className="doc-motion-compare__label">{t.label}</span>
          </div>
        ))}
      </div>
      <figcaption className="doc-pattern__controls">
        {compareNames.map((n) => (
          <Button key={n} size="s" variant={n === name ? 'primary' : 'secondary'} aria-pressed={n === name} onClick={() => choose(n)}>
            {n}
          </Button>
        ))}
        <Button size="s" variant="secondary" onClick={play}>
          再生
        </Button>
        <SlowToggle slow={slow} onChange={setSlow} />
      </figcaption>
    </figure>
  );
}
