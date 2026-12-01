import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'warning',
  meaning: '注意・警告',
  aliases: ['警告', '注意', 'warning', 'caution', 'alert triangle'],
  keyline: 'landscape',
  parts: [
    { d: 'M12 4l9.5 16h-19Z', fill: 'filled' },
    { d: 'M12 10v4.5', cut: true },
    { d: circle(12, 17.25, 0.75), fill: 'always', cut: true },
  ],
});
