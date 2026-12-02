// No React. Keeps the toast viewport off the action band of an open modal surface (Sheet, Dialog).

/**
 * Attribute that a modal surface puts on what toasts must not cover.
 * band: its action band (footer) — toasts move up above it.
 * side: a side sheet — toasts move to the page beside it (when the room left is wide enough).
 */
export const TOAST_AVOID_ATTRIBUTE = 'data-nf-toast-avoid';

export interface ToastInsets {
  bottom: number;
  right: number;
}

const px = (v: string) => parseFloat(v) || 0;

/** Insets for the viewport `el` from the surfaces open now. */
export function measureToastInsets(el: HTMLElement): ToastInsets {
  const doc = el.ownerDocument;
  const win = doc.defaultView;
  if (!win) return { bottom: 0, right: 0 };
  const vw = doc.documentElement.clientWidth;
  const vh = win.innerHeight;
  const style = win.getComputedStyle(el);
  const edge = px(style.getPropertyValue('--_edge'));
  const maxWidth = px(style.getPropertyValue('--nf-toast-width'));
  const minBeside = px(style.getPropertyValue('--nf-toast-beside-min-width'));
  const centred = style.getPropertyValue('--_centred').trim() === '1';
  const found = [...doc.querySelectorAll<HTMLElement>(`[${TOAST_AVOID_ATTRIBUTE}]`)].filter((n) => !n.closest('[data-ending-style]'));

  let right = 0;
  if (!centred) {
    for (const n of found) {
      if (n.getAttribute(TOAST_AVOID_ATTRIBUTE) !== 'side') continue;
      const r = n.getBoundingClientRect();
      if (r.width === 0 || r.left >= vw) continue;
      if (r.left - edge * 2 >= minBeside) right = Math.max(right, vw - r.left);
    }
  }
  // horizontal range of the toasts after `right`
  const width = Math.min(maxWidth, vw - edge * 2 - right);
  const x1 = centred ? (vw - width) / 2 : vw - edge - right - width;
  const x2 = x1 + width;

  // vertical range of the toasts at the bottom (the stack as it is now, folded or open)
  const tops = [...el.querySelectorAll<HTMLElement>('.nf-toast')].map((t) => t.getBoundingClientRect());
  const height = tops.length ? Math.max(...tops.map((r) => r.bottom)) - Math.min(...tops.map((r) => r.top)) : 0;
  const y2 = vh - edge;
  const y1 = y2 - height;

  // a band under that range: the toasts sit an edge above its top
  let bottom = 0;
  for (const n of found) {
    if (n.getAttribute(TOAST_AVOID_ATTRIBUTE) !== 'band') continue;
    const r = n.getBoundingClientRect();
    if (r.width === 0 || r.top >= vh || r.right <= x1 || r.left >= x2 || r.bottom <= y1 || r.top >= y2) continue;
    bottom = Math.max(bottom, vh - r.top);
  }
  return { bottom: Math.round(bottom), right: Math.round(right) };
}

const SELECTOR = `[${TOAST_AVOID_ATTRIBUTE}]`;

/**
 * While toasts are shown: watches for surfaces with the avoid attribute (Sheet, Dialog). Only while one is
 * in the page, measures every frame (it slides in and changes height) and writes --nf-toast-inset-bottom /
 * --nf-toast-inset-right and data-lifted (above a band) on the viewport. Returns the stop.
 */
export function followToastInsets(el: HTMLElement): () => void {
  const doc = el.ownerDocument;
  const win = doc.defaultView;
  if (!win || typeof MutationObserver === 'undefined') return () => {};
  let last = '';
  let frame = 0;
  const write = ({ bottom, right }: ToastInsets) => {
    const key = `${bottom}/${right}`;
    if (key === last) return;
    last = key;
    el.style.setProperty('--nf-toast-inset-bottom', `${bottom}px`);
    el.style.setProperty('--nf-toast-inset-right', `${right}px`);
    // lifted above an action band: Toast.css makes a toast without a description one line on SP
    el.toggleAttribute('data-lifted', bottom > 0);
  };
  const tick = () => {
    write(measureToastInsets(el));
    frame = win.requestAnimationFrame(tick);
  };
  const sync = () => {
    const open = doc.querySelector(SELECTOR) !== null;
    if (open && !frame) tick();
    if (!open && frame) {
      win.cancelAnimationFrame(frame);
      frame = 0;
      write({ bottom: 0, right: 0 });
    }
  };
  const observer = new MutationObserver(sync);
  observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: [TOAST_AVOID_ATTRIBUTE] });
  sync();
  return () => {
    observer.disconnect();
    win.cancelAnimationFrame(frame);
    frame = 0;
  };
}
