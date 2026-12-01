import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'close',
  meaning: '閉じる',
  aliases: ['閉じる', 'バツ', 'x', 'dismiss', 'cancel'],
  keyline: 'square',
  parts: [{ d: 'M6 6l12 12M18 6 6 18' }],
});
