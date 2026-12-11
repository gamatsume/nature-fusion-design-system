'use client';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { Button } from '../Button';
import { cx } from '../_shared/cx';
import { storage } from '../_shared/storage';
import { GripIcon } from '../../icons';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from '../../icons';
import '../_shared/shared.css';
import './DashboardGrid.css';

export type DashboardSpan = 1 | 2 | 3 | 4 | 5 | 6;

export interface DashboardGridItem {
  id: string;
  /** Name used by the move handle and announcements. */
  label: string;
  /** Width in sixths of the row (6 = full). Narrower grids round up (3 columns: 2 → 1, 3 → 2). */
  span: DashboardSpan;
  node: ReactNode;
}

export interface DashboardGridProps {
  items: DashboardGridItem[];
  /** Saves the order in localStorage under this key. No key: the order lives only in memory. */
  storageKey?: string;
  /** Move handles (drag, arrow keys). Default: true. */
  reorderable?: boolean;
  /**
   * Reordering mode: handles and move buttons over each item (the layout does not move). Given (true / false): handles
   * only while editing. Not given: a handle on hover / focus (touch devices: none).
   */
  editing?: boolean;
  /** Pack heights: each item is as tall as its content; holes are filled by later, smaller items. Default: true. */
  dense?: boolean;
  /**
   * Items stretch down to the next item below them (the last of a column: to the bottom of the grid), so columns
   * end level. Only the frame grows (the item's first child fills the height); its content stays at the top.
   * With dense. Default: false.
   */
  fillColumns?: boolean;
  /** Accessible name of the move handle. Default: 「{label}」を移動（矢印キー）. */
  handleLabel?: (label: string) => string;
  /** Reset button text (shown while a saved order exists). Default: 並び順を元に戻す. */
  resetLabel?: string;
  /** Line above the grid while editing. Default: ドラッグ、矢印キー、または「前へ」「後ろへ」で移動. */
  editingHint?: ReactNode;
  /** Accessible names of the move buttons shown while editing. Default: 「{label}」を前へ / 「{label}」を後ろへ. */
  prevLabel?: (label: string) => string;
  nextLabel?: (label: string) => string;
  onOrderChange?: (ids: string[]) => void;
  className?: string;
}

const noSubscribe = () => () => {};
const parse = (raw: string | null): string[] | null => {
  if (!raw) return null;
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : null;
  } catch {
    return null;
  }
};
/** Saved order first; items not in it follow in their given order. */
const applyOrder = (items: DashboardGridItem[], saved: string[] | null) => {
  if (!saved) return items;
  const byId = new Map(items.map((i) => [i.id, i]));
  const head = saved.map((id) => byId.get(id)).filter((i): i is DashboardGridItem => !!i);
  return [...head, ...items.filter((i) => !saved.includes(i.id))];
};

/** Before paint in the browser (the packed layout is in the first frame: no shift after load); nothing on the server. */
const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** Row unit (px) of the packed layout. */
const ROW = 4;

