import { useEffect, type RefObject } from 'react';

const px = (v: string) => parseFloat(v) || 0; // 'auto' = 0

/** The whole box (with its scroll-margin) has room in every scroller around it. */
export function fits(el: HTMLElement): boolean {
  const own = getComputedStyle(el);
  const need = el.offsetHeight + px(own.scrollMarginTop) + px(own.scrollMarginBottom);
  const root = el.ownerDocument.documentElement;
  for (let box = el.parentElement; box; box = box.parentElement) {
    const style = getComputedStyle(box);
    if (box !== root && !/auto|scroll|hidden/.test(style.overflowY)) continue;
    // body: its overflow goes to the screen
    if (box === el.ownerDocument.body) continue;
    if (need > box.clientHeight - px(style.scrollPaddingTop) - px(style.scrollPaddingBottom)) return false;
  }
  return true;
}

/**
 * Tab into a multi-line field: the browser brings the caret into view, not the box, so the rest of the box (and its focus
 * ring) can stay off the screen, and scroll-margin does not reach it (Codex N-014). After the browser's own scroll this
 * scrolls the least that shows the whole box. Only for a focus moved by the Tab key: not for a click, a tap, focus() or
 * typing. A box taller than the screen is left as the browser placed it (the caret stays in view).
 * Tab from outside the document (the page around an iframe, the browser's own bar): that keydown is not sent here, but the
 * window gets the focus and then the keyup of Tab. The scroll waits for it; the outer document is not read.
 */
export function useRevealOnTab(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const doc = el.ownerDocument;
    const win = doc.defaultView ?? window;
    let byTab = false;
    let entering = false; // the window is getting the focus
    let outside = false; // focused together with the window: by Tab only if its keyup comes next
    let kept = false; // the window lost the focus while the field had it (another window or tab): coming back is not a Tab
    let timer = 0;
    let frame = 0;
    // the focus moves in the default action of this keydown, before the timer
    const onKeyDown = (event: KeyboardEvent) => {
      outside = false;
      if (event.key !== 'Tab') return;
      byTab = true;
      clearTimeout(timer);
      timer = window.setTimeout(() => { byTab = false; });
    };
    const onWindow = (event: FocusEvent) => {
      if (event.target !== win) return;
      if (event.type === 'blur') {
        kept = doc.activeElement === el;
        return;
      }
      entering = !kept;
      kept = false;
      window.setTimeout(() => { entering = false; });
    };
    const onFocus = () => {
      outside = entering && !byTab;
      if (byTab) reveal();
    };
    const drop = () => { outside = false; };
    const onKeyUp = (event: KeyboardEvent) => {
      if (outside && event.key === 'Tab' && !event.altKey && !event.ctrlKey && !event.metaKey) reveal();
      outside = false;
    };
    const reveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (doc.activeElement === el && fits(el)) el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      });
    };
    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('keyup', onKeyUp, true);
    doc.addEventListener('pointerdown', drop, true);
    win.addEventListener('focus', onWindow);
    win.addEventListener('blur', onWindow);
    el.addEventListener('focus', onFocus);
    el.addEventListener('blur', drop);
    return () => {
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('keyup', onKeyUp, true);
      doc.removeEventListener('pointerdown', drop, true);
      win.removeEventListener('focus', onWindow);
      win.removeEventListener('blur', onWindow);
      el.removeEventListener('focus', onFocus);
      el.removeEventListener('blur', drop);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
