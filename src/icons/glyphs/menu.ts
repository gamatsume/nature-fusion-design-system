import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'menu',
  meaning: 'メニューを開く',
  aliases: ['メニュー', 'ハンバーガー', 'hamburger'],
  dense: true,
  keyline: 'landscape',
  parts: [{ d: 'M4 6.5h16M4 12h16M4 17.5h16' }],
});
