import { useRef, useState, type ReactNode, type RefObject } from 'react';
import { CheckIcon, CopyIcon } from '@nf/icons';
import './copy.css';

const DONE = 'をコピーした';
const FAIL = 'コピーできなかった。選んでコピーする';

let region: HTMLElement | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;

/** The shared live region: always in the DOM (hidden visually while empty), so assistive tech registers it before the first message. */
function liveRegion(): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  if (!region || !region.isConnected) {
    region = document.createElement('div');
    region.className = 'doc-copy-status';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
  }
  return region;
}
if (typeof document !== 'undefined') {
  if (document.body) liveRegion();
  else document.addEventListener('DOMContentLoaded', liveRegion, { once: true });
}

/** One shared live region for every copy button on the page (aria-live: polite, also shown for 2.4s). */
function announce(text: string, failed: boolean) {
  const el = liveRegion();
  if (!el) return;
  el.dataset.show = '';
  el.textContent = '';
  // empty first, then the text: the same message is read again on a second copy
  requestAnimationFrame(() => {
    el.textContent = text;
    el.dataset.show = 'true';
    el.dataset.failed = failed ? 'true' : 'false';
  });
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    el.dataset.show = '';
    el.textContent = '';
  }, 2400);
}

/** Write to the clipboard and announce the result. `what` = the copied content as shown in the message. */
export async function copyText(text: string, what: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    announce(`${what}${DONE}`, false);
    return true;
  } catch {
    announce(FAIL, true);
    return false;
  }
}

/** Copied-state flag that resets itself. */
function useCopied(ms = 1600) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const flash = () => {
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), ms);
  };
  return [copied, flash] as const;
}

/**
 * Token name that copies itself (sits inside `code.doc-name`; adds no width to the cell).
 * Click = `var(--nf-…)` (what gets pasted into CSS; touch has no Shift), Shift + click (or Shift + Enter) = the name only. Explained in the title, the aria-label and the page note (getting-started).
 */
export function CopyName({ name, children }: { name: string; children?: ReactNode }) {
  const [copied, flash] = useCopied();
  return (
    <button
      type="button"
      className="doc-copy-name"
      data-copied={copied || undefined}
      aria-label={`${name} の var() をコピー（Shift + クリックで名前だけ）`}
      title="クリックで var() 付きをコピー。Shift + クリックで名前だけ"
      onClick={async (e) => {
        const text = e.shiftKey ? name : `var(${name})`;
        if (await copyText(text, text)) flash();
      }}
    >
      {children ?? name}
    </button>
  );
}

/** Code block with a copy button (the pre keeps its own scrolling). */
export function CodeCopy({ source, children }: { source: RefObject<HTMLElement | null>; children: ReactNode }) {
  const [copied, flash] = useCopied();
  return (
    <div className="doc-code">
      {children}
      <button
        type="button"
        className="doc-code__copy"
        data-copied={copied || undefined}
        aria-label="コードをコピー"
        onClick={async () => {
          const text = (source.current?.textContent ?? '').replace(/\n+$/, '');
          if (await copyText(text, 'コード')) flash();
        }}
      >
        {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      </button>
    </div>
  );
}

/** One line above token tables: the names copy. Every table renders it; copy.css shows the first on a page only. */
export function CopyHint() {
  return <p className="doc-copy-hint">トークン名を押すと <code>var()</code> 付きでコピーする（Shift を押しながらで名前だけ）</p>;
}
