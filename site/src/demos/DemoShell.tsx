import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Form } from '@base-ui/react/form';
import { Link as RouterLink } from 'react-router';
import { NatureTheme } from '@nf/themes';
import { Button } from '@nf/components/Button';
import { TextField } from '@nf/components/TextField';
import type { Mode, ThemeName } from '@nf/tokens';
import { SwitchWithoutTransition } from '../Appearance';
import './demos.css';

// dev only: the production build drops this import (no chunk, no CSS)
const DevTools = import.meta.env.DEV ? lazy(() => import('../devtools')) : null;

/**
 * Full-screen demo: applies its theme (and mode) to <html> while mounted.
 * On leave, NatureTheme restores the previous attributes and the docs Layout re-applies the site settings.
 */
export function DemoShell({ theme, mode, title, children }: { theme: ThemeName; mode?: Mode; title: string; children: ReactNode }) {
  // Thumbnails on /demos load the page with ?thumb: no back link there
  const thumb = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('thumb');
  // Page title while mounted; the previous title comes back on unmount
  useLayoutEffect(() => {
    const prev = document.title;
    document.title = title;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [title]);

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
    const AVOID = '.ws-listen__player, .nf-carousel__controls, .kikyo-process__pos, .demo-heading__more, .ws-support__actions, .kikyo-letter__form, .ws-letter__form, .ws-tour__body .nf-button';
    const overlapsControl = () => {
      // resting place of the link (offset* ignores the slide-away transform)
      const el = document.querySelector<HTMLElement>('.demo-back');
      if (!el) return false;
      // look ahead: a band above the link (controls scroll up into it), so it is gone before they meet
      const ahead = window.innerHeight * 0.25;
      const back = { left: el.offsetLeft, top: el.offsetTop - ahead, right: el.offsetLeft + el.offsetWidth, bottom: el.offsetTop + el.offsetHeight };
      return [...document.querySelectorAll(AVOID)].some((c) => {
        const r = c.getBoundingClientRect();
        return r.right > back.left && r.left < back.right && r.bottom > back.top && r.top < back.bottom;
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
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <>
      <SwitchWithoutTransition mode={mode ?? 'system'} theme={theme} />
      <NatureTheme theme={theme} mode={mode}>
        <div className="demo" data-demo={theme} data-thumb={thumb || undefined}>
          {children}
          {!thumb && <div className="demo-back" data-hidden={away || undefined} inert={away} {...(import.meta.env.DEV && { 'data-nf-devtools-ignore': '' })}>
            <Button size="s" variant="secondary" nativeButton={false} render={<RouterLink to="/demos" />}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 4 6 8l4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="demo-back__label">デモ一覧へ</span>
            </Button>
          </div>}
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

/** Adds data-shown to the element once it scrolls into view (CSS animates with motion tokens). */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = '';
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px 10% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    // after an in-page jump the observer can lag a frame: show anything already in view at once
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const limit = window.innerHeight * 1.1;
      targets.forEach((t) => {
        if (t.dataset.shown === undefined && t.getBoundingClientRect().top < limit) {
          t.dataset.shown = '';
          io.unobserve(t);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', sweep);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', sweep);
    };
  }, []);
  return ref;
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
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      data-reveal
    >
      <TextField label="メールアドレス" type="email" name="letter-email" autoComplete="email" placeholder="you@example.com" required />
      <Button type="submit">登録する</Button>
      <p className="demo-status" role="status">
        {sent ? '登録を受け付けました。確認のメールをお送りします。（デモのため送信されません）' : ''}
      </p>
    </Form>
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
