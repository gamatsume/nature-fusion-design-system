import { useEffect, useId, useLayoutEffect, useState, type ReactNode } from 'react';
import { Popover } from '@base-ui/react/popover';
import { themeDefinitions } from '@nf/themes';
import { breakpoints, themeNames, type Mode, type ThemeName } from '@nf/tokens';

export type ModeChoice = Mode | 'system';
const MODE_KEY = 'nf-mode';
const THEME_KEY = 'nf-theme';

const load = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return allowed.includes(v as T) ? (v as T) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key: string, value: string | undefined) => {
  try {
    if (value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: keep in memory only */
  }
};

/** Mode + theme chosen on the site, persisted (see index.html for the pre-paint read). */
export function useAppearance() {
  const [mode, setMode] = useState<ModeChoice>(() => load<ModeChoice>(MODE_KEY, ['light', 'dark'], 'system'));
  const [theme, setTheme] = useState<ThemeName>(() => load<ThemeName>(THEME_KEY, themeNames, 'base'));
  useEffect(() => save(MODE_KEY, mode === 'system' ? undefined : mode), [mode]);
  useEffect(() => save(THEME_KEY, theme === 'base' ? undefined : theme), [theme]);
  return { mode, setMode, theme, setTheme };
}

/** Disables transitions for one frame while mode / theme switch. Render before <NatureTheme>. */
export function SwitchWithoutTransition({ mode, theme }: { mode: ModeChoice; theme: ThemeName }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('site-theme-switching');
    // After <NatureTheme> has applied the attributes: settle styles, then allow transitions again.
    const timer = setTimeout(() => {
      void getComputedStyle(root).color;
      root.classList.remove('site-theme-switching');
    });
    return () => {
      clearTimeout(timer);
      root.classList.remove('site-theme-switching');
    };
  }, [mode, theme]);
  return null;
}

const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const modeChoices: { value: ModeChoice; label: string; icon: ReactNode }[] = [
  {
    value: 'light',
    label: 'ライト',
    icon: icon('M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'),
  },
  { value: 'dark', label: 'ダーク', icon: icon('M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z') },
  { value: 'system', label: 'システム', icon: icon('M3 5h18v11H3zM8 20h8M12 16v4') },
];

/** Light / dark / system. Disabled while the theme is fixed to one mode. */
export function ModeSwitch({ mode, theme, onChange }: { mode: ModeChoice; theme: ThemeName; onChange: (m: ModeChoice) => void }) {
  const noteId = useId();
  const definition = themeDefinitions[theme];
  const fixed = definition.modes.length === 1 ? definition.modes[0] : undefined;
  const current = fixed ?? mode;
  return (
    <>
      <div className="site-theme" role="group" aria-label="モード" aria-describedby={fixed ? noteId : undefined} data-disabled={fixed ? true : undefined}>
        {modeChoices.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={current === c.value}
            aria-label={c.label}
            title={c.label}
            disabled={!!fixed}
            onClick={() => onChange(c.value)}
          >
            {c.icon}
          </button>
        ))}
      </div>
      {/* why the row is off: shown, not only read */}
      {fixed && (
        <span id={noteId} className="site-theme__note">
          {definition.label} は{fixed === 'dark' ? 'ダーク' : 'ライト'}のみ
        </span>
      )}
    </>
  );
}

/** Base / Ocean … */
export function ThemeSwitch({ theme, onChange }: { theme: ThemeName; onChange: (t: ThemeName) => void }) {
  return (
    <div className="site-theme" data-text role="group" aria-label="テーマ">
      {themeNames.map((name) => (
        <button key={name} type="button" aria-pressed={theme === name} onClick={() => onChange(name)}>
          {themeDefinitions[name].label}
        </button>
      ))}
    </div>
  );
}

const modeLabel: Record<ModeChoice, string> = { light: 'ライト', dark: 'ダーク', system: 'システム' };

/** pc: theme + mode switches in a popover; the trigger shows the current theme and mode. */
export function AppearancePopover({
  mode,
  theme,
  onModeChange,
  onThemeChange,
}: {
  mode: ModeChoice;
  theme: ThemeName;
  onModeChange: (m: ModeChoice) => void;
  onThemeChange: (t: ThemeName) => void;
}) {
  const definition = themeDefinitions[theme];
  const shown: ModeChoice = definition.modes.length === 1 ? definition.modes[0] : mode;
  const choice = modeChoices.find((c) => c.value === shown)!;
  // The trigger exists only on pc: close when the viewport drops below it.
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(`(min-width: ${breakpoints.pc})`);
    const close = () => !mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [open]);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="site-appearance__trigger" aria-label={`表示：${definition.label}・${modeLabel[shown]}`}>
        <span aria-hidden="true">{definition.label}</span>
        {choice.icon}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8} className="site-appearance__positioner">
          <Popover.Popup className="site-appearance">
            <Popover.Title className="site-visually-hidden">表示</Popover.Title>
            <div className="site-appearance__row">
              <span className="site-appearance__label" aria-hidden="true">テーマ</span>
              <ThemeSwitch theme={theme} onChange={onThemeChange} />
            </div>
            <div className="site-appearance__row">
              <span className="site-appearance__label" aria-hidden="true">モード</span>
              <ModeSwitch mode={mode} theme={theme} onChange={onModeChange} />
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
