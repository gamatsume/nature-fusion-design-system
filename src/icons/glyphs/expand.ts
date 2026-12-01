import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'expand',
  meaning: '展開する・全画面にする',
  aliases: ['展開', '全画面', '拡大', 'expand', 'fullscreen', 'maximize'],
  keyline: 'square',
  parts: [
    { d: 'M3 9.5V3h6.5M14.5 3H21v6.5M21 14.5V21h-6.5M9.5 21H3v-6.5' },
  ],
});
