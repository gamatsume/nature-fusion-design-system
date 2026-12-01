import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'user',
  meaning: '人・アカウント',
  aliases: ['ユーザー', '人', 'アカウント', 'person', 'account', 'profile'],
  keyline: 'circle',
  parts: [
    { d: circle(12, 8, 4), fill: 'filled' },
    { d: 'M4.5 20c0-3.3 3.4-5.5 7.5-5.5s7.5 2.2 7.5 5.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z', fill: 'filled' },
  ],
});
