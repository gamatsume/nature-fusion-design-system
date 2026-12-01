import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'external',
  meaning: '別のサイトへ移る',
  aliases: ['外部リンク', '新しいタブ', 'open in new', 'external link'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M10.5 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5.5' },
    { d: 'M15 3h6v6M21 3l-9.5 9.5' },
  ],
});
