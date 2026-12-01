import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'calendar',
  meaning: '日付・予定',
  aliases: ['カレンダー', '日付', '予定', 'date', 'schedule', 'event'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z', fill: 'filled' },
    { d: 'M3 10h18', cut: true },
    { d: 'M8 3v4M16 3v4' },
  ],
});
