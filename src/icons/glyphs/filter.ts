import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'filter',
  meaning: '絞り込む',
  aliases: ['絞り込み', 'フィルター', '条件', 'filter', 'narrow', 'refine'],
  dense: true,
  keyline: 'landscape',
  parts: [
    { d: 'M4 6.5h16M7 12h10M10 17.5h4' },
  ],
});
