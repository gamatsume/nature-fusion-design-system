import type { ReactNode } from 'react';
import type { ComponentDef } from './components';

/** One component instance on the page. */
export interface ComponentInfo {
  /** 1-based, document order across all components. */
  number: number;
  element: HTMLElement;
  def: ComponentDef;
  /** 1-based position among instances of the same component. */
  indexInKind: number;
  countInKind: number;
}

/** A tab of the component detail modal. */
export interface PanelDef {
  id: string;
  title: string;
  /** Tab order, ascending. */
  order: number;
  /** Shown only when true. Default: every component. */
  match?: (info: ComponentInfo) => boolean;
  /** Rendered as a component: hooks are allowed. */
  render: (info: ComponentInfo) => ReactNode;
}

export interface ToolContext {
  /** Where components are searched. */
  scope: () => ParentNode;
  /** Dev tools root: portal target for overlays and modals. */
  container: HTMLElement;
  /** Column above the tool bar (bottom-left) for small panels: render into it with createPortal. */
  dock: HTMLElement;
}

/** A toggle in the dev tools bar. Mounted while on. */
export interface ToolDef {
  id: string;
  label: string;
  order: number;
  /** Key pressed with Shift, e.g. "D". */
  shortcut?: string;
  render: (ctx: ToolContext) => ReactNode;
}

let panels = new Map<string, PanelDef>();
let tools = new Map<string, ToolDef>();
const listeners = new Set<() => void>();
let version = 0;
const changed = () => {
  version++;
  listeners.forEach((l) => l());
};

/** Replaces every panel and tool (index.tsx, on each run: HMR adds / removes files at once). */
export function setRegistry(nextPanels: PanelDef[], nextTools: ToolDef[]) {
  panels = new Map(nextPanels.map((p) => [p.id, p]));
  tools = new Map(nextTools.map((t) => [t.id, t]));
  changed();
}

/** Adds one panel at run time. Same id replaces the earlier one. */
export function registerPanel(panel: PanelDef) {
  panels.set(panel.id, panel);
  changed();
}

/** Adds one tool at run time. Same id replaces the earlier one. */
export function registerTool(tool: ToolDef) {
  tools.set(tool.id, tool);
  changed();
}

export const getPanels = (info: ComponentInfo) =>
  [...panels.values()].filter((p) => !p.match || p.match(info)).sort((a, b) => a.order - b.order);

export const getTools = () => [...tools.values()].sort((a, b) => a.order - b.order);

/** For useSyncExternalStore. */
export const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getVersion = () => version;
