'use client';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Toast as BaseToast, type ToastManager, type ToastObject } from '@base-ui/react/toast';
import { CloseIcon } from '../../icons';
import { ToneIcon, type AlertTone } from '../Alert/tone';
import { cx } from '../_shared/cx';
import { usePortalScope } from '../_shared/usePortalScope';
import '../_shared/tone.css';
import { followToastInsets } from './toastAvoid';
import './Toast.css';

/**
 * Live region of a toast.
 * status: polite — read when the reader is idle. Results of an action (保存した).
 * alert: urgent — read at once. Failures that lose work (送れなかった). Use sparingly.
 */
export type ToastLive = 'status' | 'alert';

export interface ToastAction {
  /** Button label (取り消す・再試行). */
  label: ReactNode;
  onClick: () => void;
  /** Close the toast after onClick. Default: true. */
  close?: boolean;
}

export interface ToastOptions {
  /** Same id = replace that toast (options not passed go back to their defaults) and restart its time. */
  id?: string;
  /** Default: info. Same tones and icons as Alert. */
  tone?: AlertTone;
  /** First line, bold. What happened. */
  title: ReactNode;
  description?: ReactNode;
  /** One button. Also put the same operation elsewhere on the page (a toast leaves). Adds ACTION_EXTRA to the time. */
  action?: ToastAction;
  /** Default: status. */
  live?: ToastLive;
  /** ms before it closes by itself. 0 = stays. Default: toastDuration(…). Ignored when it stays (live alert, error with an action). */
  timeout?: number;
  /** Name of the tone read before the message. Default: alertToneLabels[tone]. */
  toneLabel?: string;
  /** Called when it starts to close (close button, Esc, swipe, time, action). */
  onClose?: () => void;
}

interface ToastData {
  tone: AlertTone;
  toneLabel?: string;
  live: ToastLive;
  hasAction: boolean;
  sticky: boolean;
}

/** Base time per tone (ms), before the length of the text is added. */
export const toastToneDuration: Record<AlertTone, number> = {
  success: 4000,
  info: 5000,
  warning: 7000,
  error: 10000,
};
/** Characters read within the base time. */
const FREE_CHARS = 20;
/** Added per character beyond FREE_CHARS (ms). */
const PER_CHAR = 80;
/** Upper limit (ms). */
const MAX_DURATION = 15000;
/** Length counted for a title / description that is not a string. */
const NODE_CHARS = 40;
/** Added when the toast has an action (ms). */
export const TOAST_ACTION_EXTRA = 6000;

/** Stays until closed: live alert, or an error with an action (再試行). */
export const toastStays = ({ tone = 'info', live, action }: Pick<ToastOptions, 'tone' | 'live' | 'action'>) =>
  live === 'alert' || (tone === 'error' && Boolean(action));

const textLength = (node: ReactNode) =>
  node == null || node === false ? 0 : typeof node === 'string' || typeof node === 'number' ? String(node).length : NODE_CHARS;

/**
 * Time before a toast closes by itself (ms).
 * = min(15000, tone base + 80ms per character beyond 20 (title + description)) + 6000 with an action.
 * 0 when it stays (toastStays).
 */
export function toastDuration({
  tone = 'info',
  title,
  description,
  action,
  live,
}: Pick<ToastOptions, 'tone' | 'title' | 'description' | 'action' | 'live'>) {
  if (toastStays({ tone, live, action })) return 0;
  const chars = textLength(title) + textLength(description);
  const read = Math.min(MAX_DURATION, toastToneDuration[tone] + Math.max(0, chars - FREE_CHARS) * PER_CHAR);
  return read + (action ? TOAST_ACTION_EXTRA : 0);
}

/** Shows a toast. Returns its id. */
export interface Toaster {
  (options: ToastOptions): string;
  /** Closes one toast, or all of them (no id). */
  close: (id?: string) => void;
  /** Changes a shown toast (same options as toast()). */
  update: (id: string, options: Partial<ToastOptions>) => void;
}

type AnyManager = Pick<ToastManager<ToastData>, 'add' | 'close' | 'update'>;

/** NF options → Base UI options. `prev` = the toast being updated. */
function toBase(id: string, options: Partial<ToastOptions>, close: (id: string) => void, prev?: ToastObject<ToastData>) {
  const tone = options.tone ?? prev?.data?.tone ?? 'info';
  const out: Record<string, unknown> = { type: tone };
  if ('title' in options) out.title = options.title;
  if ('description' in options) out.description = options.description;
  if ('live' in options) out.priority = options.live === 'alert' ? 'high' : 'low';
  if ('onClose' in options) out.onClose = options.onClose;
  const { action } = options;
  if ('action' in options) {
    out.actionProps = action
      ? {
          children: action.label,
          onClick: () => {
            action.onClick();
            if (action.close !== false) close(id);
          },
        }
      : undefined;
  }
  const live = options.live ?? prev?.data?.live ?? 'status';
  const hasAction = 'action' in options ? Boolean(action) : (prev?.data?.hasAction ?? false);
  // toastDuration only needs truthiness of the action
  const anAction = hasAction ? ({} as ToastAction) : undefined;
  const sticky = toastStays({ tone, live, action: anAction });
  if (sticky) out.timeout = 0;
  else if (options.timeout !== undefined) out.timeout = options.timeout;
  else if (!prev || 'title' in options || 'description' in options || 'tone' in options || 'action' in options || 'live' in options) {
    out.timeout = toastDuration({
      tone,
      live,
      action: anAction,
      title: 'title' in options ? options.title : prev?.title,
      description: 'description' in options ? options.description : prev?.description,
    });
  }
  out.data = { tone, toneLabel: options.toneLabel ?? prev?.data?.toneLabel, live, hasAction, sticky } satisfies ToastData;
  return out;
}

