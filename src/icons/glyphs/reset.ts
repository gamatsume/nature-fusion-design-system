import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'reset',
  meaning: '初期の値に戻す',
  aliases: ['リセット', '戻す', '元に戻す', 'reset', 'undo', 'restore'],
  keyline: 'circle',
  parts: [{ d: 'M4.5 13A7.5 7.5 0 1 0 6.7 7.7M6.7 3.2v4.5h4.5' }],
});
