import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'chevron-up',
  meaning: '閉じる・上へ移す',
  aliases: ['上', '閉じる', 'caret', 'expand-less'],
  keyline: 'landscape',
  parts: [{ d: 'M6 15l6-6 6 6' }],
});
