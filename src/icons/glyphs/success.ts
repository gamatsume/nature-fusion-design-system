import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'success',
  meaning: '成功・完了した',
  aliases: ['成功', '完了', 'OK', 'success', 'check circle', 'done'],
  keyline: 'circle',
  parts: [
    { d: circle(12, 12, 9), fill: 'filled' },
    { d: 'M8 12.5l2.75 2.75L16 10', cut: true },
  ],
});
