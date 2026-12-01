import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'arrow-down',
  meaning: '下へ',
  aliases: ['下', '下へ', '下向き', 'down', 'downward'],
  keyline: 'portrait',
  parts: [
    { d: 'M12 4v16M6 14l6 6 6-6' },
  ],
});
