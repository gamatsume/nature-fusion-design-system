import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'search',
  meaning: '探す',
  aliases: ['検索', '探す', '虫眼鏡', 'search', 'find', 'magnifier'],
  keyline: 'square',
  parts: [{ d: circle(10, 10, 7) }, { d: 'M15 15l6 6' }],
});