/** Dashboard layout: spans of 1–6, packed heights, keyboard / drag reordering, saved order. */
export function DashboardGrid({
  items,
  storageKey,
  reorderable = true,
  editing: editingProp,
  dense = true,
  fillColumns = false,
  handleLabel = (label) => `「${label}」を移動（矢印キー）`,
  resetLabel = '並び順を元に戻す',
  editingHint = 'ドラッグ、矢印キー、または「前へ」「後ろへ」で移動',
  prevLabel = (label) => `「${label}」を前へ`,
  nextLabel = (label) => `「${label}」を後ろへ`,
  onOrderChange,
  className,
}: DashboardGridProps) {
  const editing = editingProp ?? false;
  // a sort mode controlled by the page (editing given): handles exist only while editing
  const showBar = reorderable && (editingProp === undefined || editing);
  // order: storage (with a key) or memory. Server render = no saved order.
  const [memoryOrder, setMemoryOrder] = useState<string | null>(null);
  const saved = useSyncExternalStore(
    storageKey ? storage.subscribe : noSubscribe,
    () => (storageKey ? storage.get(storageKey) : memoryOrder),
    () => null,
  );
  const ordered = useMemo(() => applyOrder(items, parse(saved)), [items, saved]);
  const ids = ordered.map((i) => i.id);
  // reset only while the order differs from the given one
  const changed = ids.some((id, i) => id !== items[i]?.id);
  const write = (value: string | null) => (storageKey ? storage.set(storageKey, value) : setMemoryOrder(value));

  const [announce, setAnnounce] = useState('');
  // focus follows the moved item: its handle, or the move button that was pressed ("id:part")
  const handles = useRef(new Map<string, HTMLElement>());
  const [focusId, setFocusId] = useState<string | null>(null);
  useEffect(() => {
    if (focusId) handles.current.get(focusId)?.focus();
  }, [focusId, saved]);
  const refFor = (key: string) => (el: HTMLElement | null) => {
    if (el) handles.current.set(key, el);
    else handles.current.delete(key);
  };

  const move = (from: number, to: number, part: 'handle' | 'prev' | 'next' = 'handle') => {
    if (from < 0 || to < 0 || to >= ids.length || from === to) return;
    const next = [...ids];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    write(JSON.stringify(next));
    onOrderChange?.(next);
    const label = ordered[from].label;
    setAnnounce(`「${label}」を ${to + 1} 番目へ移動（全 ${ids.length} 件）`);
    setFocusId(part === 'handle' ? moved : `${moved}:${part}`);
  };

  // packing: measure each item; rows of ROW px, span = height + gap (+ fill: rows down to the next item / the bottom)
  const [rows, setRows] = useState<Record<string, number>>({});
  const [fill, setFill] = useState<Record<string, number>>({});
  // reordering mode: each item keeps the column it has in the normal layout (the band added on top would repack it)
  const [lanes, setLanes] = useState<Record<string, number>>({});
  const nodes = useRef(new Map<string, HTMLElement>());
  const grid = useRef<HTMLDivElement>(null);
  const packed = dense && ids.length > 0 && ids.every((id) => rows[id] !== undefined);
  const filling = packed && fillColumns;
  const register = useCallback((id: string) => (el: HTMLElement | null) => {
    if (el) nodes.current.set(id, el);
    else nodes.current.delete(id);
  }, []);
  // packing before paint: the first frame already shows the packed lanes
  useIsoLayoutEffect(() => {
    if (!dense || !grid.current) return;
    const el = grid.current;
    const sameMap = (a: Record<string, number>, b: Record<string, number>) =>
      Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => a[k] === b[k]);
    const measure = () => {
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      // reordering mode: the band at the top of each item (padding), the same rows for every item
      const first = nodes.current.values().next().value;
      const band = editing && first ? Math.ceil(parseFloat(getComputedStyle(first).paddingTop) / ROW) : 0;
      // natural heights (no band): the stretch (data-fill) is off while measuring (synchronous, never painted)
      el.dataset.measuring = '';
      // the simulations below place items in rows of ROW px: also on the first measure (before the packed style is set)
      const autoRows = el.style.gridAutoRows;
      el.style.gridAutoRows = `${ROW}px`;
      const next: Record<string, number> = {};
      for (const [id, node] of nodes.current) next[id] = Math.ceil((node.getBoundingClientRect().height + gap) / ROW);
      const extra: Record<string, number> = {};
      const lane: Record<string, number> = {};
      if (editing && nodes.current.size) {
        // the columns of the normal layout: natural spans, auto placement, read, put back
        const cols = getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).map(parseFloat);
        const left0 = el.getBoundingClientRect().left;
        const saved: [HTMLElement, string, string][] = [];
        for (const [id, node] of nodes.current) {
          const item = node.parentElement;
          if (!item) continue;
          saved.push([item, item.style.gridRowEnd, item.style.getPropertyValue('--nf-dashboard-lane')]);
          item.style.gridRowEnd = `span ${next[id]}`;
          item.style.removeProperty('--nf-dashboard-lane');
          delete item.dataset.lane;
        }
        for (const [id, node] of nodes.current) {
          const x = (node.parentElement?.getBoundingClientRect().left ?? left0) - left0;
          let c = 0;
          for (let at = 0; c < cols.length - 1 && at + cols[c] / 2 < x; c++) at += cols[c] + gap;
          lane[id] = c + 1;
        }
        for (const [item, end, start] of saved) {
          item.style.gridRowEnd = end;
          if (start) {
            item.style.setProperty('--nf-dashboard-lane', start);
            item.dataset.lane = start;
          }
        }
        for (const id of Object.keys(next)) next[id] += band;
      } else if (fillColumns && nodes.current.size) {
        // lay out with the natural spans, then extend each item over the gap below it
        const boxes: { id: string; item: HTMLElement; prev: string; left: number; right: number; top: number; bottom: number }[] = [];
        for (const [id, node] of nodes.current) {
          const item = node.parentElement;
          if (!item) continue;
          boxes.push({ id, item, prev: item.style.gridRowEnd, left: 0, right: 0, top: 0, bottom: 0 });
          item.style.gridRowEnd = `span ${next[id]}`;
        }
        for (const b of boxes) {
          const r = b.item.getBoundingClientRect();
          Object.assign(b, { left: r.left, right: r.right, top: r.top, bottom: r.top + next[b.id] * ROW });
        }
        for (const b of boxes) b.item.style.gridRowEnd = b.prev;
        const lowest = Math.max(...boxes.map((b) => b.bottom));
        for (const b of boxes) {
          // down to the nearest item below it in its columns, else to the lowest bottom
          const below = boxes.filter((o) => o !== b && o.top >= b.bottom - 1 && o.left < b.right - 1 && o.right > b.left + 1);
          const target = below.length ? Math.min(...below.map((o) => o.top)) : lowest;
          const rows = Math.max(0, Math.round((target - b.bottom) / ROW));
          extra[b.id] = rows;
        }
      }
      el.style.gridAutoRows = autoRows;
      delete el.dataset.measuring;
      // already packed (a later measure: fonts, Theme, content): the new spans go on now, in the frame being laid out,
      // so no frame is painted with the old ones (no layout shift); React renders the same values afterwards
      if (el.dataset.packed !== undefined && !editing) {
        for (const [id, node] of nodes.current) {
          const item = node.parentElement;
          if (!item) continue;
          item.style.gridRowEnd = `span ${next[id] + (fillColumns ? (extra[id] ?? 0) : 0)}`;
          if (fillColumns && extra[id] !== undefined) item.dataset.fill = '';
          else delete item.dataset.fill;
        }
      }
      setRows((prev) => (sameMap(prev, next) ? prev : next));
      setFill((prev) => (sameMap(prev, extra) ? prev : extra));
      setLanes((prev) => (sameMap(prev, lane) ? prev : lane));
    };
    measure();
    // once more after the whole commit, still before paint: a parent's layout effect (NatureTheme setting the Theme on
    // <html>) runs after this one and can change every height; the spans then go on directly (no frame with the old ones)
    let live = true;
    queueMicrotask(() => {
      if (live) measure();
    });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // border box: the editing band (padding) changes the height too
    for (const node of nodes.current.values()) ro.observe(node, { box: 'border-box' });
    // a stretched item does not resize when its content grows inside the stretch: watch the content too
    const mo = fillColumns ? new MutationObserver(measure) : null;
    for (const node of nodes.current.values()) mo?.observe(node, { subtree: true, childList: true, characterData: true });
    return () => {
      live = false;
      ro.disconnect();
      mo?.disconnect();
    };
  }, [dense, fillColumns, ordered, editing]);

  // one column: the move buttons point up / down
  const [oneColumn, setOneColumn] = useState(false);
  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const update = () => setOneColumn(getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length === 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // drag
  const [armed, setArmed] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const endDrag = () => {
    setArmed(null);
    setDragging(null);
    setOver(null);
  };

  return (
    <div className={cx('nf-dashboard-grid', className)} data-editing={(reorderable && editing) || undefined}>
      {reorderable && (editing || changed) && (
        <div className="nf-dashboard-grid__toolbar">
          {editing && <p className="nf-dashboard-grid__hint">{editingHint}</p>}
          {changed && <Button size="s" variant="secondary" onClick={() => { write(null); onOrderChange?.(items.map((i) => i.id)); setAnnounce('並び順を元に戻しました'); if (reorderable && items[0]) setFocusId(items[0].id); }}>
            {resetLabel}
          </Button>}
        </div>
      )}
      <div ref={grid} className="nf-dashboard-grid__items" data-packed={packed || undefined} data-fill-columns={filling || undefined} style={packed ? { gridAutoRows: `${ROW}px` } : undefined}>
        {ordered.map((item, index) => (
          <div
            key={item.id}
            className="nf-dashboard-grid__item"
            data-span={item.span}
            data-dragging={dragging === item.id || undefined}
            data-over={over === item.id || undefined}
            data-fill={(filling && fill[item.id] !== undefined) || undefined}
            data-lane={(packed && editing && lanes[item.id]) || undefined}
            style={{ '--nf-dashboard-span': item.span, gridRowEnd: packed ? `span ${rows[item.id] + (filling ? (fill[item.id] ?? 0) : 0)}` : undefined, '--nf-dashboard-lane': packed && editing ? lanes[item.id] : undefined } as CSSProperties}
            draggable={reorderable && armed === item.id}
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = 'move';
              e.dataTransfer.setData('text/plain', item.id);
              setDragging(item.id);
            }}
            onDragOver={(e) => {
              if (!dragging || dragging === item.id) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (over !== item.id) setOver(item.id);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragging) move(ids.indexOf(dragging), index);
              endDrag();
            }}
            onDragEnd={endDrag}
          >
            <div ref={register(item.id)} className="nf-dashboard-grid__content">
              {/* hover: on the item's top edge (centre). Editing: in a band above the card, at its end */}
              {showBar && (
                <div className="nf-dashboard-grid__bar">
                {editing && (
                  <Button
                    ref={refFor(`${item.id}:prev`)}
                    size="s"
                    variant="secondary"
                    className="nf-dashboard-grid__step"
                    aria-label={prevLabel(item.label)}
                    disabled={index === 0}
                    focusableWhenDisabled
                    onClick={() => move(index, index - 1, 'prev')}
                  >
                    {oneColumn ? <ChevronUpIcon /> : <ChevronLeftIcon />}
                  </Button>
                )}
                <button
                  type="button"
                  ref={refFor(item.id)}
                  className="nf-dashboard-grid__handle"
                  aria-label={handleLabel(item.label)}
                  title="ドラッグ・矢印キーで並び替え"
                  onPointerDown={() => setArmed(item.id)}
                  onPointerUp={() => setArmed(null)}
                  onBlur={() => setFocusId((f) => (f === item.id ? null : f))}
                  onKeyDown={(e) => {
                    // several columns: ← / → (order runs across rows; ↑ / ↓ would not match the screen).
                    // one column: ↑ / ↓ as well.
                    const oneColumn = !!grid.current && getComputedStyle(grid.current).gridTemplateColumns.trim().split(/\s+/).length === 1;
                    const back = e.key === 'ArrowLeft' || (oneColumn && e.key === 'ArrowUp');
                    const forward = e.key === 'ArrowRight' || (oneColumn && e.key === 'ArrowDown');
                    if (back) {
                      e.preventDefault();
                      move(index, index - 1);
                    } else if (forward) {
                      e.preventDefault();
                      move(index, index + 1);
                    } else if (e.key === 'Home') {
                      e.preventDefault();
                      move(index, 0);
                    } else if (e.key === 'End') {
                      e.preventDefault();
                      move(index, ids.length - 1);
                    }
                  }}
                >
                  <GripIcon />
                </button>
                {editing && (
                  <Button
                    ref={refFor(`${item.id}:next`)}
                    size="s"
                    variant="secondary"
                    className="nf-dashboard-grid__step"
                    aria-label={nextLabel(item.label)}
                    disabled={index === ordered.length - 1}
                    focusableWhenDisabled
                    onClick={() => move(index, index + 1, 'next')}
                  >
                    {oneColumn ? <ChevronDownIcon /> : <ChevronRightIcon />}
                  </Button>
                )}
                </div>
              )}
              {item.node}
            </div>
          </div>
        ))}
      </div>
      <p className="nf-visually-hidden" role="status">
        {announce}
      </p>
    </div>
  );
}
