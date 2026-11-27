import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { toneOf } from '../components';
import { getPanels, type ComponentInfo, type PanelDef, type ToolContext, type ToolDef } from '../registry';
import { scan } from '../scan';
import { useStored } from '../storage';

const sameList = (a: ComponentInfo[], b: ComponentInfo[]) =>
  a.length === b.length && a.every((x, i) => x.element === b[i].element && x.def === b[i].def);

/** Ancestors that clip their content (overflow other than visible). */
function clippers(el: HTMLElement) {
  const out: HTMLElement[] = [];
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
    const s = getComputedStyle(a);
    if (s.overflowX !== 'visible' || s.overflowY !== 'visible') out.push(a);
  }
  return out;
}

const isHidden = (el: HTMLElement) =>
  !el.getClientRects().length || (el.checkVisibility ? !el.checkVisibility({ visibilityProperty: true }) : false);

function PanelBody({ panel, info }: { panel: PanelDef; info: ComponentInfo }) {
  return <>{panel.render(info)}</>;
}

function ComponentNumbers({ scope, container, dock }: ToolContext) {
  const [items, setItems] = useState<ComponentInfo[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState('overview');
  const [legendOpen, setLegendOpen] = useStored('nf-devtools-legend', () => window.matchMedia('(min-width: 768px)').matches);
  const boxes = useRef(new Map<number, HTMLDivElement>());
  const badges = useRef(new Map<number, HTMLButtonElement>());
  const chips = useRef(new Map<number, HTMLButtonElement>());
  // numbers emphasised by hovering / focusing a badge or a legend row
  const [hl, setHl] = useState<number[] | null>(null);
  const opener = useRef<number | null>(null);

  // find components; again whenever the page's DOM or classes change
  useEffect(() => {
    let frame = 0;
    const rescan = () => {
      frame = 0;
      const next = scan(scope());
      setItems((prev) => (sameList(prev, next) ? prev : next));
    };
    rescan();
    const mo = new MutationObserver((records) => {
      if (records.every((r) => container.contains(r.target))) return;
      if (!frame) frame = requestAnimationFrame(rescan);
    });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [scope, container]);

  // follow scroll, resize, transitions: position boxes and badges every frame
  useEffect(() => {
    const clips = items.map((it) => clippers(it.element));
    let raf = 0;
    const tick = () => {
      // an open page dialog (Dialog, Header drawer) hides what is under it
      const dialogs = [...document.querySelectorAll<HTMLElement>('[role="dialog"]')].filter((d) => !container.contains(d) && !isHidden(d));
      // the dock (bar + legend) is an obstacle: badges never go under it
      const dockRects = [...dock.children].map((c) => {
        const r = c.getBoundingClientRect();
        return { l: r.left, t: r.top, r: r.right, b: r.bottom };
      });
      const placed = [...dockRects];
      const dockTop = Math.min(...dockRects.map((p) => p.t));
      items.forEach((it, i) => {
        const box = boxes.current.get(it.number);
        const badge = badges.current.get(it.number);
        if (!box || !badge) return;
        let { left, top, right, bottom } = it.element.getBoundingClientRect();
        for (const c of clips[i]) {
          const r = c.getBoundingClientRect();
          left = Math.max(left, r.left);
          top = Math.max(top, r.top);
          right = Math.min(right, r.right);
          bottom = Math.min(bottom, r.bottom);
        }
        left = Math.max(left, 0);
        top = Math.max(top, 0);
        right = Math.min(right, window.innerWidth);
        bottom = Math.min(bottom, window.innerHeight);
        // under an open page dialog, or entirely under the dock (bar / legend)
        const underDock = dockRects.some((p) => left >= p.l && right <= p.r && top >= p.t && bottom <= p.b);
        const covered = underDock || (dialogs.length > 0 && !dialogs.some((d) => d.contains(it.element) || it.element.contains(d)));
        const off = covered || right - left < 1 || bottom - top < 1 || isHidden(it.element);
        const chip = chips.current.get(it.number);
        if (chip && chip.hasAttribute('data-off') !== off) {
          chip.toggleAttribute('data-off', off);
          chip.setAttribute('aria-label', `${it.def.name} #${it.number}${off ? '（画面外・非表示）' : ''}`);
        }
        if (off) {
          if (!box.hidden) box.hidden = true;
          if (!badge.hidden) badge.hidden = true;
          return;
        }
        if (box.hidden) box.hidden = false;
        const boxStyle = `translate:${left}px ${top}px;width:${right - left}px;height:${bottom - top}px`;
        if (box.dataset.s !== boxStyle) {
          box.style.cssText = boxStyle;
          box.dataset.s = boxStyle;
        }
        // badge outside the content: diagonal past the top-left corner; no room → above or to the left; neither → inside
        if (badge.hidden) badge.hidden = false; // measurable
        const w = badge.offsetWidth;
        const h = badge.offsetHeight;
        const vw = document.documentElement.clientWidth;
        let x = left - w - 2;
        let y = top - h - 2;
        if (x < 0) x = left;
        if (y < 0) y = top;
        x = Math.min(Math.max(x, 0), vw - w);
        y = Math.min(Math.max(y, 0), window.innerHeight - h);
        // 24px target around each badge's centre must not overlap another (WCAG 2.5.8 spacing) or the dock
        const T = 24;
        const area = (bx: number, by: number) => ({ l: bx + w / 2 - T / 2, t: by + h / 2 - T / 2, r: bx + w / 2 + T / 2, b: by + h / 2 + T / 2 });
        const fit = (by: number) => {
          let bx = x;
          while (placed.some((p) => { const a = area(bx, by); return a.l < p.r && a.r > p.l && a.t < p.b && a.b > p.t; })) bx += Math.max(w, T) + 1;
          return bx + w <= vw ? bx : null;
        };
        // no room beside the dock: try just above it; still none → no badge (the legend lists it)
        let fx = fit(y);
        if (fx === null && dockTop - T >= 0) {
          y = Math.max(dockTop - T, 0);
          fx = fit(y);
        }
        if (fx === null) {
          badge.hidden = true; // shown again (and measured) next frame
          return;
        }
        x = fx;
        placed.push(area(x, y));
        const badgeStyle = `translate:${x}px ${y}px`;
        if (badge.dataset.s !== badgeStyle) {
          badge.style.cssText = badgeStyle;
          badge.dataset.s = badgeStyle;
        }
        // name label (shown while emphasised): first spot that clears the badge and stays on screen —
        // right of the badge, above the box, below it, inside it
        if (box.hasAttribute('data-active')) {
          const label = box.firstElementChild as HTMLElement;
          const lw = label.offsetWidth;
          const lh = label.offsetHeight;
          const g = 4;
          const spots: [number, number][] = [
            [x + w + g, y + (h - lh) / 2],
            [left + w, top - lh - g],
            [left + w, bottom + g],
            [left + g, top + g],
          ];
          const clear = ([lx, ly]: [number, number]) =>
            lx >= 0 && ly >= 0 && lx + lw <= vw && ly + lh <= window.innerHeight &&
            !(lx < x + w && lx + lw > x && ly < y + h && ly + lh > y);
          const [lx, ly] = spots.find(clear) ?? spots[spots.length - 1];
          const labelStyle = `translate:${lx - left}px ${ly - top}px`;
          if (label.dataset.s !== labelStyle) {
            label.style.cssText = labelStyle;
            label.dataset.s = labelStyle;
          }
        }
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [items, container, dock]);

  const groups = useMemo(() => {
    const m = new Map<string, ComponentInfo[]>();
    items.forEach((it) => m.set(it.def.name, [...(m.get(it.def.name) ?? []), it]));
    return [...m.values()];
  }, [items]);

  const current = items.find((it) => it.number === selected);
  // keep the content while the modal animates out
  const lastShown = useRef<ComponentInfo | undefined>(undefined);
  if (current) lastShown.current = current;
  const shown = current ?? lastShown.current;
  const panels = shown ? getPanels(shown) : [];
  const activeTab = panels.some((p) => p.id === tab) ? tab : panels[0]?.id;

  // the target stays in view behind the modal
  useEffect(() => {
    current?.element.scrollIntoView({ block: 'nearest' });
  }, [current]);

  const open = (n: number) => {
    opener.current = n;
    setSelected(n);
  };
  const step = (d: number) => {
    if (!current) return;
    const i = items.indexOf(current);
    setSelected(items[(i + d + items.length) % items.length].number);
  };
  const jump = (it: ComponentInfo) => {
    if (isHidden(it.element)) return open(it.number);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // centre it, but keep it (and its badge) above the dock when they would overlap
    const r = it.element.getBoundingClientRect();
    const d = dock.getBoundingClientRect();
    let top = (window.innerHeight - r.height) / 2;
    if (r.left < d.right && r.right > d.left) top = Math.min(top, d.top - r.height - 32);
    // below a sticky / fixed header (measured; none → 0) + room for the badge
    const header = document.querySelector<HTMLElement>('.nf-header');
    const pinned = header && /^(sticky|fixed)$/.test(getComputedStyle(header).position);
    top = Math.max(top, (pinned ? header.getBoundingClientRect().height : 0) + 32);
    window.scrollTo({ top: window.scrollY + r.top - top, behavior: reduce ? 'auto' : 'smooth' });
    // focus once scrolling has ended and the badge is shown (a few frames at most)
    const focusWhenShown = (tries = 30) => {
      const badge = badges.current.get(it.number);
      if (!badge) return;
      if (badge.hidden) {
        if (tries > 0) requestAnimationFrame(() => focusWhenShown(tries - 1));
        return;
      }
      badge.dataset.flash = '';
      setTimeout(() => delete badge.dataset.flash, 1600);
      badge.focus({ preventScroll: true });
    };
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      window.removeEventListener('scrollend', go);
      requestAnimationFrame(() => focusWhenShown());
    };
    window.addEventListener('scrollend', go, { once: true });
    setTimeout(go, reduce ? 50 : 1000); // no scroll needed: no scrollend
  };

  return (
    <>
      <div
        className="nf-devtools-layer"
        data-highlight={hl || current ? '' : undefined}
        data-raised={current ? '' : undefined}
      >
        {items.map((it) => (
          <div
            key={`b${it.number}`}
            className="nf-devtools-box"
            data-tone={toneOf(it.def)}
            data-active={(current ? current === it : hl?.includes(it.number)) || undefined}
            hidden
            ref={(el) => void (el ? boxes.current.set(it.number, el) : boxes.current.delete(it.number))}
          >
            <span className="nf-devtools-box__label" aria-hidden="true">
              {it.def.name} #{it.number}
            </span>
          </div>
        ))}
        {items.map((it) => (
          <button
            key={`n${it.number}`}
            type="button"
            className="nf-devtools-badge"
            data-tone={toneOf(it.def)}
            data-active={(current ? current === it : hl?.includes(it.number)) || undefined}
            hidden
            aria-label={`${it.def.name} #${it.number} の詳細`}
            onClick={() => open(it.number)}
            onPointerEnter={() => setHl([it.number])}
            onPointerLeave={() => setHl(null)}
            onFocus={() => setHl([it.number])}
            onBlur={() => setHl(null)}
            ref={(el) => void (el ? badges.current.set(it.number, el) : badges.current.delete(it.number))}
          >
            {it.number}
          </button>
        ))}
      </div>

      {createPortal(
        <section className="nf-devtools-panel nf-devtools-legend" aria-label="コンポーネント一覧">
          <div className="nf-devtools-legend__head">
            <h2>コンポーネント {items.length}</h2>
            <button type="button" className="nf-devtools-icon-button" aria-expanded={legendOpen} aria-label="一覧" onClick={() => setLegendOpen(!legendOpen)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" data-open={legendOpen || undefined}>
                <path d="m4 10 4-4 4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          {legendOpen && <p className="nf-devtools-legend__note nf-devtools-muted">点線 = 画面外・非表示</p>}
          {legendOpen && (
            <ul className="nf-devtools-legend__list">
              {groups.map((g) => (
                <li
                  key={g[0].def.name}
                  data-tone={toneOf(g[0].def)}
                  onPointerEnter={() => setHl(g.map((it) => it.number))}
                  onPointerLeave={() => setHl(null)}
                >
                  <span className="nf-devtools-legend__name">
                    <span className="nf-devtools-legend__swatch" aria-hidden="true" />
                    {g[0].def.name}
                    <span className="nf-devtools-muted">{g.length}</span>
                  </span>
                  <span className="nf-devtools-legend__numbers">
                    {g.map((it) => (
                      <button
                        key={it.number}
                        type="button"
                        className="nf-devtools-chip"
                        aria-label={`${it.def.name} #${it.number}`}
                        onClick={() => jump(it)}
                        onFocus={() => setHl([it.number])}
                        onBlur={() => setHl(null)}
                        ref={(el) => void (el ? chips.current.set(it.number, el) : chips.current.delete(it.number))}
                      >
                        {it.number}
                      </button>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>,
        dock,
      )}

      <Dialog.Root open={!!current} onOpenChange={(o) => !o && setSelected(null)}>
        <Dialog.Portal container={container}>
          <Dialog.Backdrop className="nf-devtools-backdrop" />
          <Dialog.Popup className="nf-devtools-modal" finalFocus={() => (opener.current !== null && badges.current.get(opener.current)) || true}>
            {shown && (
              <>
                <div className="nf-devtools-modal__head">
                  <Dialog.Title className="nf-devtools-modal__title">
                    <span className="nf-devtools-badge nf-devtools-badge--static" data-tone={toneOf(shown.def)} aria-hidden="true">
                      {shown.number}
                    </span>
                    {shown.def.name}
                    <span className="nf-devtools-sr"> #{shown.number}</span>
                  </Dialog.Title>
                  <div className="nf-devtools-modal__nav">
                    <button type="button" className="nf-devtools-icon-button" aria-label="前の番号" onClick={() => step(-1)}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M10 4 6 8l4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <span className="nf-devtools-muted">
                      {items.indexOf(shown) + 1} / {items.length}
                    </span>
                    <button type="button" className="nf-devtools-icon-button" aria-label="次の番号" onClick={() => step(1)}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <Dialog.Close className="nf-devtools-icon-button nf-devtools-modal__close" aria-label="閉じる">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </Dialog.Close>
                </div>
                <Tabs.Root className="nf-devtools-tabs" value={activeTab} onValueChange={(v) => setTab(String(v))}>
                  <Tabs.List className="nf-devtools-tabs__list">
                    {panels.map((p) => (
                      <Tabs.Tab key={p.id} value={p.id} className="nf-devtools-tabs__tab">
                        {p.title}
                      </Tabs.Tab>
                    ))}
                  </Tabs.List>
                  {panels.map((p) => (
                    <Tabs.Panel key={p.id} value={p.id} className="nf-devtools-tabs__panel">
                      <PanelBody key={shown.number} panel={p} info={shown} />
                    </Tabs.Panel>
                  ))}
                </Tabs.Root>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export default { id: 'components', label: 'プレビュー', order: 10, shortcut: 'D', render: (ctx) => <ComponentNumbers {...ctx} /> } satisfies ToolDef;
