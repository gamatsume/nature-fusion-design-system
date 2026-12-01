import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'chevron-left',
  meaning: '前へ・戻る',
  aliases: ['左', '前', '戻る', 'back', 'previous'],
  keyline: 'portrait',
  parts: [{ d: 'M15 6l-6 6 6 6' }],
});
