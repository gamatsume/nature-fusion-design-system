import { circle, defineGlyph } from '../glyph';

/** 8 teeth: tip r 9 (±9°), root r 6.8 (±15°). */
const pt = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${+(12 + r * Math.cos(a)).toFixed(2)} ${+(12 + r * Math.sin(a)).toFixed(2)}`;
};
const gear =
  Array.from({ length: 8 }, (_, i) => {
    const a = i * 45;
    return `${i ? 'L' : 'M'}${pt(6.8, a - 15)}L${pt(9, a - 9)}L${pt(9, a + 9)}L${pt(6.8, a + 15)}A6.8 6.8 0 0 1 ${pt(6.8, a + 30)}`;
  }).join('') + 'Z';

export default defineGlyph({
  name: 'settings',
  meaning: '設定',
  aliases: ['設定', '歯車', 'ギア', 'settings', 'gear', 'preferences'],
  dense: true,
  keyline: 'circle',
  parts: [
    { d: gear, fill: 'filled' },
    { d: circle(12, 12, 3), cut: true },
  ],
});
