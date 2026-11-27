import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { DEVTOOLS_ATTR } from './scan';
import { getTools, getVersion, setRegistry, subscribe, type PanelDef, type ToolContext, type ToolDef } from './registry';
import { useStored } from './storage';
import './devtools.css';

// panels/*.tsx and tools/*.tsx: default export = definition (used here, so never tree-shaken)
const panelModules = import.meta.glob<{ default: PanelDef }>('./panels/*.tsx', { eager: true });
const toolModules = import.meta.glob<{ default: ToolDef }>('./tools/*.tsx', { eager: true });
// every run (HMR included) replaces the whole registry with what the globs find now
setRegistry(
  Object.values(panelModules).map((m) => m.default),
  Object.values(toolModules).map((m) => m.default),
);

const documentScope = () => document;
const editable = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

function ToolMount({ tool, ctx }: { tool: ToolDef; ctx: ToolContext }) {
  return <>{tool.render(ctx)}</>;
}

/** Dev-only inspector. Load with import.meta.env.DEV + dynamic import only. */
export default function DevTools({ scope = documentScope }: { scope?: () => ParentNode }) {
  useSyncExternalStore(subscribe, getVersion, getVersion);
  const tools = getTools();
  const [active, setActive] = useStored<string[]>('nf-devtools-active', []);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [dock, setDock] = useState<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const toggle = (id: string) => setActive(active.includes(id) ? active.filter((a) => a !== id) : [...active, id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.repeat || editable(e.target)) return;
      const tool = tools.find((t) => t.shortcut && t.shortcut.toUpperCase() === e.key.toUpperCase());
      if (!tool) return;
      e.preventDefault();
      toggle(tool.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const ctx = useMemo(() => (root && dock ? { scope, container: root, dock } : null), [scope, root, dock]);
  if (!mounted) return null;
  return createPortal(
    // data-mode: fixed base dark, independent of the page's theme
    <div ref={setRoot} className="nf-devtools" data-mode="dark" {...{ [DEVTOOLS_ATTR]: '' }}>
      <div ref={setDock} className="nf-devtools-dock">
        <div className="nf-devtools-panel nf-devtools-bar" role="group" aria-label="開発ツール">
          <span className="nf-devtools-tag" aria-hidden="true">
            DEV
          </span>
          {tools.map((t) => (
            <button
              key={t.id}
              type="button"
              className="nf-devtools-toggle"
              aria-pressed={active.includes(t.id)}
              aria-keyshortcuts={t.shortcut ? `Shift+${t.shortcut.toUpperCase()}` : undefined}
              title={t.shortcut ? `${t.label}（Shift+${t.shortcut.toUpperCase()}）` : t.label}
              onClick={() => toggle(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {ctx && tools.filter((t) => active.includes(t.id)).map((t) => <ToolMount key={t.id} tool={t} ctx={ctx} />)}
    </div>,
    document.body,
  );
}
