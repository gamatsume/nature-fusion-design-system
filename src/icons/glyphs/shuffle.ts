import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'shuffle',
  meaning: '入れ替える・混ぜる',
  aliases: ['シャッフル', '入れ替え', '混ぜる', 'shuffle', 'mix'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M3 18h2.5c1.7 0 2.9-.8 3.8-2.2l4.4-7.6C14.6 6.8 15.8 6 17.5 6H21M18 3l3 3-3 3' },
    { d: 'M3 6h2.5c1.7 0 2.9.8 3.8 2.2l.9 1.6M13.8 14.2l.9 1.6c.9 1.4 2.1 2.2 3.8 2.2H21M18 15l3 3-3 3' },
  ],
});
