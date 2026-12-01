import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'sun',
  meaning: 'ライトのモード',
  aliases: ['太陽', 'ライト', 'light mode', '昼'],
  dense: true,
  keyline: 'circle',
  parts: [
    { d: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', fill: 'filled' },
    { d: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M5.64 18.36l1.41-1.41M16.95 7.05l1.41-1.41' },
  ],
});
