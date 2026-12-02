/**
 * State shared by the demo list (DemosIndex) and the demos (DemoShell), kept apart from the list so a demo's chunk
 * does not carry the list's code and CSS.
 * - returnTo: back on the list, focus returns to the card that opened the demo (or the demo opened by its URL).
 * - arriving: the list opened a demo (a card, or forward in history): the demo moves focus to its heading.
 */
export const INDEX_PATH = '/demos';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const pathOf = (url: string) => {
  const p = new URL(url, window.location.href).pathname;
  return (base && p.startsWith(base) ? p.slice(base.length) : p).replace(/\/$/, '') || '/';
};
/** The demo's slug in a path (/demos/<slug>/…), else null. */
export const demoSlugOf = (path: string) => (path.startsWith(`${INDEX_PATH}/`) ? path.slice(INDEX_PATH.length + 1).split('/')[0] || null : null);

export const demoFocus: { returnTo: string | null; arriving: boolean } = { returnTo: null, arriving: false };

/** Called when the page leaves the list and its demos (the list's kept thumbnails go). */
let onLeave: (() => void) | null = null;
export const onLeaveDemos = (f: () => void) => {
  onLeave = f;
};

/** DemoShell, on mount: true when the list opened this demo (focus goes to its heading). */
export function demoArrived() {
  demoFocus.returnTo = demoSlugOf(pathOf(window.location.href));
  const a = demoFocus.arriving;
  demoFocus.arriving = false;
  return a;
}
/** DemoShell, on unmount: off the demos, nothing to return to and no thumbnails to keep. */
export function demoLeft() {
  const to = pathOf(window.location.href);
  if (to === INDEX_PATH) return;
  demoFocus.returnTo = null;
  if (!to.startsWith(`${INDEX_PATH}/`)) onLeave?.();
}
