import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'check',
  meaning: '完了・選択済み',
  aliases: ['チェック', '完了', 'done', 'tick'],
  keyline: 'landscape',
  parts: [{ d: 'M4.5 12.5 9.5 17.5 19.5 6.5' }],
});
