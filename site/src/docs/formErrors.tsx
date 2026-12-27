import { useEffect, useState, type FormEvent } from 'react';
import { Alert, ErrorSummary } from '@nf/components/Alert';
import { Button } from '@nf/components/Button';
import { Checkbox } from '@nf/components/Checkbox';
import { Select } from '@nf/components/Select';
import { Textarea } from '@nf/components/Textarea';
import { TextField } from '@nf/components/TextField';

const kinds = [
  { label: '不具合', value: 'bug' },
  { label: '要望', value: 'request' },
  { label: 'そのほか', value: 'other' },
];

interface Values {
  name: string;
  email: string;
  kind: string | null;
  message: string;
  agree: boolean;
}

type Errors = Partial<Record<keyof Values, string>>;

/** Same order as the fields on the page. */
const order: (keyof Values)[] = ['name', 'email', 'kind', 'message', 'agree'];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = '氏名を入力してください';
  if (!v.email.trim()) e.email = 'メールアドレスを入力してください';
  else if (!/^[^\s@]+@[^\s@]+$/.test(v.email)) e.email = 'メールアドレスの形（name@example.com）で入力してください';
  if (!v.kind) e.kind = '種類を選んでください';
  if (v.message.trim().length < 10) e.message = '内容を10文字以上で入力してください';
  if (!v.agree) e.agree = '利用規約に同意してください';
  return e;
}

/** Form errors guide: one form with TextField, Select, Textarea, Checkbox and the ErrorSummary. */
export function FormErrorsExample({ idPrefix = 'fe' }: { idPrefix?: string }) {
  const [values, setValues] = useState<Values>({ name: '', email: '', kind: null, message: '', agree: false });
  const [submits, setSubmits] = useState(0);
  const [sent, setSent] = useState(false);
  // errors are shown after a failed submit, then follow the input until all are corrected
  const errors = submits > 0 ? validate(values) : {};
  const id = (k: keyof Values) => `${idPrefix}-${k}`;
  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setSent(false);
    setValues((prev) => ({ ...prev, [k]: v }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmits((n) => n + 1);
    setSent(Object.keys(validate(values)).length === 0);
  };

  const list = order.filter((k) => errors[k]).map((k) => ({ id: id(k), message: errors[k] }));
  // all corrected, or sent: the next errors wait for the next submit (an ErrorSummary that comes back takes the focus)
  const corrected = submits > 0 && list.length === 0;
  useEffect(() => {
    if (corrected) setSubmits(0);
  }, [corrected]);

  return (
    <form noValidate onSubmit={onSubmit} style={{ display: 'grid', gap: 'var(--nf-space-component-xl)', width: '100%', maxWidth: '480px' }}>
      <ErrorSummary errors={list} focusKey={submits} />
      <TextField id={id('name')} label="氏名" required autoComplete="name" value={values.name} onChange={(e) => set('name', e.currentTarget.value)} error={errors.name} />
      <TextField
        id={id('email')}
        label="メールアドレス"
        type="email"
        required
        autoComplete="email"
        description="返信をここに送る"
        value={values.email}
        onChange={(e) => set('email', e.currentTarget.value)}
        error={errors.email}
      />
      <Select id={id('kind')} label="種類" required items={kinds} value={values.kind} onValueChange={(v) => set('kind', v)} error={errors.kind} />
      <Textarea
        id={id('message')}
        label="内容"
        required
        description="10文字以上"
        value={values.message}
        onChange={(e) => set('message', e.currentTarget.value)}
        error={errors.message}
      />
      <Checkbox id={id('agree')} required checked={values.agree} onCheckedChange={(c) => set('agree', c)} error={errors.agree}>
        利用規約に同意する
      </Checkbox>
      <div>
        <Button type="submit">送信</Button>
      </div>
      {/* the live region stays on the page (empty); the message is put into it */}
      <div role="status">{sent && <Alert tone="success" title="送信した" />}</div>
    </form>
  );
}
