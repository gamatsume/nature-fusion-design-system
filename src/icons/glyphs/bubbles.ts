import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'bubbles',
  meaning: '水の中・上る泡（飾り）',
  aliases: ['泡', '水中', '海', 'bubbles', 'underwater'],
  keyline: 'portrait',
  parts: [
    { d: circle(10, 17, 4) },
    { d: circle(16.5, 9.5, 2.5) },
    { d: circle(9.5, 7, 1.5) },
    { d: circle(13.5, 3, 0.75), fill: 'always' },
  ],
});
