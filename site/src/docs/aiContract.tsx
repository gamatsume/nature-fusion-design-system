// Tables of the Theme contract (ai/themes.json) for /guides/ai.
import contract from '../../../ai/themes.json';
import { Link } from 'react-router';
import { DocTable } from './index';

const themes = Object.entries(contract.themes);

export function AiThemeTable() {
  return (
    <DocTable
      stack
      head={['Theme', '北極星', '向く', '向かない', '密度']}
      rows={themes.map(([name, t]) => [<Link to={`/themes/${name}`}>{name}</Link>, t.northStar, t.bestFor.join(' / '), t.avoidFor.join(' / '), t.density])}
    />
  );
}

export function AiRuleTable() {
  return <DocTable stack head={['Theme', 'ルール', '定義']} rows={themes.flatMap(([name, t]) => t.rules.map((r) => [<code>{name}</code>, r.name, r.rule]))} />;
}
