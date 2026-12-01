import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'grip',
  meaning: 'つかんで動かす',
  aliases: ['つまみ', 'ドラッグ', 'drag', 'handle', '並べ替え'],
  dense: true,
  keyline: 'portrait',
  parts: [{ d: [9, 15].flatMap((x) => [6, 12, 18].map((y) => circle(x, y, 0.75))).join(''), fill: 'always' }],
});
