import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'eye',
  meaning: '表示する・見える',
  aliases: ['目', '表示', '見る', 'show', 'view', 'visible'],
  keyline: 'landscape',
  parts: [
    { d: 'M2.5 12C4.5 7.5 8 5.5 12 5.5s7.5 2 9.5 6.5c-2 4.5-5.5 6.5-9.5 6.5S4.5 16.5 2.5 12Z' },
    { d: circle(12, 12, 3) },
  ],
});
