import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'chevron-down',
  meaning: '開く・選択肢を出す・下へ移す',
  aliases: ['下', '開く', '展開', 'caret', 'expand-more'],
  keyline: 'landscape',
  parts: [{ d: 'M6 9l6 6 6-6' }],
});
