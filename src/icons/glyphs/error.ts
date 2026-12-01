import { circle, defineGlyph } from '../glyph';

/** Octagon (r 9.5, flat top): a shape apart from info's circle and warning's triangle. */
const octagon =
  Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + 22.5 - 90) * Math.PI) / 180;
    return `${i ? 'L' : 'M'}${+(12 + 9.5 * Math.cos(a)).toFixed(2)} ${+(12 + 9.5 * Math.sin(a)).toFixed(2)}`;
  }).join('') + 'Z';

export default defineGlyph({
  name: 'error',
  meaning: 'エラー・失敗',
  aliases: ['エラー', '失敗', '禁止', 'error', 'danger', 'stop'],
  keyline: 'circle',
  parts: [
    { d: octagon, fill: 'filled' },
    { d: 'M12 7.5V13', cut: true },
    { d: circle(12, 16.25, 0.75), fill: 'always', cut: true },
  ],
});
