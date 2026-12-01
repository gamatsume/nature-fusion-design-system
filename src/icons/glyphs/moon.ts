import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'moon',
  meaning: 'ダークのモード',
  aliases: ['月', 'ダーク', 'dark mode', '夜'],
  keyline: 'circle',
  parts: [{ d: 'M20.5 15A9 9 0 1 1 9 3.5a9 9 0 0 0 11.5 11.5Z', fill: 'filled' }],
});
