import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'refresh',
  meaning: '更新する・読み込み直す',
  aliases: ['更新', '再読み込み', 'リロード', 'refresh', 'reload', 'sync'],
  keyline: 'circle',
  parts: [
    { d: 'M19.5 13A7.5 7.5 0 1 1 17.3 7.7M17.3 3.2v4.5h-4.5' },
  ],
});
