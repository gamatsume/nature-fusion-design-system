import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'arrow-up',
  meaning: '上へ',
  aliases: ['上', '上へ', '上向き', 'up', 'upward'],
  keyline: 'portrait',
  parts: [
    { d: 'M12 20V4M6 10l6-6 6 6' },
  ],
});
