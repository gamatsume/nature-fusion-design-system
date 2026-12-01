import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'copy',
  meaning: '複製・コピーする',
  aliases: ['コピー', '複製', 'クリップボード', 'copy', 'duplicate', 'clipboard'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2' },
    { d: 'M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z' },
  ],
});
