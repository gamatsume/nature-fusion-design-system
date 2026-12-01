import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'info',
  meaning: '情報・補足',
  aliases: ['情報', 'インフォメーション', '補足', 'info', 'information'],
  keyline: 'circle',
  parts: [
    { d: circle(12, 12, 9), fill: 'filled' },
    { d: 'M12 11v5.5', cut: true },
    { d: circle(12, 7.25, 0.75), fill: 'always', cut: true },
  ],
});
