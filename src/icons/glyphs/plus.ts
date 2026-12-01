import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'plus',
  meaning: '足す・追加する',
  aliases: ['プラス', '追加', '足す', '新規', 'add', 'new', 'create'],
  keyline: 'square',
  parts: [
    { d: 'M12 5v14M5 12h14' },
  ],
});
