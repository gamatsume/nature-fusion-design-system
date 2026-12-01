import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'download',
  meaning: 'ダウンロード・保存する',
  aliases: ['ダウンロード', '保存', '取り込む', 'download', 'save', 'import'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M12 3v12M7 10l5 5 5-5' },
    { d: 'M3 16.5V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2.5' },
  ],
});
