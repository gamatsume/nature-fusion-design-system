import { useEffect, useRef, useState } from 'react';
import { Alert, ToneAction } from '@nf/components/Alert';
import { Button } from '@nf/components/Button';
import { EmptyState } from '@nf/components/EmptyState';

type Phase = 'error' | 'loading' | 'done';

/** error → (retry) loading → done. Focus moves to the result when it replaces the button. */
function usePhase() {
  const [phase, setPhase] = useState<Phase>('error');
  const result = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (phase === 'done') result.current?.focus();
  }, [phase]);
  const retry = () => {
    setPhase('loading');
    timer.current = setTimeout(() => setPhase('done'), 1200);
  };
  return { phase, retry, reset: () => setPhase('error'), result };
}

const focusTarget = { outline: 'none' } as const;

/** Alert page: 再試行 → 同期中… → 同期した. */
export function AlertRetryDemo() {
  const { phase, retry, reset, result } = usePhase();
  return (
    <div role="status" style={{ width: '100%', maxWidth: '480px' }}>
      {phase === 'done' ? (
        <div ref={result} tabIndex={-1} style={focusTarget}>
          <Alert tone="success" title="同期した" action={<ToneAction onClick={reset}>見本を戻す</ToneAction>}>
            端末の記録 2件を送った。
          </Alert>
        </div>
      ) : (
        <Alert
          tone="error"
          title="同期できなかった"
          action={
            <ToneAction onClick={retry} disabled={phase === 'loading'} focusableWhenDisabled>
              {phase === 'loading' ? '同期中…' : '再試行'}
            </ToneAction>
          }
        >
          通信が切れた。記録は端末に残っている。
        </Alert>
      )}
    </div>
  );
}

const rows = ['11月28日 苔むす寺の特別公開', '12月1日 盆栽教室', '12月8日 庭の剪定'];

/** Empty State page: 再読み込み → 読み込み中… → the list. */
export function EmptyStateRetryDemo({ size = 'inline' }: { size?: 'inline' | 'block' }) {
  const { phase, retry, reset, result } = usePhase();
  const description = size === 'block' ? '通信を確かめて、もう一度読み込む。' : undefined;
  return (
    <div role="status" style={{ width: '100%' }}>
      {phase === 'done' ? (
        <div ref={result} tabIndex={-1} style={{ ...focusTarget, display: 'grid', gap: 'var(--nf-space-component-s)', justifyItems: 'start' }}>
          <ul style={{ margin: 0, paddingLeft: '1.25em' }}>
            {rows.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Button variant="secondary" size="s" onClick={reset}>見本を戻す</Button>
        </div>
      ) : phase === 'loading' ? (
        <EmptyState
          tone="error"
          size={size}
          description={description}
          action={
            <Button variant="secondary" size="s" disabled focusableWhenDisabled>
              読み込み中…
            </Button>
          }
        >
          読み込めなかった
        </EmptyState>
      ) : (
        <EmptyState tone="error" size={size} description={description} onRetry={retry}>
          読み込めなかった
        </EmptyState>
      )}
    </div>
  );
}
