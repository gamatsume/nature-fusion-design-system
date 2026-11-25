import { useEffect, useState, type ReactNode } from 'react';

type Choice = 'light' | 'dark' | 'system';
const STORAGE_KEY = 'nf-theme';

const read = (): Choice => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
};

const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const choices: { value: Choice; label: string; icon: ReactNode }[] = [
  {
    value: 'light',
    label: 'ライト',
    icon: icon('M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'),
  },
  { value: 'dark', label: 'ダーク', icon: icon('M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z') },
  { value: 'system', label: 'システム', icon: icon('M3 5h18v11H3zM8 20h8M12 16v4') },
];

/** Light / dark / system. Sets <html data-theme>; "system" removes it. */
export function ThemeSwitch() {
  const [choice, setChoice] = useState<Choice>(read);

  useEffect(() => {
    const root = document.documentElement;
    // Switch without transitions; re-enable on the next frame.
    root.classList.add('site-theme-switching');
    if (choice === 'system') delete root.dataset.theme;
    else root.dataset.theme = choice;
    void getComputedStyle(root).color;
    const frame = requestAnimationFrame(() => root.classList.remove('site-theme-switching'));
    try {
      if (choice === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      /* storage unavailable: keep in memory only */
    }
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove('site-theme-switching');
    };
  }, [choice]);

  return (
    <div className="site-theme" role="group" aria-label="テーマ">
      {choices.map((c) => (
        <button
          key={c.value}
          type="button"
          aria-pressed={choice === c.value}
          aria-label={c.label}
          title={c.label}
          onClick={() => setChoice(c.value)}
        >
          {c.icon}
        </button>
      ))}
    </div>
  );
}
