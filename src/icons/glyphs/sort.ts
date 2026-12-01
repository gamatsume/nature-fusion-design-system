import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'sort',
  meaning: '並び順を入れ替える',
  aliases: ['並び替え', '並び順', 'order', 'reorder'],
  dense: true,
  keyline: 'square',
  parts: [{ d: 'M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4' }],
});
