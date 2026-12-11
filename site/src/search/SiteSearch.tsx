import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Dialog } from '@nf/components/Dialog';
import { TextField } from '@nf/components/TextField';
import { SearchIcon } from '@nf/icons';
import { landOnAnchor } from '@nf/motion';
import { sectionOf } from '../nav';
import { markRanges, prepare, search, tokenCell, MAX_HITS, type Hit, type HitKind, type PreparedIndex } from './search';
import './search.css';

const kindLabel: Record<HitKind, string> = { page: 'ページ', heading: '見出し', token: 'トークン' };

let loading: Promise<PreparedIndex> | undefined;
/** The index (virtual:nf-search-index), loaded once, on first use. A failed load is tried again on the next open. */
const loadIndex = () =>
  (loading ??= import('virtual:nf-search-index')
    .then((m) => prepare(m.default, (path) => sectionOf(path)?.label))
    .catch((e: unknown) => {
      loading = undefined;
      throw e;
    }));

/** `text` with the words of the query in <mark> (styled by tokens in search.css). */
function Marked({ text, terms }: { text: string; terms: string[] }) {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const [from, to] of markRanges(text, terms)) {
    if (from > at) parts.push(text.slice(at, from));
    parts.push(<mark key={from}>{text.slice(from, to)}</mark>);
    at = to;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
}

/** Typing into a field: "/" is a character there, not the shortcut. */
const editable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** Frames to wait for a token's row after the page has appeared (tables render with the page). */
const ROW_FRAMES = 10;
/** Give up waiting for the page (ms). */
const WAIT = 3000;

/** A table row and the rows above it whose rowspan cells cover it (Color: sample and use span the group). */
function spannedRows(row: HTMLElement): HTMLElement[] {
  if (!(row instanceof HTMLTableRowElement) || !row.parentElement) return [row];
  const rows = [...row.parentElement.children] as HTMLTableRowElement[];
  const at = rows.indexOf(row);
  const above = rows.slice(0, at).filter((r, j) => [...r.cells].some((c) => c.rowSpan > 1 && j + c.rowSpan > at));
  return [...above, row];
}

