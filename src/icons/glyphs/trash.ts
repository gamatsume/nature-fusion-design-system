import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'trash',
  meaning: '削除する',
  aliases: ['削除', 'ごみ箱', '捨てる', 'delete', 'remove', 'trash', 'bin'],
  dense: true,
  keyline: 'portrait',
  parts: [
    { d: 'M9 5.5V3h6v2.5' },
    { d: 'M4 5.5h16' },
    { d: 'M5.5 5.5l1 14.7a2 2 0 0 0 2 1.8h7a2 2 0 0 0 2-1.8l1-14.7Z', fill: 'filled' },
    { d: 'M10 10v7.5M14 10v7.5', cut: true },
  ],
});
