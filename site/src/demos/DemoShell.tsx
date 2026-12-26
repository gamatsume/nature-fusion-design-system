import { Suspense, lazy, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { Form } from '@base-ui/react/form';
import { Link as RouterLink } from 'react-router';
import { NatureTheme } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { TextField } from '@nf/components/TextField';
import { MotionPauseToggle } from '@nf/components/MotionPreference';
import { anchorTarget, useAnchorLanding } from '@nf/motion';
import { ChevronLeftIcon, PauseIcon, PlayIcon } from '@nf/icons';
import type { Mode, ThemeName } from '@nf/tokens';
import { SwitchWithoutTransition } from '../Appearance';
import { demoArrived, demoLeft } from './demoFocus';
import './demos.css';

// dev only: the production build drops this import (no chunk, no CSS)
const DevTools = import.meta.env.DEV ? lazy(() => import('../devtools')) : null;

/**
 * Full-screen demo: applies its theme (and mode) to <html> while mounted.
 * On leave, NatureTheme restores the previous attributes and the docs Layout re-applies the site settings.
 */
export function DemoShell({ theme, mode, title, name, motion, children }: { theme: ThemeName; mode?: Mode; title: string; /** Set as <html data-demo> while mounted: demo CSS that also reaches portals. */ name?: string; /** The page moves on its own (Effect, looped animation): the motion pause next to the back link (WCAG 2.2.2). Same key as the docs site. */ motion?: boolean; children: ReactNode }) {
  // Thumbnails on /demos load the page with ?thumb: no back link there
  const thumb = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('thumb');
  // Page title while mounted; the previous title comes back on unmount
  useLayoutEffect(() => {
    const prev = document.title;
    document.title = title;
    // a #section in the URL: the effect below goes there. instant: no smooth scroll (scroll-behavior) left running
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return () => {
      document.title = prev;
    };
  }, [title]);
  // in-page links: smooth scroll, then the landed heading tints once (a section lands on its heading). None under reduced motion / pause
  useAnchorLanding();
  // Tab: the page jumps to the focused control, as in the docs Layout. The smooth scroll above is for in-page links; on Tab it
  // leaves the focus off the screen while it runs, and all the way when the key is held (2.4.7). Off until another key or
  // 150ms: the focus moves right after keydown, but up to 40ms later when Tab goes round from the end of the page
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const smooth = () => {
      clearTimeout(timer);
      root.style.removeProperty('scroll-behavior');
    };
    const onKey = (e: KeyboardEvent) => {
      smooth();
      if (e.key !== 'Tab') return;
      root.style.scrollBehavior = 'auto';
      timer = window.setTimeout(smooth, 150);
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      smooth();
    };
  }, []);
  // opened with a #section: go there once the page is drawn (again after the first frame and after the fonts load)
  useEffect(() => {
    const target = anchorTarget(window.location.hash);
    if (!target) return;
    const go = () => target.isConnected && target.scrollIntoView({ block: 'start', behavior: 'instant' });
    go();
    const frame = requestAnimationFrame(go);
    void document.fonts?.ready.then(go);
    return () => cancelAnimationFrame(frame);
  }, []);
  // opened from the list: focus on the page's heading (else its main), where the page already is. The ring only
  // after keys (:focus-visible). Back on the list, the card that opened it takes the focus again (DemosIndex)
  useEffect(() => {
    if (thumb) return;
    if (demoArrived()) {
      const main = document.querySelector<HTMLElement>('.demo main');
      const target = main?.querySelector<HTMLElement>('h1') ?? document.querySelector<HTMLElement>('.demo h1') ?? main;
      if (target) {
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
          target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
        }
        target.focus({ preventScroll: true });
      }
    }
    return demoLeft;
  }, [thumb]);
  useLayoutEffect(() => {
    if (!name) return;
    const root = document.documentElement;
    root.dataset.demo = name;
    return () => {
      delete root.dataset.demo;
    };
  }, [name]);

  // Back link: hidden while scrolling down and at the very bottom (it would cover the text); back when scrolling up
  const [hidden, setHidden] = useState(false);
  // focus on the link, or in the footer just before it (Tab order): never hide or make inert
  const [focusNear, setFocusNear] = useState(false);
  useEffect(() => {
    const update = () => {
      const a = document.activeElement;
      setFocusNear(!!a && !!a.closest('.demo-back, .nf-footer'));
    };
    const later = () => requestAnimationFrame(update);
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', later);
    return () => {
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', later);
    };
  }, []);
  const away = hidden && !focusNear;
  useEffect(() => {
    let last = window.scrollY;
    // controls near the bottom-right corner: the link steps aside while one is under it
    const AVOID = '.ws-listen__player, .nf-carousel__controls, .kikyo-process__pos, .nf-section-heading__actions, .nf-panel__actions, .nf-pager, .ws-support__actions, .kikyo-letter__form, .ws-letter__form, .ws-tour__body .nf-button';
    const CONTROLS = '.demo :is(a[href], button, input, select, textarea, label, [role="combobox"], [role="tab"], [role="checkbox"], [role="radio"], .nf-field):not(.demo-back *, .demo-bar *, .nf-header *)';
    const overlapsControl = () => {
      // resting place of the link (offset* ignores the slide-away transform)
      const el = document.querySelector<HTMLElement>('.demo-back');
      if (!el) return false;
      // look ahead: a band above the link (controls scroll up into it), so it is gone before they meet
      const ahead = window.innerHeight * 0.25;
      const back = { left: el.offsetLeft, top: el.offsetTop - ahead, right: el.offsetLeft + el.offsetWidth, bottom: el.offsetTop + el.offsetHeight };
      const near = [...document.querySelectorAll(AVOID)].some((c) => {
        const r = c.getBoundingClientRect();
        return r.right > back.left && r.left < back.right && r.bottom > back.top && r.top < back.bottom;
      });
      if (near) return true;
      // any other control of the page under the link now (a form field, a CTA on the first screen)
      const rest = { left: el.offsetLeft, top: el.offsetTop, right: el.offsetLeft + el.offsetWidth, bottom: el.offsetTop + el.offsetHeight };
      return [...document.querySelectorAll(CONTROLS)].some((c) => {
        const r = c.getBoundingClientRect();
        return r.width > 0 && r.right > rest.left && r.left < rest.right && r.bottom > rest.top && r.top < rest.bottom;
      });
    };
    const update = () => {
      const y = window.scrollY;
      const bottom = window.innerHeight + y >= document.documentElement.scrollHeight - 8;
      if (bottom || overlapsControl()) setHidden(true);
      else if (y < window.innerHeight / 2) setHidden(false);
      else if (Math.abs(y - last) > 4) setHidden(y > last);
      last = y;
    };
    // also before any scroll (the first screen) and when the layout changes
    const frame = requestAnimationFrame(update);
    void document.fonts?.ready.then(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <>
      <SwitchWithoutTransition mode={mode ?? 'system'} theme={theme} />
      <NatureTheme theme={theme} mode={mode}>
        <div className="demo" data-demo={theme} data-thumb={thumb || undefined}>
          {/* below pc: a row at the top of the page, in the flow (the bottom edge stays the page's: the depth gauge, the text) */}
          {!thumb && <nav className="demo-bar" aria-label="デモ" {...(import.meta.env.DEV && { 'data-nf-devtools-ignore': '' })}>
            <DemoBack motion={motion} />
          </nav>}
          {children}
          {/* from pc: floating at the bottom-right */}
          {!thumb && <nav aria-label="デモ" className="demo-back" data-hidden={away || undefined} inert={away} {...(import.meta.env.DEV && { 'data-nf-devtools-ignore': '' })}>
            <DemoBack motion={motion} />
          </nav>}
        </div>
      </NatureTheme>
      {DevTools && !thumb && (
        <Suspense fallback={null}>
          <DevTools />
        </Suspense>
      )}
    </>
  );
}

/** The motion pause with both its words and its mark: CSS shows one (demos.css: the mark alone in the top row
 *  below 360px, the words then for screen readers only). No switch after the first paint. */
export function DemoPauseToggle() {
  return (
    <MotionPauseToggle
      size="s"
      className="demo-pause"
      pauseLabel={<><PauseIcon className="demo-pause__mark" /><span className="demo-pause__text">動きを止める</span></>}
      playLabel={<><PlayIcon className="demo-pause__mark" /><span className="demo-pause__text">動かす</span></>}
    />
  );
}

/** Back to the demo list, and the motion pause when the page moves on its own. */
function DemoBack({ motion }: { motion?: boolean }) {
  return (
    <>
      {/* a link (it goes to another page) in the look of Button s (Button's render would add role="button") */}
      <RouterLink to="/demos" viewTransition className="nf-button" data-size="s" data-variant="secondary">
        <ChevronLeftIcon />
        <span className="demo-back__label">デモ一覧へ</span>
      </RouterLink>
      {motion && <DemoPauseToggle />}
    </>
  );
}

/** Starting mode: the mode chosen on the docs site (if any), else the OS setting. Not saved. */
export function useInitialMode(): [Mode, (m: Mode) => void] {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window === 'undefined') return 'light'; // server render
    try {
      const m = localStorage.getItem('nf-mode');
      if (m === 'light' || m === 'dark') return m;
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  return [mode, setMode];
}

/** matchMedia as state. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/** Newsletter sign-up: email + button; a status line after sending (demo: nothing is sent). */
export function LetterForm({ className }: { className: string }) {
  const [sent, setSent] = useState(false);
  return (
    <Form
      className={`${className} nf-reveal`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <TextField label="メールアドレス" type="email" name="letter-email" autoComplete="email" placeholder="you@example.com" required />
      <Button type="submit">登録する</Button>
      <p className="demo-status" role="status">
        {sent ? '登録を受け付けました。確認のメールをお送りします。（デモのため送信されません）' : ''}
      </p>
    </Form>
  );
}

/** Result line in a dialog (role="status"): its place is kept before it is shown, so the buttons under it stay put. */
export function ReservedStatus({ shown, children }: { shown: boolean; children: string }) {
  return (
    <p className="demo-status" role="status" data-reserve={children}>
      {shown && <span>{children}</span>}
    </p>
  );
}

/** Accordion opened by the URL hash: #id of an item opens it (controlled value). */
export function useHashAccordion(ids: string[]) {
  const [open, setOpen] = useState<string[]>([]);
  const key = ids.join(' ');
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (key.split(' ').includes(id)) setOpen([id]);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [key]);
  return { value: open, onValueChange: (v: unknown[]) => setOpen(v as string[]) };
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];
/** Next `count` dates from tomorrow; `weekday` (0 = Sunday) limits them to that day of the week. */
export function upcomingDates(count: number, weekday?: number) {
  const out: { label: string; value: string }[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (weekday !== undefined && d.getDay() !== weekday) continue;
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    out.push({ value, label: `${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）` });
  }
  return out;
}

/** Copy of what was sent: a titled list of label / value pairs. */
export function Summary({ rows, title }: { rows: [string, string][]; title?: string }) {
  return (
    <section className="demo-summary">
      {title && <h3 className="demo-summary__title">{title}</h3>}
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Values of a submitted form as a plain object. */
export const formValues = (form: HTMLFormElement) =>
  Object.fromEntries([...new FormData(form).entries()].map(([k, v]) => [k, String(v)]));

/**
 * Departure dates inside a season (months 1–12), from `minDays` days ahead.
 * One season: this year's if it still has dates, else the next one. Weekends only.
 */
export function seasonDates(months: number[], count: number, minDays = 8) {
  const out: { label: string; value: string }[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + minDays - 1);
  for (let i = 0; out.length < count && i < 800; i++) {
    d.setDate(d.getDate() + 1);
    if (!months.includes(d.getMonth() + 1)) {
      if (out.length) break; // one season only
      continue;
    }
    if (d.getDay() !== 0 && d.getDay() !== 6) continue;
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    out.push({ value, label: `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）` });
  }
  return out;
}

/** Id of the section in view (its top has passed 40% of the viewport); null above the first one. */
export function useSectionSpy(ids: string[]) {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join(' ');
  useEffect(() => {
    const list = key.split(' ');
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let hit: string | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) hit = id;
      }
      setCurrent(hit);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [key]);
  return current;
}

/** Navigation items with the section in view marked as aria-current="location". */
export function withLocation<T extends { href: string }>(items: T[], current: string | null) {
  return items.map((item) => ({ ...item, current: item.href === `#${current}` ? ('location' as const) : undefined }));
}
