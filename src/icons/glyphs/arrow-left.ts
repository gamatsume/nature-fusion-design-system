import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'arrow-left',
  meaning: '左へ・戻る',
  aliases: ['左', '戻る', '前', 'back', 'previous', 'left'],
  keyline: 'landscape',
  parts: [
    { d: 'M20 12H4M10 6l-6 6 6 6' },
  ],
});
