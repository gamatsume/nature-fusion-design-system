import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'edit',
  meaning: '編集する',
  aliases: ['編集', '鉛筆', 'ペン', '書く', 'edit', 'pencil', 'write'],
  keyline: 'square',
  parts: [
    { d: 'M3 21v-3.6L15.6 4.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L6.6 21Z' },
    { d: 'M13.6 6.6l3.8 3.8' },
  ],
});
