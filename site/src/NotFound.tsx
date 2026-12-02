import { useLayoutEffect } from 'react';
import { Link as RouterLink } from 'react-router';
import { Link } from '@nf/components/Link';
import { sectionHome, sections } from './nav';
import './notFound.css';

/** One line per season (month → season). Words from what is seen outside, not from the error. */
const SEASON_LINES = {
  spring: '風に運ばれた花びらが、道に積もっている。',
  summer: '蝉の声が遠のいて、木陰だけが残っている。',
  autumn: '落ち葉の道は、ここで途切れている。',
  winter: '降った雪が、足あとを消した。',
} as const;

const seasonOf = (month: number): keyof typeof SEASON_LINES =>
  month >= 2 && month <= 4 ? 'spring' : month >= 5 && month <= 7 ? 'summer' : month >= 8 && month <= 10 ? 'autumn' : 'winter';

const componentsHome = sectionHome(sections.find((s) => s.id === 'components')!);

/** Unknown URL (docs and /demos/*, /components/*): the docs Layout stays, with a quiet line and ways back. */
export function NotFound() {
  // same pattern as DemoShell: title while mounted, the previous one back on unmount
  useLayoutEffect(() => {
    const prev = document.title;
    document.title = `ページが見つかりません | ${prev}`;
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <div className="site-not-found">
      <h1 className="site-not-found__title">
        <span className="nf-visually-hidden">404 </span>ページが見つかりません
      </h1>
      <p className="site-not-found__season">{SEASON_LINES[seasonOf(new Date().getMonth())]}</p>
      <nav className="site-not-found__links" aria-label="戻り先">
        <Link render={<RouterLink to="/" />}>ホーム</Link>
        <Link render={<RouterLink to={componentsHome} />}>Components</Link>
      </nav>
      <p className="site-not-found__hint">
        <span className="site-not-found__keys">
          検索：<kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd>
        </span>
        <span className="site-not-found__touch">ヘッダーの検索で探す</span>
      </p>
    </div>
  );
}