let seq = 0;

/** Options last sent per id (for update). Shared by every toaster. */
const sent = new Map<string, ToastObject<ToastData>>();

function bind(manager: () => AnyManager): Toaster {
  const close = (id?: string) => manager().close(id);
  const remember = (id: string, base: Record<string, unknown>) => {
    const prev = sent.get(id);
    const next = { ...prev, ...base, id } as ToastObject<ToastData>;
    const onRemove = () => sent.delete(id);
    sent.set(id, next);
    return { ...base, onRemove };
  };
  const show = ((options: ToastOptions) => {
    seq += 1;
    const id = options.id ?? `nf-toast-${seq}`;
    sent.delete(id);
    // same id = replace: every option not passed goes back to its default (nothing kept from the toast before)
    const full: ToastOptions = { tone: 'info', description: undefined, action: undefined, live: 'status', toneLabel: undefined, onClose: undefined, ...options };
    manager().add({ id, ...remember(id, toBase(id, full, close)) } as never);
    return id;
  }) as Toaster;
  show.close = close;
  show.update = (id, options) => manager().update(id, remember(id, toBase(id, options, close, sent.get(id))) as never);
  return show;
}

const managers = new WeakMap<Toaster, ToastManager<ToastData>>();

/** A toaster with its own queue. Pass it to <ToastProvider toaster={…}>. */
export function createToaster(): Toaster {
  const manager = BaseToast.createToastManager<ToastData>();
  const t = bind(() => manager);
  managers.set(t, manager);
  return t;
}

/**
 * Shows a toast in the <ToastProvider> that uses the default toaster (no `toaster` prop).
 * Works outside React components (after an await, in a store).
 */
export const toast: Toaster = createToaster();

/** Toaster of the nearest <ToastProvider>. */
export function useToast(): Toaster {
  const m = BaseToast.useToastManager<ToastData>();
  const latest = useMemo(() => ({ current: m }), []); // eslint-disable-line react-hooks/exhaustive-deps
  latest.current = m;
  return useMemo(() => bind(() => latest.current), [latest]);
}

export interface ToastProviderProps {
  children?: ReactNode;
  /** Toasts shown at once. Beyond it the oldest leaves (one that stays waits, hidden). Default: 3. */
  limit?: number;
  /** Default: the shared `toast`. */
  toaster?: Toaster;
  /** Name of the region (F6 moves focus to it). Default: 通知. */
  label?: string;
  /** Default: 閉じる. */
  closeLabel?: string;
  className?: string;
}

/**
 * Holds the queue and shows the toasts (bottom right; bottom centre below 768px).
 * Place once near the root of the app, inside the theme (NatureTheme), around everything that calls useToast().
 */
export function ToastProvider({ children, limit = 3, toaster = toast, label = '通知', closeLabel = '閉じる', className }: ToastProviderProps) {
  return (
    <BaseToast.Provider limit={limit} toastManager={managers.get(toaster)}>
      {children}
      <ToastViewport label={label} closeLabel={closeLabel} className={className} />
    </BaseToast.Provider>
  );
}

function ToastViewport({ label, closeLabel, className }: { label: string; closeLabel: string; className?: string }) {
  const { toasts, close } = BaseToast.useToastManager<ToastData>();
  const { anchor, read, portalProps } = usePortalScope(toasts.length > 0);
  useEffect(read, [read, toasts.length]);
  // queue: beyond the limit the oldest leaves; one that stays (toastStays) waits, hidden, until there is room
  useEffect(() => {
    for (const t of toasts) {
      if (t.limited && !t.data?.sticky && t.transitionStatus !== 'ending') close(t.id);
    }
  }, [toasts, close]);
  // stay off the action band of an open Sheet / Dialog (toastAvoid.ts)
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const shown = toasts.length > 0;
  useEffect(() => (viewport && shown ? followToastInsets(viewport) : undefined), [viewport, shown]);
  return (
    <>
      {anchor}
      <BaseToast.Portal {...portalProps}>
        <BaseToast.Viewport ref={setViewport} className={cx('nf-toast-viewport', className)} aria-label={label}>
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} closeLabel={closeLabel} />
          ))}
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </>
  );
}

function ToastItem({ toast: t, closeLabel }: { toast: ToastObject<ToastData>; closeLabel: string }) {
  const tone = t.data?.tone ?? 'info';
  return (
    <BaseToast.Root toast={t} className="nf-toast" data-tone={tone} swipeDirection={['down', 'right']}>
      <BaseToast.Content className="nf-toast__content">
        <ToneIcon tone={tone} label={t.data?.toneLabel} className="nf-toast__icon" />
        <div className="nf-toast__text">
          {t.title != null && <BaseToast.Title className="nf-toast__title" />}
          {t.description != null && <BaseToast.Description className="nf-toast__description" />}
          {t.actionProps && (
            <div className="nf-toast__actions">
              <BaseToast.Action className="nf-tone-action nf-toast__action" />
            </div>
          )}
        </div>
        <BaseToast.Close className="nf-toast__close" aria-label={closeLabel}>
          <CloseIcon />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  );
}
