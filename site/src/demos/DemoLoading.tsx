import type { Mode, ThemeName } from '@nf/tokens';
import { themeModes } from '@nf/tokens';

/** Demos that save a mode of their own (it wins over the docs site's). */
export const DEMO_MODE_KEYS: Partial<Record<DemoLayout, string>> = { kokeniwa: 'nf-demo-kokeniwa-mode' };

/**
 * Starting mode of a demo: a fixed-mode theme's mode, else the demo's own saved mode, else the docs site's choice,
 * else the OS setting. The loading screen and the demo read the same, so the ground does not flicker.
 */
export function demoStartMode(theme: ThemeName, layout?: DemoLayout): Mode {
  const fixed = themeModes[theme];
  if (fixed.length === 1) return fixed[0];
  if (typeof window === 'undefined') return 'light';
  const own = layout && DEMO_MODE_KEYS[layout];
  try {
    for (const key of [own, 'nf-mode']) {
      const m = key ? localStorage.getItem(key) : null;
      if (m === 'light' || m === 'dark') return m;
    }
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export type DemoLayout = 'kikyo' | 'whale-song' | 'kokeniwa' | 'hidamari' | 'asagiri';

const Bone = ({ className }: { className: string }) => <div className={`demo-loading__bone ${className}`} aria-hidden="true" />;

/**
 * Suspense fallback of a lazy demo: the demo's ground (theme × mode on a full-screen box) and a quiet skeleton
 * laid out like the demo's first screen. Kept out of the demo chunk (its CSS is in site.css).
 */
export function DemoLoading({ theme, layout }: { theme: ThemeName; layout: DemoLayout }) {
  return (
    <div className="demo-loading" data-layout={layout} data-theme={theme} data-mode={demoStartMode(theme, layout)} role="status" aria-busy="true">
      <span className="demo-loading__label">読み込み中</span>
      <div className="demo-loading__header" aria-hidden="true">
        <Bone className="demo-loading__logo" />
        <Bone className="demo-loading__tool" />
      </div>
      {layout === 'kokeniwa' ? (
        <div className="demo-loading__panels" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Bone key={i} className={`demo-loading__panel demo-loading__panel--${i}`} />
          ))}
        </div>
      ) : (
        <div className="demo-loading__hero" aria-hidden="true">
          {layout === 'kikyo' && <Bone className="demo-loading__media" />}
          <div className="demo-loading__text">
            <Bone className="demo-loading__eyebrow" />
            <Bone className="demo-loading__title" />
            <Bone className="demo-loading__title demo-loading__title--short" />
            <Bone className="demo-loading__line" />
            <Bone className="demo-loading__line demo-loading__line--short" />
            <div className="demo-loading__actions">
              <Bone className="demo-loading__button" />
              <Bone className="demo-loading__button" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
