import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'bell',
  meaning: '通知',
  aliases: ['通知', 'ベル', 'お知らせ', 'notification', 'alert'],
  keyline: 'portrait',
  parts: [
    { d: 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z', fill: 'filled' },
    { d: 'M12 3v2M10 21.5h4' },
  ],
});
