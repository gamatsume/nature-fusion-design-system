import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'collapse',
  meaning: '折りたたむ・縮小する',
  aliases: ['折りたたみ', '縮小', '全画面を閉じる', 'collapse', 'minimize', 'exit fullscreen'],
  keyline: 'square',
  parts: [
    { d: 'M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3' },
  ],
});