/** Focus a landed element without moving the page (a heading or row gets tabindex -1). */
function focusOn(el: HTMLElement) {
  if (!el.hasAttribute('tabindex') && el.tabIndex < 0) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

/** Header entry of the site search (⌘K / Ctrl+K / "/") and its dialog. */
export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<PreparedIndex>();
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const uid = useId();
  const listId = `${uid}-list`;
  const optionId = (i: number) => `${uid}-option-${i}`;

  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  const [failed, setFailed] = useState(false);
  const show = useCallback(() => {
    setOpen(true);
    setFailed(false);
    loadIndex().then(setIndex, () => setFailed(true));
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing) return;
      const k = e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey;
      const slash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !editable(e.target);
      if (!k && !slash) return;
      e.preventDefault();
      if (k && open) setOpen(false);
      else show();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, show]);

  const hits = useMemo(() => (index ? search(index, query) : []), [index, query]);
  useEffect(() => setActive(0), [hits]);
  useEffect(() => {
    listRef.current?.querySelector(`[id="${optionId(active)}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  /** Resolves when the dialog has finished closing (it gives focus back to the trigger then). */
  const closed = useRef<() => void>(undefined);

  const go = (hit: Hit) => {
    const samePage = hit.path === pathname;
    const oldTitle = samePage ? null : document.querySelector('#main h1');
    const whenClosed = new Promise<void>((resolve) => {
      closed.current = resolve;
      setTimeout(resolve, 1000);
    });
    setOpen(false);
    // the same heading again: the hash does not change (no landing by the heading), so move here
    const again = !!hit.hash && !hit.token && samePage && decodeURIComponent(window.location.hash.slice(1)) === hit.hash;
    navigate({ pathname: hit.path, hash: hit.hash && !hit.token ? `#${hit.hash}` : '' }, { viewTransition: !samePage });

    // the target once the new page is shown: token = its row (else its table's heading), heading = by id, page = h1
    let after = 0;
    // el = scrolled to and emphasized, focus = focused (a token: its name cell, not the whole row)
    const find = (): { el: HTMLElement; scroll: boolean; focus?: HTMLElement } | null => {
      const main = document.getElementById('main');
      const title = main?.querySelector('h1');
      if (!main || !title || title === oldTitle) return null;
      if (hit.token) {
        const at = tokenCell(main, hit.token);
        if (at) return { el: at.row, scroll: true, focus: at.cell };
        const h = hit.hash ? document.getElementById(hit.hash) : null;
        return h && ++after > ROW_FRAMES ? { el: h, scroll: true } : null;
      }
      if (hit.hash) {
        const h = document.getElementById(hit.hash);
        return h ? { el: h, scroll: again } : null;
      }
      return { el: title, scroll: samePage };
    };
    const until = performance.now() + WAIT;
    const poll = () => {
      const found = find();
      if (!found) {
        if (performance.now() < until) requestAnimationFrame(poll);
        return;
      }
      const { el, scroll, focus = el } = found;
      if (scroll) {
        el.scrollIntoView({ block: el.matches('h2, h3') ? 'start' : 'center' });
        for (const r of spannedRows(el)) landOnAnchor(r, el.matches('h2, h3') ? undefined : null);
      }
      void whenClosed.then(() => requestAnimationFrame(() => focusOn(focus)));
    };
    requestAnimationFrame(poll);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || !hits.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + step + hits.length) % hits.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(hits[active]);
    }
  };

  const q = query.trim();
  const none = !!q && !!index && !hits.length;
  // hits, but none is a token: the words are in page names, headings or descriptions (the reason is on each row)
  const noToken = hits.length > 0 && !hits.some((h) => h.kind === 'token');
  const status = failed
    ? '索引を読み込めなかった'
    : !q
      ? ''
      : !index
        ? '読み込み中'
        : hits.length
          ? hits.length >= MAX_HITS
            ? `上位${MAX_HITS}件${noToken ? '・トークン名の一致なし' : ''}`
            : `${hits.length}件${noToken ? '・トークン名の一致なし' : ''}`
          : `「${q}」に一致する項目なし`;

  return (
    <>
      <button
        type="button"
        className="site-search__trigger"
        aria-keyshortcuts="Meta+K Control+K /"
        title={mac ? '検索（⌘K）' : '検索（Ctrl+K）'}
        onClick={show}
        onPointerEnter={() => void loadIndex()}
        onFocus={() => void loadIndex()}
      >
        <SearchIcon size={20} className="site-header-icon" />
        <span className="site-search__label">検索</span>
      </button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        onOpenChangeComplete={(o) => {
          if (o) return;
          setQuery('');
          closed.current?.();
          closed.current = undefined;
        }}
        title="サイト内の検索"
      >
        <div className="site-search" data-query={q ? '' : undefined}>
          <TextField
            label="キーワード"
            description="対象：ページ名・部品の別名・見出し・トークン名。↑↓ で選び、Enter で移動"
            className="site-search__field"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={hits.length ? optionId(active) : undefined}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
          />
          {/* always in the DOM (a live region added with its text is not read everywhere); hidden while empty */}
          <p className="site-search__status" role="status" data-empty={!status || undefined}>
            {status}
            {none && <span className="site-search__tip">トークン名は --nf- から。別の言葉（例：色・余白・ボタン）も試す</span>}
          </p>
          <div ref={listRef} id={listId} role="listbox" aria-label="検索結果" className="site-search__list" hidden={!hits.length}>
            {hits.map((hit, i) => (
              <div
                key={hit.key}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                className="site-search__option"
                data-kind={hit.kind}
                onClick={() => go(hit)}
                onPointerMove={() => i !== active && setActive(i)}
              >
                <span className="site-search__option-label">
                  <Marked text={hit.label} terms={hit.terms} />
                </span>
                <span className="site-search__option-context">
                  {kindLabel[hit.kind]}・{hit.context}
                  {hit.reason && `・${hit.reason}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Dialog>
    </>
  );
}
