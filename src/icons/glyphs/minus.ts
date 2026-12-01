import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'minus',
  meaning: '一部だけ選択（Checkbox の indeterminate）',
  aliases: ['マイナス', 'indeterminate', 'dash'],
  keyline: 'landscape',
  parts: [{ d: 'M5 12h14' }],
});
