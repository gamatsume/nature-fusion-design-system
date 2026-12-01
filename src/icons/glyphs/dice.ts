import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'dice',
  meaning: 'ランダムに決める',
  aliases: ['サイコロ', 'ランダム', '無作為', 'dice', 'random'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z' },
    { d: [8, 16].flatMap((x) => [8, 16].map((y) => circle(x, y, 0.75))).join(''), fill: 'always' },
  ],
});
