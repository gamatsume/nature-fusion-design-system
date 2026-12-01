import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'lock',
  meaning: '鍵がかかっている・変えられない',
  aliases: ['鍵', 'ロック', '保護', 'lock', 'locked', 'secure'],
  keyline: 'portrait',
  parts: [
    { d: 'M8 11V6.5a4 4 0 0 1 8 0V11' },
    { d: 'M4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z', fill: 'filled' },
    { d: 'M12 15.5v2.5', cut: true },
  ],
});
