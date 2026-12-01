import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'home',
  meaning: 'ホーム・トップへ移る',
  aliases: ['ホーム', '家', 'トップ', 'home', 'house'],
  keyline: 'square',
  parts: [{ d: 'M3 10.5 12 3l9 7.5V19a2 2 0 0 1-2 2h-4.5v-6h-5v6H5a2 2 0 0 1-2-2Z', fill: 'filled' }],
});
