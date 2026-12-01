import { tailwindTokens, type ThemeName } from '@nf/tokens';
import { ScrollRegion } from './index';

/* Names in dist/tailwind.css: utility, use, value in one theme. */

const prefix: Record<string, string> = {
  color: 'bg- / text- / border-',
  text: 'text-',
  'font-weight': 'font-',
  tracking: 'tracking-',
  spacing: 'p- / m- / gap- / w- / h-',
  radius: 'rounded-',
  shadow: 'shadow-',
  ease: 'ease-',
  container: 'max-w-',
  'z-index': 'z-',
  font: 'font-',
};

const colorUse: Record<string, string> = {
  primary: 'アクセント・リンク・完了', 'on-primary': 'primary の上の文字',
  'primary-container': '淡いアクセントの面', 'on-primary-container': 'その上の文字',
  secondary: '強い無彩色の面', 'on-secondary': 'その上の文字',
  'secondary-container': '無彩色の淡い面', 'on-secondary-container': 'その上の文字',
  tertiary: '強調の面', 'on-tertiary': 'その上の文字',
  'tertiary-container': '強調の淡い面', 'on-tertiary-container': 'その上の文字',
  error: '期限切れ・エラー', 'on-error': 'その上の文字', 'error-container': 'エラーの淡い面', 'on-error-container': 'その上の文字',
  success: '成功', 'on-success': 'その上の文字', 'success-container': '成功の淡い面', 'on-success-container': 'その上の文字',
  warning: '期限間近', 'on-warning': 'その上の文字', 'warning-container': '注意の淡い面', 'on-warning-container': 'その上の文字',
  surface: 'Panel・カードの面', 'on-surface': '本文・見出し',
  'surface-container-low': 'ページの地', 'on-surface-container-low': 'その上の文字',
  'surface-container': '小片・hover の面', 'on-surface-container': 'その上の文字',
  'surface-container-high': '強い面', 'on-surface-container-high': 'その上の文字',
  'surface-overlay': 'ポップアップ・Dialog', 'on-surface-overlay': 'その上の文字',
  'inverse-surface': '反転の面（トースト）', 'on-inverse-surface': 'その上の文字',
  'on-surface-variant': '控えめな文字・日付・件数・表の見出し',
  outline: '入力欄の枠・強い区切り', 'outline-variant': 'カードの枠・区切り線',
  'inverse-primary': '反転の面の上のアクセント', 'link-visited': '訪問済みリンク',
  scrim: 'モーダルの背後', 'focus-ring': 'フォーカスの outline',
  data: 'グラフの棒・達成の塗り', 'on-data': 'その上の数字', 'table-stripe': 'ゼブラの偶数行',
};

const useOf = (ns: string, key: string): string => {
  if (ns === 'color') return colorUse[key] ?? '';
  if (ns === 'text') return `typescale ${key}（大きさ・行間・太さ）`;
  if (ns === 'spacing') return key.startsWith('control-') ? '操作部品の高さ' : key.startsWith('component-') ? '部品内の余白' : 'レイアウトの余白';
  if (ns === 'radius') return { card: 'カード・Panel', control: '入力欄・小さい操作', button: 'Button', inner: '小片・セル' }[key] ?? '角丸';
  if (ns === 'shadow') return { level0: '平ら', level1: '少し浮く', level2: 'モーダル' }[key] ?? '';
  if (ns === 'container') return 'Grid の最大幅';
  if (ns === 'ease') return `motion ${key} の緩急`;
  if (ns === 'z-index') return `layer ${key} の重なり`;
  return '';
};

const show = (v: unknown, mode: 'light' | 'dark'): string => {
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (mode in o) return show(o[mode], mode);
    if ('sp' in o) return ['sp', 'tablet', 'pc', 'wide'].map((b) => String(o[b])).join(' / ');
  }
  return String(v);
};

/** Every name in dist/tailwind.css (font sub-keys of text-* folded into the role). */
export function TailwindTokenTable({ theme = 'moss' }: { theme?: ThemeName }) {
  const rows = tailwindTokens.filter((t) => !t.name.includes('--', 2));
  return (
    <ScrollRegion className="doc-table-wrap" label="Tailwind の名前">
      <table className="doc-table">
        <thead>
          <tr>
            <th>ユーティリティ / 変数</th>
            <th>用途</th>
            <th>値（{theme} light）</th>
            <th>値（{theme} dark）</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => {
            const [, ns, key] = t.name.match(/^--([a-z-]+?)-nf-(.+)$/) ?? [];
            const v = (t.values as Record<string, unknown>)[theme];
            const light = show(v, 'light');
            const dark = show(v, 'dark');
            return (
              <tr key={t.name}>
                <td>
                  <span className="doc-lines">
                    {/* breaks only between the utilities (after " / "), never inside a name */}
                    <code className="doc-wrap">
                      {`${prefix[ns] ?? ''}nf-${key}`.split(' / ').map((u, i, all) => (
                        <span key={i}>
                          <span className="doc-nowrap">{u}</span>
                          {i < all.length - 1 ? ' / ' : ''}
                        </span>
                      ))}
                    </code>
                    <code className="doc-name">{t.name}</code>
                  </span>
                </td>
                <td>{useOf(ns, key)}</td>
                <td><code className="doc-wrap">{light}</code></td>
                <td><code className="doc-wrap">{dark === light ? '〃' : dark}</code></td>
              </tr>
            );
          })}
          <tr>
            <td>
              <span className="doc-lines">
                <code className="doc-name">font-nf-base</code>
                <code className="doc-name">--font-nf-base</code>
              </span>
            </td>
            <td>本文の書体（= アプリの --font-sans）</td>
            <td colSpan={2}><code>var(--nf-font-family-base)</code></td>
          </tr>
          <tr>
            <td>
              <span className="doc-lines">
                <code className="doc-name">font-nf-mono</code>
                <code className="doc-name">--font-nf-mono</code>
              </span>
            </td>
            <td>等幅（= --font-mono）</td>
            <td colSpan={2}><code>var(--font-mono)</code></td>
          </tr>
        </tbody>
      </table>
    </ScrollRegion>
  );
}
